import { useEffect, useRef, useState } from "react";
import { Mic, Square, Play, Pause, RotateCcw, MicOff } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

type State = "idle" | "recording" | "ready" | "denied" | "unsupported";

export function Recorder({ resetKey, onRecorded }: { resetKey: string; onRecorded?: (has: boolean) => void }) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const [state, setState] = useState<State>("idle");
  const [seconds, setSeconds] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const recRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cbRef = useRef(onRecorded);
  cbRef.current = onRecorded;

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
      timerRef.current = window.setInterval(() => setSeconds((s) => { if (s >= 29) { rec.state !== "inactive" && rec.stop(); } return s + 1; }), 1000);
    } catch {
      setState("denied");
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

  if (state === "denied" || state === "unsupported") {
    return (
      <div data-testid="status-mic-unavailable" className="flex gap-3 items-start rounded-2xl border border-dashed border-border bg-muted/50 p-4">
        <MicOff className="h-5 w-5 text-muted-foreground mt-0.5 shrink-0" />
        <div className="text-sm">
          <p className="font-medium">
            {state === "denied"
              ? isAr ? "لم يُسمح بالوصول إلى الميكروفون" : "Microphone access was not allowed"
              : isAr ? "التسجيل الصوتي غير مدعوم في هذا المتصفح" : "Recording isn't available in this browser"}
          </p>
          <p className="text-muted-foreground mt-1">
            {isAr
              ? "يمكنك الاستماع والنطق بصوتك ثم تقييم نفسك بصدق. لتسجيل صوتك، اسمح بالوصول للميكروفون من إعدادات المتصفح."
              : "You can still listen, recite aloud on your own, and rate yourself honestly. To record, allow microphone access in your browser settings and try again."}
          </p>
          {state === "denied" && (
            <button onClick={() => setState("idle")} data-testid="button-retry-mic" className="mt-2 text-primary font-medium underline underline-offset-4">
              {isAr ? "المحاولة مجددًا" : "Try again"}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={state === "recording" ? stop : start}
          data-testid={state === "recording" ? "button-stop-recording" : "button-start-recording"}
          aria-label={state === "recording" ? (isAr ? "إيقاف التسجيل" : "Stop recording") : (isAr ? "بدء التسجيل" : "Start recording")}
          className="relative grid place-items-center h-16 w-16 rounded-full bg-destructive text-destructive-foreground shrink-0 active:scale-95 transition"
        >
          {state === "recording" && [0, 1].map((i) => (
            <motion.span key={i} className="absolute inset-0 rounded-full border-2 border-destructive" initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.8 }} />
          ))}
          {state === "recording" ? <Square className="h-5 w-5 fill-current" /> : <Mic className="h-6 w-6" />}
        </button>
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            {state === "recording" ? (
              <motion.div key="rec" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <p className="text-sm font-medium text-destructive" data-testid="status-recording">
                  {isAr ? `جارٍ التسجيل · 0:${String(seconds).padStart(2, "0")}` : `Recording · 0:${String(seconds).padStart(2, "0")}`}
                </p>
                <div className="flex items-center gap-1 h-6 mt-1">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <motion.span key={i} className="w-1 rounded-full bg-destructive/70 h-full origin-center" animate={{ scaleY: [0.2, 0.5 + ((i * 37) % 50) / 100, 0.2] }} transition={{ duration: 0.7 + (i % 4) * 0.15, repeat: Infinity, delay: i * 0.05 }} />
                  ))}
                </div>
              </motion.div>
            ) : state === "ready" ? (
              <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-wrap items-center gap-2">
                <button onClick={play} data-testid="button-play-recording" className="flex items-center gap-2 rounded-full bg-secondary px-4 min-h-11 text-sm font-medium border border-border">
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 rtl:rotate-180" />}
                  {isAr ? "استمع لتسجيلك" : "Your recording"}
                </button>
                <button onClick={start} data-testid="button-rerecord" className="flex items-center gap-1.5 px-3 min-h-11 text-sm text-muted-foreground">
                  <RotateCcw className="h-4 w-4" />
                  {isAr ? "أعد التسجيل" : "Again"}
                </button>
              </motion.div>
            ) : (
              <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p className="text-sm font-medium">{isAr ? "سجّل نطقك الآن" : "Record your recitation"}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {isAr ? "اضغط، انطق بهدوء، ثم اضغط مجددًا للإيقاف. يبقى التسجيل على جهازك فقط." : "Tap, recite once, tap again to stop. Stays on your device."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
