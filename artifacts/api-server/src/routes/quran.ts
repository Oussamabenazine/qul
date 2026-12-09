import { Router, type IRouter, type Request, type Response } from "express";

const router: IRouter = Router();

interface QuranVersePayload {
  verseKey: string;
  surahName: string;
  textUthmani: string;
  textTajweed: string | null;
  translation: string;
  juzNumber: number;
  pageNumber: number;
  source: string;
}

const FALLBACK_109_1: QuranVersePayload = {
  verseKey: "109:1",
  surahName: "Surah Al-Kafirun",
  textUthmani: "قُلْ يَـٰٓأَيُّهَا ٱلْكَـٰفِرُونَ",
  textTajweed: null,
  translation: "Say, 'O disbelievers,'",
  juzNumber: 30,
  pageNumber: 603,
  source: "Quran Foundation API (api.quran.com)",
};

const cache = new Map<string, { payload: QuranVersePayload; expiresAt: number }>();

router.get("/quran/verse", async (req: Request, res: Response) => {
  const rawKey = typeof req.query.verseKey === "string" ? req.query.verseKey.trim() : "109:1";
  const verseKey = /^\d{1,3}:\d{1,3}$/.test(rawKey) ? rawKey : "109:1";

  const cached = cache.get(verseKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.json(cached.payload);
    return;
  }

  try {
    const url = `https://api.quran.com/api/v4/verses/by_key/${encodeURIComponent(verseKey)}?fields=text_uthmani,text_uthmani_tajweed&translations=131`;
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      req.log.warn({ status: response.status, verseKey }, "Quran Foundation API non-OK response");
      res.json(FALLBACK_109_1);
      return;
    }

    const data = (await response.json()) as {
      verse?: {
        verse_key?: string;
        text_uthmani?: string;
        text_uthmani_tajweed?: string;
        juz_number?: number;
        page_number?: number;
        translations?: Array<{ text?: string }>;
      };
    };

    const verse = data.verse;
    if (!verse?.text_uthmani) {
      res.json(FALLBACK_109_1);
      return;
    }

    const rawTranslation = verse.translations?.[0]?.text ?? FALLBACK_109_1.translation;
    const cleanTranslation = rawTranslation.replace(/<[^>]+>/g, "").trim();

    const payload: QuranVersePayload = {
      verseKey: verse.verse_key ?? verseKey,
      surahName: verseKey.startsWith("109:") ? "Surah Al-Kafirun" : `Surah ${verseKey.split(":")[0]}`,
      textUthmani: verse.text_uthmani.trim(),
      textTajweed: verse.text_uthmani_tajweed ?? null,
      translation: cleanTranslation,
      juzNumber: verse.juz_number ?? 30,
      pageNumber: verse.page_number ?? 603,
      source: "Quran Foundation API (api.quran.com)",
    };

    cache.set(verseKey, { payload, expiresAt: Date.now() + 60 * 60 * 1000 });
    res.json(payload);
  } catch (err) {
    req.log.warn({ err, verseKey }, "Falling back to cached verse data");
    res.json(FALLBACK_109_1);
  }
});

export default router;
