import { motion } from "framer-motion";
import { useLang } from "../hooks/use-lang";

export type Letter = "qaf" | "kaf";

// Crystal-clear side-profile sagittal view (face looking LEFT, throat on RIGHT).
// Same path command structure for Qaf and Kaf so Framer Motion morphs smoothly.
const TONGUE_PATH: Record<Letter, string> = {
  // Qaf: deepest back of tongue (aqsa al-lisan) rises firmly up to soft palate/uvula; middle dips slightly for resonance dome
  qaf: "M 134 226 C 148 214 176 218 206 214 C 238 208 264 182 280 158 C 292 142 304 150 306 176 C 308 208 302 246 292 272 L 154 272 C 142 262 132 244 134 226 Z",
  // Kaf: tongue shifts slightly FORWARD to the hard/soft palate border, staying flatter without back-dome depression
  kaf: "M 134 224 C 148 208 176 196 206 184 C 232 164 252 150 264 156 C 280 164 294 186 300 208 C 306 232 302 252 292 272 L 154 272 C 142 262 132 242 134 224 Z",
};

// Exact makhraj contact points
const CONTACT_POINT: Record<Letter, { x: number; y: number }> = {
  qaf: { x: 286, y: 150 }, // Back — Soft Palate / Uvula
  kaf: { x: 252, y: 147 }, // Slightly forward — Hard/Soft Palate border
};

const SOFT_PALATE_PATH: Record<Letter, string> = {
  qaf: "M 244 132 C 266 134 284 142 296 156 C 302 164 300 174 292 176",
  kaf: "M 244 132 C 268 133 286 139 298 152 C 305 160 304 171 296 175",
};

export function ArticulationGuide({
  letter,
  compact = false,
}: {
  letter: Letter;
  compact?: boolean;
}) {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const heavy = letter === "qaf";
  const active = CONTACT_POINT[letter];
  const other = CONTACT_POINT[heavy ? "kaf" : "qaf"];
  const ease = { duration: 0.75, ease: [0.4, 0, 0.2, 1] as const };

  return (
    <div className="w-full select-none" data-testid={`guide-2d-${letter}`}>
      {/* Orientation & Letter Header */}
      <div className="flex items-center justify-between gap-2 px-1 pb-2 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="h-2 w-2 rounded-full bg-foreground/30" />
          {isAr ? "مُقَدِّمَة الفَم (الشَّفَتَان)" : "Front (Lips & Teeth)"}
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium">
          {isAr ? "مُؤَخِّرَة الفَم (الحَلْق)" : "Back (Throat)"}
          <span className="h-2 w-2 rounded-full bg-primary/50" />
        </span>
      </div>

      <svg
        viewBox="16 20 424 316"
        className="w-full h-auto block"
        role="img"
        aria-label={
          isAr
            ? heavy
              ? "رسم توضيحي لمخرج حرف القاف: يرتفع أقصى اللسان إلى الحنك اللحمي واللهاة مع تفخيم الصوت"
              : "رسم توضيحي لمخرج حرف الكاف: يتقدم أقصى اللسان قليلًا نحو التقاء الحنك العظمي واللحمي مع ترقيق الصوت"
            : heavy
              ? "2D side-profile diagram for Qaf: back of tongue rises to the soft palate and uvula for heavy resonance"
              : "2D side-profile diagram for Kaf: tongue touches slightly forward where hard and soft palate meet for light clarity"
        }
        data-testid="svg-articulation"
      >
        <defs>
          <linearGradient id={`cavity-${letter}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={heavy ? "#0F4C45" : "#C59B5F"} stopOpacity="0.12" />
            <stop offset="1" stopColor={heavy ? "#0F4C45" : "#C59B5F"} stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`skin-${letter}`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#F5EBDC" />
            <stop offset="1" stopColor="#E9DBC6" />
          </linearGradient>
        </defs>

        {/* 1. Unmistakable Human Head Side Profile (Forehead, Nose, Lips, Chin, Neck) */}
        <path
          d="M 326 52
             C 246 38 158 52 124 94
             C 114 106 112 122 108 134
             L 86 168
             C 80 176 84 184 96 186
             L 106 188
             C 104 195 96 200 100 206
             C 104 210 112 210 116 212
             C 110 220 100 226 104 234
             C 108 240 116 242 114 250
             C 112 264 126 276 148 278
             C 166 280 176 292 178 324
             L 354 324
             L 352 240
             C 374 198 378 92 326 52 Z"
          fill={`url(#skin-${letter})`}
          stroke="#4A5552"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Subtle eye brow & eye cue so any 15-year-old immediately sees a human profile */}
        <path d="M 122 126 Q 134 121 144 126" fill="none" stroke="#6E7572" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="133" cy="136" rx="5.5" ry="3" fill="#4A5552" opacity="0.75" />

        {/* 2. Oral Cavity & Throat Airway Background */}
        <path
          d="M 118 196
             C 150 162 194 134 244 132
             C 278 132 308 150 316 182
             L 322 324
             L 290 324
             L 292 272
             L 154 272
             C 138 258 122 236 118 220 Z"
          fill="#FFFDF9"
          stroke="#C8BFA8"
          strokeWidth="1.2"
        />

        {/* Resonance Fill inside Mouth (stronger for heavy Qaf) */}
        <motion.path
          d="M 126 206 C 156 168 198 138 246 136 C 276 136 298 154 304 182 L 300 250 L 146 250 Z"
          fill={`url(#cavity-${letter})`}
          initial={false}
          animate={{ opacity: heavy ? 1 : 0.35 }}
          transition={ease}
        />

        {/* Throat Passageway Dotted Guide */}
        <path
          d="M 314 184 L 320 320"
          fill="none"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.55"
        />

        {/* 3. Upper & Lower Front Teeth (White, immediately readable) */}
        <rect x="116" y="196" width="10" height="17" rx="4" fill="#FFFFFF" stroke="#4A5552" strokeWidth="1.5" />
        <rect x="120" y="226" width="10" height="15" rx="4" fill="#FFFFFF" stroke="#4A5552" strokeWidth="1.5" />

        {/* 4. Roof of Mouth: Hard Palate (Navy/Slate) */}
        <path
          d="M 126 196 C 154 166 196 136 244 132"
          fill="none"
          stroke="#1E3A5F"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* 5. Soft Palate & Uvula (Warm Terracotta) */}
        <motion.path
          initial={false}
          animate={{ d: SOFT_PALATE_PATH[letter] }}
          transition={ease}
          fill="none"
          stroke="#C85A47"
          strokeWidth="7.5"
          strokeLinecap="round"
        />

        {/* 6. Animated Tongue */}
        <motion.path
          initial={false}
          animate={{
            d: TONGUE_PATH[letter],
            fill: heavy ? "#0F4C45" : "#C98A32",
          }}
          transition={ease}
          fillOpacity={0.9}
          stroke="#172A28"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Subtle Tongue Spine Highlight */}
        <motion.path
          initial={false}
          animate={{
            d: heavy
              ? "M 152 228 C 194 226 244 210 278 172"
              : "M 152 222 C 192 204 228 182 256 168",
          }}
          transition={ease}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />

        {/* 7. Acoustic Cue: Heavy Resonance Waves (Qaf) vs. Crisp Forward Breath (Kaf) */}
        <motion.g initial={false} animate={{ opacity: heavy ? 1 : 0 }} transition={{ duration: 0.4 }}>
          {[0, 1, 2].map((i) => (
            <motion.path
              key={`res-${i}`}
              d={`M ${178 - i * 10} ${186 - i * 8} Q ${210} ${166 - i * 10} ${242 + i * 6} ${182 - i * 6}`}
              fill="none"
              stroke="#0F4C45"
              strokeWidth="2.2"
              strokeLinecap="round"
              animate={{ opacity: [0.18, 0.78, 0.18] }}
              transition={{ duration: 1.9, repeat: Infinity, delay: i * 0.25 }}
            />
          ))}
        </motion.g>

        <motion.g initial={false} animate={{ opacity: heavy ? 0 : 1 }} transition={{ duration: 0.4 }}>
          {/* Gentle Hams air stream moving forward out of the mouth */}
          <motion.path
            d="M 220 176 Q 178 184 140 212"
            fill="none"
            stroke="#C98A32"
            strokeWidth="2.2"
            strokeDasharray="5 5"
            strokeLinecap="round"
            animate={{ strokeDashoffset: [16, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "linear" }}
          />
          <polygon points="134,215 144,207 146,216" fill="#C98A32" />
        </motion.g>

        {/* 8. Ghost Marker for the OTHER letter so the millimeter shift is unmistakable */}
        <g transform={`translate(${other.x}, ${other.y})`} opacity="0.45">
          <circle r="5" fill="none" stroke="#4A5552" strokeWidth="1.5" strokeDasharray="2 2" />
        </g>

        {/* 9. Active Glowing Makhraj Contact Point */}
        <motion.g initial={false} animate={{ x: active.x, y: active.y }} transition={ease}>
          <motion.circle
            r="14"
            fill="none"
            stroke={heavy ? "#D97706" : "#0F4C45"}
            strokeWidth="2.2"
            animate={{ scale: [0.85, 1.55], opacity: [0.9, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <circle
            r="6.5"
            fill={heavy ? "#F59E0B" : "#0F4C45"}
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
        </motion.g>

        {/* 10. Crisp Callout Leader Lines & Clean Non-Overlapping Labels */}
        {!compact && (
          <g
            fontFamily={isAr ? "'IBM Plex Sans Arabic', sans-serif" : "'Space Grotesk', sans-serif"}
            fontSize={isAr ? "13.5" : "11"}
            fontWeight="600"
          >
            {/* Hard Palate Callout */}
            <line x1="184" y1="146" x2="108" y2="76" stroke="#1E3A5F" strokeWidth="1.2" opacity="0.7" />
            <circle cx="184" cy="146" r="2.5" fill="#1E3A5F" />
            <text x="92" y="64" textAnchor="middle" fill="#1E3A5F">
              {isAr ? "الحَنَك العَظْمِي" : "Hard Palate"}
            </text>
            {!isAr && (
              <text x="92" y="78" textAnchor="middle" fontFamily="'IBM Plex Sans Arabic', sans-serif" fontSize="12" fill="#475569">
                الحَنَك العَظْمِي
              </text>
            )}

            {/* Soft Palate & Uvula Callout */}
            <line x1="292" y1="144" x2="368" y2="82" stroke="#C85A47" strokeWidth="1.2" opacity="0.8" />
            <circle cx="292" cy="144" r="2.5" fill="#C85A47" />
            <text x="382" y="68" textAnchor="middle" fill="#B54634">
              {isAr ? "الحَنَك اللَّحْمِي واللَّهَاة" : "Soft Palate & Uvula"}
            </text>
            {!isAr && (
              <text x="382" y="82" textAnchor="middle" fontFamily="'IBM Plex Sans Arabic', sans-serif" fontSize="12" fill="#B54634">
                اللَّهَاة
              </text>
            )}

            {/* Active Contact Callout Pill */}
            <g transform="translate(242, 42)">
              <rect
                x="-68"
                y="-15"
                width="136"
                height="24"
                rx="12"
                fill={heavy ? "#0F4C45" : "#C98A32"}
              />
              <text x="0" y="1" textAnchor="middle" fill="#FFFFFF" fontSize={isAr ? "13" : "10.5"}>
                {isAr
                  ? heavy
                    ? "مَخْرَج ق (أقصى الخلف)"
                    : "مَخْرَج ك (أمام ق قليلًا)"
                  : heavy
                    ? "ق Contact (Further back)"
                    : "ك Contact (Slightly forward)"}
              </text>
            </g>

            {/* Tongue Label */}
            <text x="218" y="252" textAnchor="middle" fill="#FFFFFF" fontSize={isAr ? "15" : "12"}>
              {isAr ? "اللِّسَان" : "Tongue · اللِّسَان"}
            </text>

            {/* Throat Label */}
            <text x="354" y="294" textAnchor="middle" fill="#475569">
              {isAr ? "الحَلْق" : "Throat"}
            </text>
          </g>
        )}
      </svg>

      {/* Bottom Color Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-[11px] text-muted-foreground border-t border-border/50 mt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#1E3A5F]" />
          {isAr ? "الحَنَك العَظْمِي" : "Hard palate"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#C85A47]" />
          {isAr ? "الحَنَك اللَّحْمِي واللَّهَاة" : "Soft palate & uvula"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
          {isAr ? "نُقْطَة المَخْرَج" : "Makhraj contact"}
        </span>
      </div>
    </div>
  );
}
