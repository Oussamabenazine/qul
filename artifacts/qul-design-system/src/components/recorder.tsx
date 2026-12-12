import { useEffect, useRef, useState } from "react";
import { Mic, Square, Play, Pause, RotateCcw, MicOff } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLang } from "../hooks/use-lang";
import { cn } from "../lib/utils";

type ErrorKind = "denied" | "no-device" | "in-use" | "unsupported" | "error";
type State = "idle" | "recording" | "ready" | ErrorKind;
export type RecorderStatus = "idle" | "recording" | "ready" | "unavailable";

const MAX_RECORDING_SECONDS = 30;

function formatTimerNumber(value: number, isAr: boolean) {
  return new Intl.NumberFormat(isAr ? "ar-u-nu-arab" : "en-US", {
    minimumIntegerDigits: 2,
    maximumFractionDigits: 0,
    useGrouping: false,
  }).format(value);
}

function classifyMicError(err: unknown): ErrorKind {
  const name = err instanceof DOMException || (typeof err === "object" && err !== null && "name" in err)
    ? String((err as { name?: unknown }).name)
    : "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") {
    return "denied";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError" || name === "OverconstrainedError") {
    return "no-device";
  }
  if (name === "NotReadableError" || name === "TrackStartError" || name === "AbortError") {
    return "in-use";
  }
  if (name === "NotSupportedError") {
    return "unsupported";
  }
  return "error";
}

function getErrorCopy(kind: ErrorKind, isAr: boolean): { title: string; body: string; canRetry: boolean } {
  switch (kind) {
    case "denied":
      return {
        title: isAr ? "لم يُسمح بالوصول إلى الميكروفون" : "Microphone permission was blocked",
        body: isAr
          ? "افتح إعدادات الموقع في المتصفح واسمح بالوصول للميكروفون ثم حاول مجددًا. يمكنك دائمًا الاستماع والنطق بصوتك ثم تقييم نفسك."
          : "Allow microphone access in your browser’s site settings, then try again. You can still listen, recite aloud, and rate yourself.",
        canRetry: true,
      };
    case "no-device":
      return {
        title: isAr ? "لم يُعثَر على ميكروفون متصل" : "No microphone found on this device",
        body: isAr
          ? "تأكد من توصيل ميكروفون أو سماعة بميكروفون وتفعيله في إعدادات النظام، ثم جرّب مجددًا. يمكنك المتابعة بالنطق الذاتي والتقييم."
          : "Connect or enable a microphone in your device settings, then try again. You can still recite aloud and rate yourself.",
        canRetry: true,
      };
    case "in-use":
      return {
        title: isAr ? "الميكروفون قيد الاستخدام حاليًا" : "Microphone is busy in another app",
        body: isAr
          ? "أغلق أي تطبيق أو تبويب آخر يستخدم الميكروفون ثم حاول مجددًا."
          : "Close any other app or browser tab using your microphone, then try again.",
        canRetry: true,
      };
    case "unsupported":
      return {
        title: isAr ? "التسجيل الصوتي غير مدعوم في هذا المتصفح" : "Voice recording isn’t supported in this browser",
        body: isAr
          ? "جرّب متصفحًا حديثًا عبر اتصال آمن (HTTPS)، أو استمع للنموذج وانطق بصوتك وقيّم نفسك بهدوء."
          : "Use a modern browser over HTTPS to record, or listen to the model, recite aloud, and rate yourself calmly.",
        canRetry: false,
      };
    default:
      return {
        title: isAr ? "تعذّر بدء التسجيل الصوتي" : "Couldn’t start microphone recording",
        body: isAr
          ? "حدث خطأ غير متوقع أثناء تهيئة الميكروفون. أعد المحاولة، أو واصل النطق الذاتي والتقييم."
          : "Something interrupted microphone setup. Try again, or continue by reciting aloud and rating yourself.",
        canRetry: true,
      };
  }
}

export function Recorder({
  resetKey,
  onRecorded,
  onStateChange,
  className,
}: {
  resetKey: string;
  onRecorded?: (has: boolean) => void;
  onStateChange?: (state: RecorderStatus) => void;
  className?: string;
}) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState<State>("idle");
  const [seconds, setSeconds] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const recRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cbRef = useRef(onRecorded);
  const statusCbRef = useRef(onStateChange);
  cbRef.current = onRecorded;
  statusCbRef.current = onStateChange;
  const recorderStatus: RecorderStatus = state === "recording"
    ? "recording"
    : state === "ready"
      ? "ready"
      : state === "idle"
        ? "idle"
        : "unavailable";

  const cleanup = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioRef.current?.pause();
  };

  useEffect(() => {
    cleanup();
    if (recRef.current && recRef.current.state !== "inactive") recRef.current.stop();
    setUrl((u) => { if (u) URL.revokeObjectURL(u); return null; });
    setState(typeof window !== "undefined" && !!navigator.mediaDevices && typeof MediaRecorder !== "undefined" ? "idle" : "unsupported");
    setSeconds(0);
    setPlaying(false);
    cbRef.current?.(false);
    return cleanup;
  }, [resetKey]);

  useEffect(() => {
    statusCbRef.current?.(recorderStatus);
  }, [recorderStatus]);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => {
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        setUrl((u) => { if (u) URL.revokeObjectURL(u); return URL.createObjectURL(blob); });
        setState("ready");
        cbRef.current?.(true);
        cleanup();
      };
      recRef.current = rec;
      rec.start();
      setSeconds(0);
      setState("recording");
      timerRef.current = window.setInterval(
        () =>
          setSeconds((s) => {
            if (s >= MAX_RECORDING_SECONDS - 1) {
              if (rec.state !== "inactive") rec.stop();
            }
            return Math.min(MAX_RECORDING_SECONDS, s + 1);
          }),
        1000,
      );
    } catch (err) {
      cleanup();
      setState(classifyMicError(err));
    }
  };
  const stop = () => { if (recRef.current && recRef.current.state !== "inactive") recRef.current.stop(); };
  const play = () => {
    if (!url) return;
    if (playing) { audioRef.current?.pause(); setPlaying(false); return; }
    const a = new Audio(url);
    a.onended = () => setPlaying(false);
    audioRef.current = a;
    a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  if (state === "denied" || state === "no-device" || state === "in-use" || state === "unsupported" || state === "error") {
    const copy = getErrorCopy(state, isAr);
    return (
      <div
        role="alert"
        data-testid="status-mic-unavailable"
        data-error-kind={state}
        data-recorder-state={recorderStatus}
        data-motion-reduced={reduceMotion ? "true" : "false"}
        className={cn("flex items-start gap-3 rounded-2xl border border-dashed border-border bg-muted/50 p-4", className)}
      >
        <MicOff className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <div className="text-sm">
          <p className="font-medium">{copy.title}</p>
          <p className="text-muted-foreground mt-1 leading-relaxed">{copy.body}</p>
          {copy.canRetry && (
            <button
              type="button"
              onClick={() => setState("idle")}
              data-testid="button-retry-mic"
              className="mt-2 inline-flex items-center min-h-11 px-1 text-primary font-medium underline underline-offset-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {isAr ? "المحاولة مجددًا" : "Try again"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn("rounded-2xl border border-border bg-card p-4", className)}
      data-recorder-state={recorderStatus}
      data-motion-reduced={reduceMotion ? "true" : "false"}
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={state === "recording" ? stop : start}
          data-testid={state === "recording" ? "button-stop-recording" : "button-start-recording"}
          aria-label={state === "recording" ? (isAr ? "إيقاف التسجيل" : "Stop recording") : (isAr ? "بدء التسجيل" : "Start recording")}
          aria-pressed={state === "recording"}
          className="relative grid place-items-center h-16 w-16 rounded-full bg-destructive text-destructive-foreground shrink-0 active:scale-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
        >
          {state === "recording" && !reduceMotion && [0, 1].map((i) => (
            <motion.span key={i} className="absolute inset-0 rounded-full border-2 border-destructive" initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.8 }} />
          ))}
          {state === "recording" ? <Square aria-hidden="true" className="h-5 w-5 fill-current" /> : <Mic aria-hidden="true" className="h-6 w-6" />}
        </button>
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {state === "recording" ? (
              <motion.div key="rec" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-destructive" data-testid="status-recording" role="timer" aria-live="off">
                  {isAr
                    ? `جارٍ التسجيل · ٠:${formatTimerNumber(seconds, true)} / ٠:${formatTimerNumber(MAX_RECORDING_SECONDS, true)}`
                    : `Recording · 0:${formatTimerNumber(seconds, false)} / 0:${formatTimerNumber(MAX_RECORDING_SECONDS, false)}`}
                </p>
                <div className="flex items-center gap-1 h-6 mt-1" aria-hidden="true">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="h-full w-1 origin-center rounded-full bg-destructive/70"
                      animate={reduceMotion ? { scaleY: 0.45 } : { scaleY: [0.2, 0.5 + ((i * 37) % 50) / 100, 0.2] }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.7 + (i % 4) * 0.15, repeat: Infinity, delay: i * 0.05 }}
                    />
                  ))}
                </div>
              </motion.div>
            ) : state === "ready" ? (
              <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={play}
                  data-testid="button-play-recording"
                  aria-pressed={playing}
                  className="flex items-center gap-2 rounded-full bg-secondary px-4 min-h-11 text-sm font-medium border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  {playing ? <Pause aria-hidden="true" className="h-4 w-4" /> : <Play aria-hidden="true" className="h-4 w-4 rtl:rotate-180" />}
                  {isAr ? "استمع لتسجيلك" : "Your recording"}
                </button>
                <button
                  type="button"
                  onClick={start}
                  data-testid="button-rerecord"
                  className="flex items-center gap-1.5 px-3 min-h-11 text-sm text-muted-foreground rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <RotateCcw aria-hidden="true" className="h-4 w-4" />
                  {isAr ? "أعد التسجيل" : "Again"}
                </button>
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-sm font-medium">{isAr ? "سجّل نطقك الآن" : "Record your recitation"}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {isAr
                    ? "اضغط للبدء (حتى ٣٠ ثانية)، انطق بهدوء، ثم اضغط مجددًا للإيقاف. يبقى التسجيل على جهازك فقط."
                    : "Tap to start (up to 30 seconds), recite once, then tap again to stop. Stays on your device."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true" data-testid="status-recording-announcement">
        {state === "recording"
          ? (isAr ? "بدأ التسجيل. يمكنك إيقافه في أي وقت." : "Recording started. You can stop it at any time.")
          : state === "ready"
            ? (isAr ? "اكتمل التسجيل وأصبح جاهزًا للاستماع." : "Recording is ready to play.")
            : ""}
      </p>
    </div>
  );
}
