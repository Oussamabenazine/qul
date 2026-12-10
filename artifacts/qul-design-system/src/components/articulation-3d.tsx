import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCcw } from "lucide-react";
import type { Letter } from "./articulation-guide";
import { useLang } from "../hooks/use-lang";

function buildTongueGeometry(heavyFactor: number) {
  // Smooth anatomical 3D tongue built via extruded sagittal profile + sculpted rounded cross-section
  // Facing left (-X = front/lips, +X = back/throat, +Y = palate, -Y = jaw floor)
  const segmentsX = 28;
  const segmentsZ = 14;
  const geom = new THREE.PlaneGeometry(3.2, 1.35, segmentsX, segmentsZ);
  geom.rotateX(-Math.PI / 2);

  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // -1.6 (tip) to +1.6 (root)
    const z = pos.getZ(i); // -0.675 to +0.675

    // Normalized 0 (tip) -> 1 (back root), clamped to prevent negative float NaN in Math.pow
    const t = Math.max(0, Math.min(1, (x + 1.6) / 3.2));
    const zNorm = Math.min(1, Math.abs(z) / 0.675); // 0 center, 1 lateral edge

    // Taper width at front tip and gently at root
    const widthScale = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.92) * 0.95 + 0.12;
    pos.setZ(i, z * widthScale);

    // Base tongue contour
    // Heavy ق (heavyFactor=1): back root (t ~ 0.78..0.92) rises high toward uvula/soft palate, middle dips slightly creating resonance dome
    // Light ك (heavyFactor=0): tongue flatter overall, dorsum peaks slightly further forward (t ~ 0.56..0.68)
    const qafProfile =
      -0.55 +
      0.32 * Math.sin(t * Math.PI) +
      1.18 * Math.exp(-Math.pow((t - 0.82) / 0.17, 2)) -
      0.16 * Math.exp(-Math.pow((t - 0.45) / 0.2, 2));

    const kafProfile =
      -0.62 +
      0.28 * Math.sin(t * Math.PI) +
      0.92 * Math.exp(-Math.pow((t - 0.58) / 0.19, 2));

    const centerY = kafProfile * (1 - heavyFactor) + qafProfile * heavyFactor;

    // Slight central groove on tongue dorsum, rounded downward edges
    const edgeDrop = 0.22 * zNorm * zNorm;
    const groove = heavyFactor * 0.08 * (1 - zNorm * zNorm) * Math.exp(-Math.pow((t - 0.48) / 0.22, 2));
    pos.setY(i, centerY - edgeDrop - groove);
  }

  geom.computeVertexNormals();
  return geom;
}

export function Articulation3D({ letter }: { letter: Letter }) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const containerRef = useRef<HTMLDivElement>(null);
  const targetHeavyRef = useRef(letter === "qaf" ? 1 : 0);
  const resetViewRef = useRef<() => void>(() => {});
  const requestRenderRef = useRef<() => void>(() => {});
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    targetHeavyRef.current = letter === "qaf" ? 1 : 0;
    requestRenderRef.current();
  }, [letter]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 340;
    const height = 290;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0.15, 0.35, 6.1);

    // Lighting tuned for warm parchment + lapis + saffron
    scene.add(new THREE.AmbientLight(0xfff7ea, 1.1));
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.6);
    keyLight.position.set(-3, 5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x3a6fa5, 0.9);
    rimLight.position.set(4, 2, -4);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // 1. Translucent Sagittal Head / Oral Cavity Cutaway Frame
    const cavityArchCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.85, -0.05, 0), // Upper lip / alveolar ridge
      new THREE.Vector3(-1.35, 0.52, 0),  // Front hard palate
      new THREE.Vector3(-0.45, 0.98, 0),  // Mid hard palate dome
      new THREE.Vector3(0.45, 1.04, 0),   // Hard/soft palate junction (Kaf zone)
    ]);
    const hardPalateGeom = new THREE.TubeGeometry(cavityArchCurve, 28, 0.14, 14, false);
    const hardPalateMat = new THREE.MeshStandardMaterial({
      color: 0x2b3e54,
      roughness: 0.45,
      metalness: 0.08,
    });
    const hardPalate = new THREE.Mesh(hardPalateGeom, hardPalateMat);
    root.add(hardPalate);

    // 2. Soft Palate (Velum) & Uvula — terracotta/coral anatomical arch
    const velumCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, 1.03, 0),
      new THREE.Vector3(0.95, 0.92, 0),
      new THREE.Vector3(1.32, 0.65, 0),
      new THREE.Vector3(1.45, 0.36, 0), // Uvula tip
    ]);
    const velumGeom = new THREE.TubeGeometry(velumCurve, 22, 0.13, 14, false);
    const velumMat = new THREE.MeshStandardMaterial({
      color: 0xc86452,
      roughness: 0.42,
      metalness: 0.05,
    });
    const velum = new THREE.Mesh(velumGeom, velumMat);
    root.add(velum);

    // Uvula bulb
    const uvulaBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 18, 18),
      velumMat,
    );
    uvulaBulb.position.set(1.46, 0.32, 0);
    root.add(uvulaBulb);

    // 3. Pharyngeal Airway / Throat Chamber (translucent open cylinder behind tongue)
    const throatGeom = new THREE.CylinderGeometry(0.42, 0.48, 2.3, 24, 1, true);
    const throatMat = new THREE.MeshStandardMaterial({
      color: 0x244c72,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      roughness: 0.6,
    });
    const throat = new THREE.Mesh(throatGeom, throatMat);
    throat.position.set(1.75, -0.45, 0);
    throat.rotation.z = -0.1;
    root.add(throat);

    // Translucent back wall of oral chamber for depth cues
    const shellGeom = new THREE.SphereGeometry(2.25, 32, 24, -Math.PI * 0.15, Math.PI * 1.1, Math.PI * 0.18, Math.PI * 0.68);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0xe9dcc6,
      transparent: true,
      opacity: 0.28,
      side: THREE.BackSide,
      roughness: 0.85,
    });
    const shell = new THREE.Mesh(shellGeom, shellMat);
    shell.position.set(0.1, 0.05, -0.15);
    root.add(shell);

    // 4. Lower Jaw Floor & Upper/Lower Incisors
    const jawCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.75, -0.85, 0),
      new THREE.Vector3(-0.7, -1.05, 0),
      new THREE.Vector3(0.6, -1.05, 0),
      new THREE.Vector3(1.35, -0.95, 0),
    ]);
    const jawMesh = new THREE.Mesh(
      new THREE.TubeGeometry(jawCurve, 20, 0.12, 12, false),
      new THREE.MeshStandardMaterial({ color: 0x8e7c66, roughness: 0.7 }),
    );
    root.add(jawMesh);

    const toothMat = new THREE.MeshStandardMaterial({ color: 0xfbf7ef, roughness: 0.25 });
    const upperTooth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.42), toothMat);
    upperTooth.position.set(-1.78, -0.12, 0);
    upperTooth.rotation.z = 0.18;
    root.add(upperTooth);

    const lowerTooth = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.3, 0.38), toothMat);
    lowerTooth.position.set(-1.7, -0.68, 0);
    lowerTooth.rotation.z = -0.14;
    root.add(lowerTooth);

    // 5. Dynamic 3D Tongue Surface + Base Volume
    const tongueMat = new THREE.MeshStandardMaterial({
      color: 0x1f4e78,
      roughness: 0.38,
      metalness: 0.06,
      side: THREE.DoubleSide,
    });
    const tongueGeom = buildTongueGeometry(targetHeavyRef.current);
    const tongueMesh = new THREE.Mesh(tongueGeom, tongueMat);
    root.add(tongueMesh);

    // Under-tongue muscle base for solid volume
    const tongueBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.55, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x264b6e, roughness: 0.55, transparent: true, opacity: 0.4 }),
    );
    tongueBase.position.set(0.05, -0.78, 0);
    root.add(tongueBase);

    // 6. Makhraj Contact Point (glowing saffron beacon + pulsing ring)
    const contactGroup = new THREE.Group();
    const contactCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0xe69528,
        emissive: 0xd97d14,
        emissiveIntensity: 0.65,
        roughness: 0.2,
      }),
    );
    contactGroup.add(contactCore);

    const contactHalo = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.24, 32),
      new THREE.MeshBasicMaterial({ color: 0xe69528, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
    );
    contactGroup.add(contactHalo);
    root.add(contactGroup);

    // 7. Resonance Rings (for Heavy ق Tafkhim dome echo)
    const resonanceRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.32 + i * 0.22, 0.018, 10, 36),
        new THREE.MeshBasicMaterial({ color: 0x1f4e78, transparent: true, opacity: 0.0 }),
      );
      ring.position.set(-0.15, 0.35, 0);
      ring.rotation.y = Math.PI * 0.15;
      root.add(ring);
      resonanceRings.push(ring);
    }

    // Touch & pointer drag orbit controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetRotY = -0.18;
    let targetRotX = 0.06;
    let currentRotY = targetRotY;
    let currentRotX = targetRotX;

    resetViewRef.current = () => {
      targetRotY = -0.18;
      targetRotX = 0.06;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetRotY = Math.max(-1.3, Math.min(1.3, targetRotY + dx * 0.008));
      targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.008));
    };
    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      try {
        renderer.domElement.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    };

    renderer.domElement.style.touchAction = "none";
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // Precompute target vertex positions for smooth zero-allocation morphing
    const qafGeom = buildTongueGeometry(1);
    const kafGeom = buildTongueGeometry(0);
    const qafPos = qafGeom.attributes.position.array as Float32Array;
    const kafPos = kafGeom.attributes.position.array as Float32Array;
    const livePos = tongueGeom.attributes.position.array as Float32Array;

    const qafColor = new THREE.Color(0x1e4d78); // Lapis blue
    const kafColor = new THREE.Color(0xd98a2b); // Warm saffron
    const liveColor = new THREE.Color();

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let currentHeavy = targetHeavyRef.current;
    let animId = 0;
    let isInView = true;
    let isTabVisible = !document.hidden;
    const startTime = performance.now();

    const renderFrame = (snap = false) => {
      const t = (performance.now() - startTime) * 0.001;

      // Smoothly interpolate heavy factor (or snap when reduced motion is active)
      const target = targetHeavyRef.current;
      currentHeavy = snap || prefersReducedMotion ? target : currentHeavy + (target - currentHeavy) * 0.08;

      // Morph tongue vertices smoothly
      for (let i = 0; i < livePos.length; i++) {
        livePos[i] = kafPos[i] * (1 - currentHeavy) + qafPos[i] * currentHeavy;
      }
      tongueGeom.attributes.position.needsUpdate = true;
      tongueGeom.computeVertexNormals();

      // Morph tongue color
      liveColor.copy(kafColor).lerp(qafColor, currentHeavy);
      tongueMat.color.copy(liveColor);

      // Move makhraj contact beacon between Qaf (uvula/soft palate) and Kaf (slightly forward)
      const cx = 0.34 * (1 - currentHeavy) + 1.06 * currentHeavy;
      const cy = 0.88 * (1 - currentHeavy) + 0.72 * currentHeavy;
      contactGroup.position.set(cx, cy, 0.06);
      if (prefersReducedMotion) {
        contactHalo.scale.set(1.15, 1.15, 1);
        (contactHalo.material as THREE.MeshBasicMaterial).opacity = 0.5;
      } else {
        const pulse = 1 + 0.35 * ((t * 0.9) % 1);
        contactHalo.scale.set(pulse, pulse, 1);
        (contactHalo.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.85 * (1 - ((t * 0.9) % 1)));
      }

      // Expand pharyngeal airway slightly for heavy Qaf
      const throatScale = 1 + 0.16 * currentHeavy;
      throat.scale.set(throatScale, 1, throatScale);

      // Animate 3D Tafkhim resonance rings
      resonanceRings.forEach((ring, idx) => {
        if (prefersReducedMotion) {
          const s = 0.95 + idx * 0.12;
          ring.scale.set(s, s, s);
          (ring.material as THREE.MeshBasicMaterial).opacity = currentHeavy * 0.25;
        } else {
          const phase = (t * 0.7 + idx * 0.33) % 1;
          const s = 0.85 + phase * 0.55;
          ring.scale.set(s, s, s);
          (ring.material as THREE.MeshBasicMaterial).opacity = currentHeavy * 0.45 * Math.sin(phase * Math.PI);
        }
      });

      // Gentle breathing idle sway + user drag rotation
      if (snap || prefersReducedMotion) {
        currentRotY = targetRotY;
        currentRotX = targetRotX;
        root.rotation.y = currentRotY;
        root.rotation.x = currentRotX;
      } else {
        currentRotY += (targetRotY - currentRotY) * 0.1;
        currentRotX += (targetRotX - currentRotX) * 0.1;
        root.rotation.y = currentRotY + (isDragging ? 0 : Math.sin(t * 0.6) * 0.04);
        root.rotation.x = currentRotX;
      }

      renderer.render(scene, camera);
    };

    const stopLoop = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const animate = () => {
      if (!isInView || !isTabVisible || prefersReducedMotion) {
        animId = 0;
        return;
      }
      renderFrame(false);
      animId = requestAnimationFrame(animate);
    };

    const syncLoop = () => {
      if (isInView && isTabVisible && !prefersReducedMotion) {
        if (!animId) {
          animId = requestAnimationFrame(animate);
        }
      } else {
        stopLoop();
        if (isInView && isTabVisible && prefersReducedMotion) {
          renderFrame(true);
        }
      }
    };

    requestRenderRef.current = () => {
      if (prefersReducedMotion) {
        if (isInView && isTabVisible) renderFrame(true);
      } else {
        syncLoop();
      }
    };

    resetViewRef.current = () => {
      targetRotY = -0.18;
      targetRotX = 0.06;
      requestRenderRef.current();
    };

    const onPointerMoveWithRender = (e: PointerEvent) => {
      onPointerMove(e);
      if (isDragging && prefersReducedMotion && isInView && isTabVisible) {
        renderFrame(true);
      }
    };
    renderer.domElement.removeEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointermove", onPointerMoveWithRender);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      syncLoop();
    };
    motionQuery.addEventListener("change", onMotionChange);

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          isInView = Boolean(entry?.isIntersecting);
          syncLoop();
        },
        { threshold: 0.05 },
      );
      observer.observe(container);
    }

    // Initial render + start loop if visible and motion allowed
    renderFrame(prefersReducedMotion);
    syncLoop();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 340;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
      if (isInView && isTabVisible) {
        renderFrame(prefersReducedMotion);
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      stopLoop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMoveWithRender);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      qafGeom.dispose();
      kafGeom.dispose();
      tongueGeom.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglError) {
    return (
      <div className="h-[290px] flex items-center justify-center text-center p-6 text-sm text-muted-foreground">
        {isAr
          ? "يتطلّب العرض ثلاثي الأبعاد دعم WebGL على هذا الجهاز. يمكنك استخدام الرسم التوضيحي ثنائي الأبعاد."
          : "3D preview requires WebGL on this device. Switch to the 2D Guide above to view the articulation diagram."}
      </div>
    );
  }

  return (
    <div className="relative" data-testid="canvas-articulation-3d">
      <div ref={containerRef} className="w-full h-[290px] rounded-xl overflow-hidden" />
      <div className="absolute top-2 left-2 right-2 flex items-center justify-between pointer-events-none">
        <span className="rounded-full bg-background/85 backdrop-blur px-2.5 py-1 text-[11px] text-muted-foreground border border-border/60">
          {isAr ? "اسحب لتدوير النموذج ثلاثي الأبعاد" : "Drag to rotate 3D cutaway"}
        </span>
        <button
          type="button"
          onClick={() => resetViewRef.current()}
          data-testid="button-reset-3d-view"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full bg-background/90 backdrop-blur px-3 min-h-11 sm:min-h-8 text-xs sm:text-[11px] font-medium text-foreground border border-border/60 hover:bg-background transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        >
          <RotateCcw className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" /> {isAr ? "إعادة" : "Reset"}
        </button>
      </div>
      <div className="mt-2 flex flex-wrap gap-3 px-1 text-[11px] text-muted-foreground justify-center">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#2b3e54]" /> {isAr ? "الحَنَك العَظْمِي" : "Hard palate"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#c86452]" /> {isAr ? "الحَنَك اللَّحْمِي واللَّهَاة" : "Soft palate & uvula"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#e69528]" /> {isAr ? "نُقْطَة المَخْرَج" : "Makhraj contact"}
        </span>
      </div>
    </div>
  );
}
