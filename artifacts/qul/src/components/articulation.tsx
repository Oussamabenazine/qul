import { motion } from "framer-motion";

export type Letter = "qaf" | "kaf";

// Side view, face looking left. Same command structure so paths morph.
const TONGUE: Record<Letter, string> = {
  qaf: "M 118 232 C 128 214 150 206 176 204 C 206 200 236 186 262 160 C 276 146 286 150 290 172 C 294 200 290 238 282 266 L 118 266 Z",
  kaf: "M 118 232 C 128 212 152 200 180 190 C 210 172 234 158 248 160 C 266 162 280 180 286 200 C 292 226 290 246 282 266 L 118 266 Z",
};
const CONTACT: Record<Letter, { x: number; y: number }> = { qaf: { x: 272, y: 150 }, kaf: { x: 236, y: 146 } };
const VELUM: Record<Letter, string> = {
  qaf: "M 226 132 C 248 134 266 140 278 150 C 284 156 282 164 276 166",
  kaf: "M 226 132 C 250 132 268 136 280 146 C 288 152 288 162 282 166",
};

export function ArticulationGuide({ letter }: { letter: Letter }) {
  const heavy = letter === "qaf";
  const c = CONTACT[letter];
  const ease = { duration: 0.9, ease: [0.65, 0, 0.35, 1] as const };
  return (
    <svg viewBox="40 40 340 320" className="w-full h-auto" role="img" aria-label={heavy ? "Tongue back raised to the uvula for qaf" : "Tongue middle-back touching the soft palate for kaf"} data-testid="svg-articulation">
      <defs>
        <linearGradient id="throat" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="hsl(208 62% 24%)" stopOpacity=".15" />
          <stop offset="1" stopColor="hsl(208 62% 24%)" stopOpacity=".02" />
        </linearGradient>
      </defs>
      {/* head silhouette */}
      <path d="M 300 60 C 220 50 140 60 104 100 C 88 118 92 140 80 156 C 70 170 62 178 74 186 C 84 192 86 196 82 204 C 78 214 92 218 96 224 C 92 232 90 240 100 246 C 96 256 100 268 116 270 C 140 274 150 290 150 320 L 150 350 L 340 350 L 336 250 C 360 210 366 120 300 60 Z"
        fill="hsl(36 45% 88%)" stroke="hsl(212 30% 30%)" strokeWidth="2" />
      {/* hard palate */}
      <path d="M 104 196 C 140 170 180 140 226 132" fill="none" stroke="hsl(212 35% 25%)" strokeWidth="5" strokeLinecap="round" />
      {/* throat/pharynx */}
      <motion.path initial={false} animate={{ d: heavy ? "M 288 170 C 300 210 304 260 300 350 L 330 350 C 330 270 320 200 300 160 Z" : "M 288 170 C 296 210 300 260 296 350 L 320 350 C 322 270 314 200 300 160 Z" }}
        transition={ease} fill="url(#throat)" stroke="hsl(212 25% 45%)" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* soft palate + uvula */}
      <motion.path initial={false} animate={{ d: VELUM[letter] }} transition={ease} fill="none" stroke="hsl(4 50% 55%)" strokeWidth="7" strokeLinecap="round" />
      {/* teeth & lips */}
      <path d="M 100 200 l 4 10 M 104 232 l 2 -9" stroke="hsl(40 45% 98%)" strokeWidth="6" strokeLinecap="round" />
      {/* tongue */}
      <motion.path initial={false} animate={{ d: TONGUE[letter], fill: heavy ? "hsl(208 62% 30%)" : "hsl(32 82% 55%)" }} transition={ease} fillOpacity={0.88} stroke="hsl(212 45% 14%)" strokeWidth="1.5" />
      {/* contact point */}
      <motion.g initial={false} animate={{ x: c.x, y: c.y }} transition={ease}>
        <motion.circle r="14" fill="none" stroke="hsl(32 82% 52%)" strokeWidth="2" animate={{ scale: [1, 1.6], opacity: [0.9, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
        <circle r="6" fill="hsl(32 82% 52%)" stroke="hsl(40 45% 98%)" strokeWidth="2" />
      </motion.g>
      {/* resonance waves for heavy */}
      <motion.g initial={false} animate={{ opacity: heavy ? 1 : 0 }} transition={{ duration: 0.6 }}>
        {[0, 1, 2].map((i) => (
          <motion.path key={i} d={`M ${170 - i * 14} ${110 + i * 4} q 30 -20 60 0`} fill="none" stroke="hsl(208 62% 30%)" strokeWidth="2" strokeLinecap="round"
            animate={{ opacity: [0.2, 0.8, 0.2] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }} />
        ))}
      </motion.g>
      <g fontFamily="Outfit, sans-serif" fontSize="11" fill="hsl(212 20% 30%)">
        <text x="120" y="126">hard palate</text>
        <text x="290" y="120">soft palate</text>
        <text x="300" y="134">& uvula</text>
        <text x="312" y="300">throat</text>
        <text x="150" y="292">tongue</text>
      </g>
    </svg>
  );
}
