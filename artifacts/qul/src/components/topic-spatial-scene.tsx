import { useEffect, useId, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import * as THREE from "three";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card } from "@workspace/qul-design-system/components/ui/card";
import { Slider } from "@workspace/qul-design-system/components/ui/slider";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { getVocalTractLandmarks, VocalTractIllustration } from "@/components/vocal-tract-illustration";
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
  background: THREE.Color;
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
    background: tokenColor("--background"),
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

function addExtrudedShape(
  group: THREE.Group,
  color: THREE.Color,
  draw: (shape: THREE.Shape) => void,
  opacity = 1,
  zOffset = 0,
) {
  const shape = new THREE.Shape();
  draw(shape);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.18,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  geometry.translate(0, 0, -0.09);
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.76,
    metalness: 0,
    transparent: opacity < 1,
    opacity,
    depthWrite: opacity === 1,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.z = zOffset;
  group.add(mesh);
  return mesh;
}

function addSphere(group: THREE.Group, color: THREE.Color, position: [number, number, number], scale = 1) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.09 * scale, 20, 16), makeMaterial(color));
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function addRing(group: THREE.Group, color: THREE.Color, position: [number, number, number], scale = 1) {
  const mesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.16 * scale, 0.025, 8, 36),
    makeMaterial(color),
  );
  mesh.position.set(...position);
  group.add(mesh);
  return mesh;
}

function addCurve(group: THREE.Group, color: THREE.Color, points: [number, number, number][], radius = 0.035) {
  const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 32, radius, 10, false),
    makeMaterial(color),
  );
  group.add(mesh);
  return mesh;
}

const ACTIVE_MODEL_POINTS: Record<TopicSpatialKind, [number, number, number][]> = {
  "vowel-space": [[-0.07, -0.13, 0.22]],
  throat: [[0.8, -0.14, 0.22], [0.83, -0.43, 0.22], [0.85, -0.71, 0.22]],
  tongue: [[0.32, -0.25, 0.22], [-0.1, -0.31, 0.22], [-0.42, -0.4, 0.22], [-0.76, -0.24, 0.22]],
  "lips-nasal": [[-0.93, -0.07, 0.22], [-0.57, 0.36, 0.22]],
  elevation: [[0.21, -0.24, 0.22]],
};

function createTopicGroup(kind: TopicSpatialKind, palette: TokenPalette) {
  const group = new THREE.Group();
  const { background, primary, secondary, accent, muted } = palette;

  // The shallow extruded profile keeps the same sagittal view as the 2D guide,
  // while the bevel and depth make the mouth and throat readable in 3D.
  addExtrudedShape(group, secondary, (shape) => {
    shape.moveTo(-1.42, 0.33);
    shape.bezierCurveTo(-1.34, 0.49, -1.13, 0.51, -1.04, 0.77);
    shape.bezierCurveTo(-0.88, 1.14, -0.14, 1.2, 0.55, 0.98);
    shape.bezierCurveTo(1.08, 0.81, 1.34, 0.4, 1.28, 0.02);
    shape.bezierCurveTo(1.23, -0.34, 1.18, -0.8, 0.96, -1.04);
    shape.lineTo(0.52, -1.04);
    shape.bezierCurveTo(0.44, -0.67, 0.51, -0.29, 0.28, -0.04);
    shape.bezierCurveTo(0.02, 0.18, -0.49, 0.12, -0.82, 0.07);
    shape.bezierCurveTo(-1.09, 0.04, -1.25, 0.19, -1.42, 0.33);
  }, 0.38, -0.14);

  addExtrudedShape(group, background, (shape) => {
    shape.moveTo(-1.27, 0.42);
    shape.bezierCurveTo(-1.07, 0.62, -0.86, 0.76, -0.49, 0.79);
    shape.bezierCurveTo(-0.16, 0.82, 0.15, 0.76, 0.42, 0.56);
    shape.lineTo(0.26, 0.38);
    shape.bezierCurveTo(-0.16, 0.51, -0.63, 0.54, -0.95, 0.51);
    shape.bezierCurveTo(-1.09, 0.5, -1.19, 0.46, -1.27, 0.42);
  }, 1, 0.02);

  addExtrudedShape(group, background, (shape) => {
    shape.moveTo(-1.25, 0.19);
    shape.bezierCurveTo(-0.88, 0.29, -0.3, 0.31, 0.24, 0.2);
    shape.bezierCurveTo(0.43, 0.15, 0.55, 0.03, 0.59, -0.13);
    shape.lineTo(0.55, -0.45);
    shape.bezierCurveTo(0.23, -0.39, -0.24, -0.27, -0.68, -0.13);
    shape.bezierCurveTo(-0.97, -0.06, -1.16, 0.02, -1.25, 0.19);
  }, 0.9, 0.04);

  // The tongue shape changes only for the raised-tongue lesson.
  addExtrudedShape(group, primary, (shape) => {
    if (kind === "elevation") {
      shape.moveTo(-1.12, -0.08);
      shape.bezierCurveTo(-0.78, -0.4, -0.18, -0.26, 0.2, 0.02);
      shape.bezierCurveTo(0.36, 0.15, 0.45, 0.17, 0.57, 0.1);
      shape.bezierCurveTo(0.38, -0.21, 0.08, -0.42, -0.31, -0.47);
      shape.bezierCurveTo(-0.74, -0.48, -1.04, -0.34, -1.12, -0.08);
    } else {
      shape.moveTo(-1.12, -0.08);
      shape.bezierCurveTo(-0.78, -0.42, -0.19, -0.45, 0.27, -0.25);
      shape.bezierCurveTo(0.4, -0.19, 0.49, -0.13, 0.58, -0.06);
      shape.bezierCurveTo(0.32, -0.06, 0.03, -0.12, -0.33, -0.16);
      shape.bezierCurveTo(-0.68, -0.19, -0.98, -0.11, -1.12, -0.08);
    }
  }, 0.86, 0.08);

  addCurve(group, muted, [[-1.2, 0.2, 0.25], [-0.85, 0.3, 0.25], [-0.34, 0.31, 0.25], [0.13, 0.23, 0.25], [0.4, 0.12, 0.25]], 0.055);
  addCurve(group, muted, [[0.53, 0.12, 0.25], [0.62, -0.12, 0.25], [0.61, -0.48, 0.25], [0.58, -0.86, 0.25]], 0.075);
  addCurve(group, primary, [[-1.24, 0.46, 0.25], [-0.92, 0.59, 0.25], [-0.48, 0.63, 0.25], [-0.03, 0.58, 0.25], [0.26, 0.43, 0.25]], 0.04);
  [-0.99, -0.9, -0.81].forEach((x) => {
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.13, 0.1), makeMaterial(muted));
    tooth.position.set(x, 0.15, 0.27);
    group.add(tooth);
  });

  const airflow: [number, number, number][] = kind === "lips-nasal"
    ? [[0.58, -0.82, 0.31], [0.59, -0.39, 0.31], [0.44, 0.05, 0.31], [0.15, 0.36, 0.31], [-0.48, 0.46, 0.31], [-1.16, 0.43, 0.31]]
    : [[0.58, -0.82, 0.31], [0.59, -0.39, 0.31], [0.44, 0.05, 0.31], [-0.08, 0.1, 0.31], [-0.62, 0.12, 0.31], [-1.12, 0.12, 0.31]];
  addCurve(group, accent, airflow, 0.018);
  airflow.slice(1, -1).forEach((point, index) => {
    if (index % 2 === 0) addSphere(group, accent, point, 0.55);
  });

  ACTIVE_MODEL_POINTS[kind].forEach((point) => {
    addRing(group, accent, point, 0.82);
    addSphere(group, primary, point, 0.72);
  });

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
    ? "مقطع جانبي مبسّط للفم والحلق يوضح موضع هذا الموضوع، وليس نموذجًا تشريحيًا دقيقًا."
    : "A simplified side cutaway of the mouth and throat showing this topic's articulation area, not exact anatomy.");
  const modelKey = isArabic
    ? {
        "vowel-space": ["مجرى الأنف", "الحنك", "اللسان", "الحلق"],
        throat: ["أدنى الحلق", "وسط الحلق", "أقصى الحلق", "اللسان"],
        tongue: ["أقصى اللسان", "وسطه وحافتاه", "طرفه"],
        "lips-nasal": ["الشفتان", "مجرى الفم", "مجرى الأنف", "الحلق"],
        elevation: ["طرف اللسان", "أقصى اللسان", "الحنك", "جريان الهواء"],
      }[kind]
    : {
        "vowel-space": ["Nasal passage", "Palate", "Tongue", "Throat"],
        throat: ["Upper throat", "Middle throat", "Deep throat", "Tongue"],
        tongue: ["Tongue back", "Tongue middle", "Tongue edge", "Tongue tip"],
        "lips-nasal": ["Lips", "Oral passage", "Nasal passage", "Throat"],
        elevation: ["Tongue tip", "Raised tongue back", "Palate", "Airflow"],
      }[kind];
  const modelLandmarks = getVocalTractLandmarks(kind, lang)
    ?? (isArabic && kind === "tongue"
      ? ["أقصى اللسان", "وسط اللسان", "حافة اللسان", "طرف اللسان"]
      : modelKey);
  const sceneAlt = isArabic
    ? `${heading}. مقطع جانبي: ${modelLandmarks.join("، ")}`
    : `${heading}. Side cutaway: ${modelLandmarks.join(", ")}`;
  const modelNote = isArabic
    ? "حرّك المنزلقين لتدوير الرسم فقط؛ لا يغيّران النطق ولا يقدّمان تصحيحًا صوتيًا."
    : "The numbers match the highlighted points and the key below. Rotation changes only the view; QUL does not score your pronunciation.";
  const localizedModelNote = isArabic
    ? "تطابق الأرقام النقاط المميزة ومفتاح النموذج أدناه. يغيّر التدوير زاوية العرض فقط؛ ولا يقيّم QUL نطقك."
    : modelNote;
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
        visualAlt: `${heading}. Side cutaway: ${modelKey.join(", ")}`,
        fallback: "Three-dimensional viewing is unavailable in this browser. This simplified side cutaway still shows the articulation area.",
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
      camera.position.set(0, 0.05, 5.2);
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
            className="h-60 w-full sm:h-72"
            role="img"
            aria-label={sceneAlt}
            data-testid={`scene-canvas-${kind}`}
          />
        ) : (
          <div className="rounded-lg bg-muted/50 p-3" data-testid={`scene-fallback-${kind}`}>
            <VocalTractIllustration kind={kind} lang={lang} />
          </div>
        )}
      </div>

      {!webglAvailable && <p role="status" className="text-xs text-muted-foreground">{copy.fallback}</p>}

      {webglAvailable && (
        <div className="space-y-3 border-t border-border pt-3">
          <div aria-label={isArabic ? "أجزاء النموذج" : "Model landmarks"} className="grid grid-cols-2 gap-2 sm:grid-cols-4" data-testid={`scene-key-${kind}`}>
            {modelLandmarks.map((label, index) => (
              <div key={label} className="rounded-lg bg-muted/50 px-2 py-2 text-center text-xs leading-relaxed">
                <span className="mb-1 block font-mono text-primary">{formatLocalizedNumber(index + 1, lang)}</span>
                {label}
              </div>
            ))}
          </div>
          <p role="note" className="text-xs leading-relaxed text-muted-foreground" data-testid="scene-control-note">
            {localizedModelNote}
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
