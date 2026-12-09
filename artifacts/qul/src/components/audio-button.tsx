import { useEffect, useRef, useState } from "react";
import { Play, Pause, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AudioButton({ src, label, testId, variant = "primary", className }: { src: string; label: string; testId: string; variant?: "primary" | "soft"; className?: string }) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => () => { ref.current?.pause(); }, []);
  useEffect(() => { ref.current?.pause(); ref.current = null; setPlaying(false); setError(false); }, [src]);

  const toggle = () => {
    if (!ref.current) {
      const a = new Audio(src);
      a.onended = () => setPlaying(false);
      a.onerror = () => { setError(true); setPlaying(false); };
      ref.current = a;
    }
    const a = ref.current;
    if (playing) { a.pause(); a.currentTime = 0; setPlaying(false); return; }
    setError(false);
    a.play().then(() => setPlaying(true)).catch(() => { setError(true); setPlaying(false); });
  };

  return (
    <button type="button" onClick={toggle} data-testid={testId} aria-label={playing ? `Stop ${label}` : `Play ${label}`}
      className={cn("group relative flex items-center gap-3 rounded-2xl px-4 min-h-14 text-left transition active:scale-[0.98]",
        variant === "primary" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground border border-border", className)}>
      <span className={cn("relative grid place-items-center h-9 w-9 rounded-full shrink-0", variant === "primary" ? "bg-primary-foreground/15" : "bg-primary text-primary-foreground")}>
        {playing && <motion.span className="absolute inset-0 rounded-full bg-accent/40" animate={{ scale: [1, 1.5], opacity: [0.6, 0] }} transition={{ duration: 1.2, repeat: Infinity }} />}
        {error ? <AlertCircle className="h-4 w-4" /> : playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
      </span>
      <span className="flex flex-col">
        <span className="text-sm font-medium">{label}</span>
        {error && <span className="text-[11px] opacity-80">Audio unavailable right now</span>}
      </span>
    </button>
  );
}
