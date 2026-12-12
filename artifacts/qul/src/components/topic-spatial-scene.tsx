import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import * as THREE from "three";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card } from "@workspace/qul-design-system/components/ui/card";
import { Slider } from "@workspace/qul-design-system/components/ui/slider";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { formatLocalizedNumber } from "@/lib/i18n";

export type TopicSpatialKind =
  | "vowel-space"
  | "throat"
  | "tongue"
  | "lips-nasal"
  | "elevation";

export type TopicSpatialLanguage = "en" | "ar";

export interface TopicSpatialSceneProps {
  kind: TopicSpatialKind;
  lang: TopicSpatialLanguage;
  className?: string;
  title?: { en: string; ar: string };
  description?: { en: string; ar: string };
}

type TokenPalette = {
  primary: THREE.Color;
  secondary: THREE.Color;
  accent: THREE.Color;
  muted: THREE.Color;
};

function tokenColor(name: string): THREE.Color {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const match = raw.match(/^(-?[\d.]+)\s+([\d.]+)%\s+([\d.]+)%$/);
  if (match) {
    return new THREE.Color().setHSL(
      Number(match[1]) / 360,
      Number(match[2]) / 100,
      Number(match[3]) / 100,
    );
  }
  return new THREE.Color(getComputedStyle(document.body).color);
}

function readPalette(): TokenPalette {
  return {
    primary: tokenColor("--primary"),
    secondary: tokenColor("--secondary"),
    accent: tokenColor("--accent"),
    muted: tokenColor("--muted-foreground"),
  };
}

function makeMaterial(color: THREE.Color, transparent = false) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.72,
    metalness: 0,
    transparent,
    opacity: transparent ? 0.72 : 1,
  });
}

function addSphere(group: THREE.Group, color: THREE.Color, position: [number, number, number], scale = 1) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.25 * scale, 20, 16),
    makeMaterial(color),
  );
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function addEllipsoid(
  group: THREE.Group,
  color: THREE.Color,
  position: [number, number, number],
  scale: [number, number, number],
) {
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(1, 32, 24),
    makeMaterial(color),
  );
  mesh.position.set(...position);
  mesh.scale.set(...scale);
  group.add(mesh);
  return mesh;
}

function addBar(
  group: THREE.Group,
  color: THREE.Color,
  start: [number, number, number],
  end: [number, number, number],
  radius = 0.055,
) {
  const from = new THREE.Vector3(...start);
  const to = new THREE.Vector3(...end);
  const delta = to.clone().sub(from);
  const bar = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, delta.length(), 12),
    makeMaterial(color),
  );
  bar.position.copy(from).add(to).multiplyScalar(0.5);
  bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  group.add(bar);
  return bar;
}

function addRing(group: THREE.Group, color: THREE.Color, position: [number, number, number], scale: number) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.46 * scale, 0.045, 8, 36),
    makeMaterial(color),
  );
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function createTopicGroup(kind: TopicSpatialKind, palette: TokenPalette) {
  const group = new THREE.Group();
  const { primary, secondary, accent, muted } = palette;

  if (kind === "vowel-space") {
    const cavity = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.17, 16, 64),
      makeMaterial(primary),
    );
    cavity.scale.set(1.5, 0.88, 0.9);
    group.add(cavity);
    addBar(group, secondary, [-1.35, -0.22, 0], [1.35, -0.22, 0], 0.035);
    addBar(group, accent, [-1.35, 0.22, 0], [1.35, 0.22, 0], 0.035);
    addSphere(group, muted, [-0.8, 0, 0.08], 0.38);
    addSphere(group, secondary, [0, 0, 0.08], 0.38);
    addSphere(group, accent, [0.8, 0, 0.08], 0.38);
  } else if (kind === "throat") {
    addBar(group, muted, [0, -1.1, -0.1], [0, 1.1, -0.1], 0.12);
    [-0.68, 0, 0.68].forEach((y, index) => {
      addSphere(group, index === 1 ? primary : secondary, [0, y, 0.06], index === 1 ? 1.25 : 1.05);
      addRing(group, index === 2 ? accent : muted, [0, y, 0.18], 0.95);
    });
  } else if (kind === "tongue") {
    const points: [number, number, number][] = [
      [-1.25, 0.08, 0],
      [-0.55, 0.18, 0],
      [0.15, 0.12, 0],
      [0.85, -0.06, 0],
      [1.35, -0.2, 0],
    ];
    addEllipsoid(group, secondary, [0, -0.08, -0.18], [1.45, 0.34, 0.38]);
    points.slice(0, -1).forEach((point, index) =>
      addBar(group, index === 2 ? primary : muted, point, points[index + 1], 0.045),
    );
    points.forEach((point, index) =>
      addSphere(group, index === 2 ? accent : primary, [point[0], point[1], 0.12], index === 2 ? 0.86 : 0.62),
    );
  } else if (kind === "lips-nasal") {
    const lipOpening = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.16, 16, 48),
      makeMaterial(primary),
    );
    lipOpening.scale.set(1.25, 0.72, 0.9);
    lipOpening.position.set(-1.1, 0, 0);
    group.add(lipOpening);
    addBar(group, muted, [-0.62, 0, 0], [0.12, 0, 0], 0.09);
    addBar(group, muted, [0.12, 0, 0], [0.9, 0.62, 0], 0.07);
    addBar(group, accent, [0.12, 0, 0], [0.9, -0.62, 0], 0.07);
    addEllipsoid(group, secondary, [1.05, 0.68, 0], [0.38, 0.25, 0.28]);
    addEllipsoid(group, accent, [1.05, -0.68, 0], [0.38, 0.25, 0.28]);
  } else if (kind === "elevation") {
    addBar(group, muted, [-1.35, -0.82, 0], [1.35, -0.82, 0], 0.04);
    const positions: [number, number, number][] = [
      [-0.95, -0.2, 0],
      [0, 0.35, 0],
      [0.95, 0.88, 0],
    ];
    positions.slice(0, -1).forEach((point, index) =>
      addBar(group, index === 0 ? secondary : primary, point, positions[index + 1], 0.08),
    );
    positions.forEach((point, index) =>
      addSphere(group, index === 2 ? accent : secondary, point, 0.72),
    );
  }

  return group;
}

function textDirection(text: string): "rtl" | "ltr" {
  return /[\u0600-\u06ff]/.test(text) ? "rtl" : "ltr";
}

export function TopicSpatialScene({
  kind,
  lang,
  className,
  title,
  description,
}: TopicSpatialSceneProps) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const sceneGroupRef = useRef<THREE.Group | null>(null);
  const renderSceneRef = useRef<(() => void) | null>(null);
  const controlId = useId();
  const [horizontal, setHorizontal] = useState(0);
  const [vertical, setVertical] = useState(0);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [paletteVersion, setPaletteVersion] = useState(0);
  const isArabic = lang === "ar";
  const heading = title?.[lang] ?? (isArabic ? "مشهد تعليمي مبسّط" : "Simplified learning scene");
  const detail = description?.[lang] ?? (isArabic
    ? "مخطط تفاعلي للمساعدة على الفهم، وليس نموذجًا تشريحيًا أو صوتيًا دقيقًا."
    : "An interactive conceptual aid, not a precise anatomical or phonetic model.");
  const modelKey = isArabic
    ? {
        "vowel-space": ["حيّز مفتوح", "مدّ الألف", "مدّ الواو والياء"],
        throat: ["أقصى الحلق", "وسط الحلق", "أدنى الحلق"],
        tongue: ["أقصى اللسان", "وسطه وحافتاه", "طرفه"],
        "lips-nasal": ["الشفتان", "مسار الفم", "رنين الخيشوم"],
        elevation: ["منخفض", "متوسط", "مرتفع"],
      }[kind]
    : {
        "vowel-space": ["Open cavity", "Long Alif", "Long Waw / Ya"],
        throat: ["Deep throat", "Middle throat", "Upper throat"],
        tongue: ["Tongue back", "Middle and edges", "Tongue tip"],
        "lips-nasal": ["Lips", "Mouth pathway", "Nasal resonance"],
        elevation: ["Lower", "Middle", "Raised"],
      }[kind];
  const modelNote = isArabic
    ? "حرّك المنزلقين لتدوير الرسم فقط؛ لا يغيّران النطق ولا يقدّمان تصحيحًا صوتيًا."
    : "The sliders only rotate the drawing; they do not change pronunciation or score your voice.";
  const copy = isArabic
    ? {
        horizontal: "تدوير النموذج يمينًا ويسارًا",
        vertical: "إمالة النموذج لأعلى وأسفل",
        reset: "إعادة العرض",
        visualAlt: `${heading}. ${modelKey.join("، ")}`,
        fallback: "العرض ثلاثي الأبعاد غير متاح في هذا المتصفح. يمكنك استخدام المخطط النصي والوصفي.",
        horizontalMark: "أفقي",
        verticalMark: "عمودي",
      }
    : {
        horizontal: "Rotate the model left or right",
        vertical: "Tilt the model up or down",
        reset: "Reset view",
        visualAlt: `${heading}. ${modelKey.join(", ")}`,
        fallback: "Three-dimensional viewing is unavailable in this browser. The text description remains available.",
        horizontalMark: "Horizontal",
        verticalMark: "Vertical",
      };

  useEffect(() => {
    const observer = new MutationObserver(() => setPaletteVersion((version) => version + 1));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let group: THREE.Group;
    let resizeObserver: ResizeObserver | undefined;
    let renderScene: (() => void) | undefined;

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      host.replaceChildren(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 5.2);
      const palette = readPalette();
      scene.add(new THREE.AmbientLight(palette.primary, 1.7));
      const keyLight = new THREE.DirectionalLight(palette.accent, 1.2);
      keyLight.position.set(3, 4, 5);
      scene.add(keyLight);
      group = createTopicGroup(kind, palette);
      scene.add(group);
      sceneGroupRef.current = group;

      renderScene = () => {
        const { width, height } = host.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      };
      renderSceneRef.current = renderScene;
      renderScene();
      resizeObserver = new ResizeObserver(renderScene);
      resizeObserver.observe(host);
      setWebglAvailable(true);

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        setWebglAvailable(false);
      };
      renderer.domElement.addEventListener("webglcontextlost", handleContextLost);

      return () => {
        resizeObserver?.disconnect();
        renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
        group.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose();
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => material.dispose());
          }
        });
        renderer.dispose();
        renderer.domElement.remove();
        sceneGroupRef.current = null;
        renderSceneRef.current = null;
      };
    } catch {
      setWebglAvailable(false);
      host.replaceChildren();
      return undefined;
    }
  }, [kind, paletteVersion]);

  useEffect(() => {
    if (!sceneGroupRef.current || !canvasHostRef.current) return;
    sceneGroupRef.current.rotation.y = (horizontal * Math.PI) / 180;
    sceneGroupRef.current.rotation.x = (vertical * Math.PI) / 180;
    // Rendering is intentionally demand-driven: no frame loop or auto-rotation.
    renderSceneRef.current?.();
  }, [horizontal, vertical]);

  const resetView = () => {
    setHorizontal(0);
    setVertical(0);
  };

  return (
    <Card
      className={cn("space-y-3 p-4 sm:p-5", className)}
      dir={isArabic ? "rtl" : "ltr"}
      lang={lang}
      data-testid={`topic-spatial-scene-${kind}`}
    >
      <div>
        <h3 className="text-sm font-semibold text-foreground">{heading}</h3>
        <p
          dir={textDirection(detail)}
          lang={textDirection(detail) === "rtl" ? "ar" : "en"}
          className={cn(
            "mt-1 text-xs leading-relaxed text-muted-foreground",
            textDirection(detail) === "rtl" && "font-arabic",
          )}
          role="note"
        >
          {detail}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-lg bg-muted/50">
        {webglAvailable ? (
          <div
            ref={canvasHostRef}
            className="h-48 w-full sm:h-56"
            role="img"
            aria-label={copy.visualAlt}
            data-testid={`scene-canvas-${kind}`}
          />
        ) : (
          <div
            className="grid min-h-48 place-items-center p-4 text-center sm:min-h-56"
            role="img"
            aria-label={copy.visualAlt}
            data-testid={`scene-fallback-${kind}`}
          >
            <svg aria-hidden="true" viewBox="0 0 240 112" className="h-28 w-full max-w-xs">
              {(kind === "vowel-space" || kind === "throat") && (
                <>
                  <path d={kind === "vowel-space" ? "M30 56h180" : "M120 14v84"} className="stroke-muted-foreground" strokeWidth="3" strokeLinecap="round" />
                  {[0, 1, 2].map((index) => {
                    const x = kind === "vowel-space" ? 55 + index * 65 : 120;
                    const y = kind === "vowel-space" ? 56 : 25 + index * 31;
                    return <circle key={index} cx={x} cy={y} r="11" className={index === 1 ? "fill-primary" : "fill-secondary stroke-primary"} strokeWidth="2" />;
                  })}
                </>
              )}
              {kind === "tongue" && (
                <>
                  <path d="M32 69Q84 28 132 46T208 38" className="fill-none stroke-muted-foreground" strokeWidth="5" strokeLinecap="round" />
                  {[42, 91, 143, 196].map((x, index) => (
                    <circle key={x} cx={x} cy={[62, 43, 49, 39][index]} r="8" className={index === 2 ? "fill-primary" : "fill-secondary stroke-primary"} strokeWidth="2" />
                  ))}
                </>
              )}
              {kind === "lips-nasal" && (
                <>
                  <circle cx="42" cy="56" r="13" className="fill-primary" />
                  <path d="M56 56h50m0 0q36 0 55-27h36m-91 27q36 0 55 27h36" className="fill-none stroke-muted-foreground" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="197" cy="29" r="9" className="fill-secondary stroke-primary" strokeWidth="2" />
                  <circle cx="197" cy="83" r="9" className="fill-secondary stroke-primary" strokeWidth="2" />
                </>
              )}
              {kind === "elevation" && (
                <>
                  <path d="M32 90h176" className="stroke-muted-foreground" strokeWidth="3" strokeLinecap="round" />
                  {[24, 38, 53, 68, 82].map((height, index) => (
                    <rect key={index} x={42 + index * 39} y={90 - height} width="17" height={height} rx="8" className={index === 3 ? "fill-primary" : "fill-secondary stroke-primary"} strokeWidth="2" />
                  ))}
                </>
              )}
            </svg>
          </div>
        )}
      </div>

      {!webglAvailable && <p role="status" className="text-xs text-muted-foreground">{copy.fallback}</p>}

      {webglAvailable && (
        <div className="space-y-3 border-t border-border pt-3">
          <div aria-label={isArabic ? "مفتاح النموذج" : "Model key"} className="grid grid-cols-3 gap-2" data-testid={`scene-key-${kind}`}>
            {modelKey.map((label, index) => (
              <div key={label} className="rounded-lg bg-muted/50 px-2 py-2 text-center text-xs leading-relaxed">
                <span className="mb-1 block font-mono text-primary">{formatLocalizedNumber(index + 1, lang)}</span>
                {label}
              </div>
            ))}
          </div>
          <p role="note" className="text-xs leading-relaxed text-muted-foreground" data-testid="scene-control-note">
            {modelNote}
          </p>
          <div className="space-y-2">
            <span id={`scene-horizontal-label-${controlId}`} className="text-xs text-muted-foreground">{copy.horizontal}</span>
            <Slider
              id={`scene-horizontal-${controlId}`}
              min={-30}
              max={30}
              step={1}
              value={[horizontal]}
              onValueChange={(value) => setHorizontal(value[0] ?? 0)}
              aria-labelledby={`scene-horizontal-label-${controlId}`}
              className="w-full"
              data-testid={`slider-scene-horizontal-${kind}`}
            />
          </div>
          <div className="space-y-2">
            <span id={`scene-vertical-label-${controlId}`} className="text-xs text-muted-foreground">{copy.vertical}</span>
            <Slider
              id={`scene-vertical-${controlId}`}
              min={-25}
              max={25}
              step={1}
              value={[vertical]}
              onValueChange={(value) => setVertical(value[0] ?? 0)}
              aria-labelledby={`scene-vertical-label-${controlId}`}
              className="w-full"
              data-testid={`slider-scene-vertical-${kind}`}
            />
          </div>
          <div className="flex items-center justify-between gap-3">
            <p aria-live="polite" className="text-xs text-muted-foreground">
              {copy.horizontalMark}: {formatLocalizedNumber(horizontal, lang)}° · {copy.verticalMark}: {formatLocalizedNumber(vertical, lang)}°
            </p>
            <Button type="button" variant="outline" size="sm" onClick={resetView} data-testid={`button-scene-reset-${kind}`}>
              <RotateCcw aria-hidden="true" />
              {copy.reset}
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
