import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, BookMarked, ExternalLink, Columns2, Square } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useCompleteLesson, getGetProgressQueryKey } from "@workspace/api-client-react";
import { PageTitle } from "@/components/shell";
import { ArticulationGuide, type Letter } from "@/components/articulation";
import { AudioButton } from "@/components/audio-button";
import { useSessionId } from "@/hooks/use-session";
import { useToast } from "@/hooks/use-toast";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";
import { cn } from "@/lib/utils";

const TAFKHIM_LEVELS = [
  { rankEn: "1st", rankAr: "المرتبة ١", labelEn: "Fatha + Alif", labelAr: "مفتوح بعده ألف", ar: "قَالَ", noteEn: "Strongest fullness", noteAr: "أقوى درجات التفخيم" },
  { rankEn: "2nd", rankAr: "المرتبة ٢", labelEn: "Fatha alone", labelAr: "مفتوح ليس بعده ألف", ar: "خَلَقَكُمْ", noteEn: "Clear open heaviness", noteAr: "تفخيم واضح ومفتوح" },
  { rankEn: "3rd", rankAr: "المرتبة ٣", labelEn: "Damma", labelAr: "مضموم", ar: "يَقُولُ", noteEn: "Rounded heaviness", noteAr: "تفخيم مع ضم الشفتين" },
  { rankEn: "4th", rankAr: "المرتبة ٤", labelEn: "Sukun", labelAr: "ساكن", ar: "اقْرَأْ", noteEn: "Heavy with qalqalah", noteAr: "تفخيم مع قلقلة" },
  { rankEn: "5th", rankAr: "المرتبة ٥", labelEn: "Kasra", labelAr: "مكسور", ar: "قِيلَ", noteEn: "Gentlest heavy degree", noteAr: "أخف درجات التفخيم" },
];

const QAF_CITATIONS = [
  {
    bookEn: "Ghayat al-Murid fi Ilm al-Tajwid",
    bookAr: "غاية المريد في علم التجويد",
    authorEn: "Atiyya Qabil Nasr",
    authorAr: "عطية قابل نصر",
    refEn: "Vol. 1, pp. 157–158",
    refAr: "ج ١، ص ١٥٧–١٥٨",
    summaryEn: "Defines Tafkhim (saman filling the mouth with echo), Tarqiq (nuhul), the seven isti‘la letters, and Ibn al-Jazari’s five levels of Tafkhim.",
    summaryAr: "يعرّف التفخيم (سِمَن يدخل على صوت الحرف فيمتلئ الفم بصداه) والترقيق (نحول)، وحروف الاستعلاء السبعة، ومراتب التفخيم الخمس عند ابن الجزري.",
    url: "https://qaf.ai/passages/afab1195-7701-5ded-a4b3-2a9a20cd21b6",
  },
  {
    bookEn: "Ghayat al-Murid fi Ilm al-Tajwid",
    bookAr: "غاية المريد في علم التجويد",
    authorEn: "Atiyya Qabil Nasr",
    authorAr: "عطية قابل نصر",
    refEn: "Vol. 1, pp. 128–129",
    refAr: "ج ١، ص ١٢٨–١٢٩",
    summaryEn: "Establishes ق and ك as two distinct articulation points along the back of the tongue (aqsa al-lisan), with ك slightly forward toward the middle.",
    summaryAr: "يبيّن أن للقاف والكاف مخرجين مستقلّين من أقصى اللسان، وأن مخرج الكاف متقدّم قليلًا أسفل مخرج القاف نحو وسط اللسان.",
    url: "https://qaf.ai/passages/4627e81a-2c25-522b-b6da-94495cf5218c",
  },
  {
    bookEn: "Sharh Tayyibat al-Nashr",
    bookAr: "شرح طيبة النشر",
    authorEn: "Muhibb al-Din al-Nuwayri",
    authorAr: "محب الدين النويري",
    refEn: "Vol. 1, p. 231",
    refAr: "ج ١، ص ٢٣١",
    summaryEn: "Classifies ق and ك as the two lahawiyyah (uvular/velar) letters adjacent to the uvula (al-lahat) between the mouth and throat.",
    summaryAr: "يصنّف القاف والكاف بأنهما الحرفان اللهويّان نسبةً إلى اللهاة الواقعة بين الفم والحلق.",
    url: "https://qaf.ai/passages/668f3abb-5344-56d9-8e8d-542ce6cbcd8b",
  },
];

export default function LessonPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const [letter, setLetter] = useState<Letter>("qaf");
  const [compareMode, setCompareMode] = useState(false);
  const sessionId = useSessionId();
  const qc = useQueryClient();
  const [, nav] = useLocation();
  const { toast } = useToast();
  const complete = useCompleteLesson();

  const finish = () =>
    complete.mutate(
      { data: { sessionId } },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getGetProgressQueryKey({ sessionId }) });
          nav("/practice");
        },
        onError: () =>
          toast({
            title: isAr ? "تعذّر حفظ إتمام الدرس" : "Couldn't mark the lesson complete",
            description: isAr ? "حاول مجددًا بعد لحظة." : "Please try again in a moment.",
          }),
      },
    );

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? "الوحدة الأولى · الدرس التمهيدي" : "Starter Module 01 · Lesson"}
        title={isAr ? "التَّفْخِيم والتَّرْقِيق" : "Tafkhim & Tarqiq"}
        arabic="تَفْخِيم"
      >
        {isAr ? (
          <>
            بعض الحروف تُنطق ممتلئةً مفخّمة، وبعضها تُنطق رقيقةً خفيفة. التفريق بين{" "}
            <ArabicTerm ar="التَّفْخِيم" /> و<ArabicTerm ar="التَّرْقِيق" /> يحفظ معنى كلمات القرآن ويمنح تلاوتك وضوحًا وجمالًا.
          </>
        ) : (
          <>
            Some letters are spoken full and heavy (<ArabicTerm ar="التَّفْخِيم" en="Tafkhim" />); others thin and light (
            <ArabicTerm ar="التَّرْقِيق" en="Tarqiq" />). Keeping their{" "}
            <ArabicTerm ar="المَخْرَج" en="Makhraj" /> distinct protects the exact meaning of Quranic words.
          </>
        )}
      </PageTitle>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl p-6 bg-primary text-primary-foreground"
        >
          <p dir="rtl" lang="ar" className="font-arabic text-4xl">تَفْخِيم</p>
          <h2 className="font-display text-xl mt-3">
            {isAr ? "ما هو التَّفْخِيم؟" : "What is Tafkhim?"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed opacity-90">
            {isAr ? (
              <>
                هو سِمَنٌ يَدْخُلُ على صوت الحرف فيمتلئ الفم بصداه. يرتفع <ArabicTerm ar="أَقْصَى اللِّسَان" inverted /> نحو الحنك الأعلى فيخرج الصوت عميقًا وممتلئًا.
              </>
            ) : (
              <>
                Heaviness (<ArabicTerm ar="التَّسْمِين" en="fullness" inverted />). The back of the tongue (
                <ArabicTerm ar="أَقْصَى اللِّسَان" en="Aqsa al-Lisan" inverted />) rises, filling the mouth cavity with warm resonance.
              </>
            )}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-3xl p-6 bg-secondary text-secondary-foreground border border-border"
        >
          <p dir="rtl" lang="ar" className="font-arabic text-4xl">تَرْقِيق</p>
          <h2 className="font-display text-xl mt-3">
            {isAr ? "ما هو التَّرْقِيق؟" : "What is Tarqiq?"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed opacity-90">
            {isAr ? (
              <>
                هو نُحُولٌ يَدْخُلُ على صوت الحرف فلا يمتلئ الفم بصداه. يبقى اللسان منخفضًا بصفة{" "}
                <ArabicTerm ar="الِاسْتِفَال" /> فيخرج الصوت نقيًّا وخفيفًا إلى الأمام.
              </>
            ) : (
              <>
                Lightness (<ArabicTerm ar="التَّنْحِيف" en="thinness" />). The tongue stays lower and flatter (
                <ArabicTerm ar="الِاسْتِفَال" en="Istifal" />), keeping the sound crisp and forward without hollow echo.
              </>
            )}
          </p>
        </motion.div>
      </div>

      {/* Crystal-Clear 2D Interactive Articulation Guide */}
      <section className="rounded-[2rem] bg-card border border-border p-5 md:p-7">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-display text-2xl">
              {isAr ? "أين يخرج الصوت؟ (رسم توضيحي واضح)" : "Where the sound is born"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isAr
                ? "بدّل بين القاف المفخّمة والكاف المرقّقة، أو قارنهما جنبًا إلى جنب لترى فرق موضع اللسان فورًا."
                : "Switch between heavy ق and light ك, or compare side-by-side to see the exact tongue shift instantly."}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Single vs Side-by-Side Compare Toggle */}
            <div role="tablist" aria-label={isAr ? "طريقة العرض" : "Diagram view"} className="flex rounded-full bg-muted p-1">
              <button
                type="button"
                role="tab"
                aria-selected={!compareMode}
                onClick={() => setCompareMode(false)}
                data-testid="button-view-single"
                className={cn(
                  "px-3 min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition",
                  !compareMode ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                )}
              >
                <Square className="h-3.5 w-3.5" />
                {isAr ? "حرف واحد" : "Single"}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={compareMode}
                onClick={() => setCompareMode(true)}
                data-testid="button-view-compare"
                className={cn(
                  "px-3 min-h-9 rounded-full text-xs font-medium inline-flex items-center gap-1.5 transition",
                  compareMode ? "bg-background text-foreground shadow-xs" : "text-muted-foreground",
                )}
              >
                <Columns2 className="h-3.5 w-3.5" />
                {isAr ? "مقارنة ق / ك" : "Compare ق / ك"}
              </button>
            </div>

            {!compareMode && (
              <div role="tablist" aria-label={isAr ? "اختر الحرف" : "Select letter"} className="relative flex rounded-full bg-muted p-1">
                {(["qaf", "kaf"] as Letter[]).map((l) => (
                  <button
                    key={l}
                    role="tab"
                    aria-selected={letter === l}
                    onClick={() => setLetter(l)}
                    data-testid={`button-toggle-${l}`}
                    className={cn(
                      "relative px-4 min-h-10 rounded-full text-sm font-medium flex items-center gap-2",
                      letter === l ? "text-primary-foreground" : "text-muted-foreground",
                    )}
                  >
                    {letter === l && (
                      <motion.span
                        layoutId="lettertab"
                        className={cn("absolute inset-0 rounded-full", l === "qaf" ? "bg-primary" : "bg-accent")}
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <span className={cn("relative font-arabic text-2xl leading-none", letter === l && l === "kaf" && "text-accent-foreground")}>
                      {l === "qaf" ? "ق" : "ك"}
                    </span>
                    <span className={cn("relative", letter === l && l === "kaf" && "text-accent-foreground")}>
                      {l === "qaf" ? (isAr ? "مفخّم" : "Heavy") : (isAr ? "مرقّق" : "Light")}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {compareMode ? (
          <div className="grid md:grid-cols-2 gap-4 mt-5">
            {(["qaf", "kaf"] as Letter[]).map((l) => (
              <div key={l} className="rounded-2xl bg-background border border-border/70 p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg">
                    {l === "qaf"
                      ? isAr ? "حرف القاف — مفخّم" : "Qaf — Heavy (Tafkhim)"
                      : isAr ? "حرف الكاف — مرقّق" : "Kaf — Light (Tarqiq)"}
                  </span>
                  <span dir="rtl" lang="ar" className={cn("font-arabic text-4xl leading-none", l === "qaf" ? "text-primary" : "text-accent")}>
                    {l === "qaf" ? "قَ" : "كَ"}
                  </span>
                </div>
                <ArticulationGuide letter={l} />
                <AudioButton
                  src={audioUrl(l === "qaf" ? "qaf.mp3" : "kaf.mp3")}
                  label={l === "qaf" ? (isAr ? "استمع إلى قَ" : "Hear قَ") : (isAr ? "استمع إلى كَ" : "Hear كَ")}
                  testId={`button-compare-play-${l}`}
                  variant={l === "qaf" ? "primary" : "soft"}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-[1.25fr_1fr] gap-6 mt-5 items-center">
            <div className="rounded-2xl bg-background border border-border/60 p-3.5">
              <ArticulationGuide letter={letter} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${letter}-${lang}`}
                initial={{ opacity: 0, x: isAr ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isAr ? 10 : -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-baseline gap-3">
                  <span dir="rtl" lang="ar" className={cn("font-arabic text-7xl leading-none", letter === "qaf" ? "text-primary" : "text-accent")}>
                    {letter === "qaf" ? "ق" : "ك"}
                  </span>
                  <div>
                    <span className="font-display text-xl block">
                      {letter === "qaf"
                        ? isAr ? "القاف — مفخّمة دائمًا" : "Qaf — always heavy"
                        : isAr ? "الكاف — مرقّقة دائمًا" : "Kaf — always light"}
                    </span>
                    <span dir="rtl" lang="ar" className="font-arabic text-sm text-muted-foreground block mt-0.5">
                      {letter === "qaf"
                        ? "أَقْصَى اللِّسَانِ مَعَ الحَنَكِ الأَعْلَى اللَّحْمِيّ"
                        : "أَقْصَى اللِّسَانِ أَسْفَلَ مَخْرَجِ القَافِ قَلِيلًا"}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed">
                  {letter === "qaf" ? (
                    isAr ? (
                      <>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>يرتفع <ArabicTerm ar="أَقْصَى اللِّسَان" /> حتى يلامس <ArabicTerm ar="الحَنَك اللَّحْمِي" /> قريبًا من اللهاة.</span></li>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>يبقى الحلق مفتوحًا وعميقًا، فيمتلئ الفم بصدى <ArabicTerm ar="التَّفْخِيم" />.</span></li>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>القاف من حروف <ArabicTerm ar="الِاسْتِعْلَاء" /> السبعة المجموعة في: <span className="font-arabic font-bold text-primary">خُصَّ ضَغْطٍ قِظْ</span>.</span></li>
                      </>
                    ) : (
                      <>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>The deepest back of the tongue (<ArabicTerm ar="أَقْصَى اللِّسَان" en="Aqsa al-Lisan" />) rises to touch the soft palate &amp; uvula (<ArabicTerm ar="اللَّهَاة" en="Al-Lahat" />).</span></li>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>Keep the throat open so warm <ArabicTerm ar="التَّفْخِيم" en="Tafkhim" /> resonance fills the mouth.</span></li>
                        <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>One of the seven elevated <ArabicTerm ar="الِاسْتِعْلَاء" en="Isti‘la" /> letters (<span dir="rtl" lang="ar" className="font-arabic text-base font-bold text-primary">خُصَّ ضَغْطٍ قِظْ</span>).</span></li>
                      </>
                    )
                  ) : isAr ? (
                    <>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>يتقدّم <ArabicTerm ar="مَخْرَج الكَاف" /> قليلًا إلى الأمام عند التقاء الحنك العظمي واللحمي.</span></li>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>يبقى اللسان منخفضًا بصفة <ArabicTerm ar="الِاسْتِفَال" /> فيخرج الصوت رقيقًا دون تضخيم.</span></li>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>تُرقَّق الكاف دائمًا وتُختم بنفسٍ خفيف طبيعي يُسمّى <ArabicTerm ar="الهَمْس" />.</span></li>
                    </>
                  ) : (
                    <>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>Touch slightly further forward than ق, right where the hard &amp; soft palate meet.</span></li>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>The tongue stays flatter (<ArabicTerm ar="الِاسْتِفَال" en="Istifal" />) so the tone stays light (<ArabicTerm ar="التَّرْقِيق" en="Tarqiq" />).</span></li>
                      <li className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" /><span>Releases with a gentle, natural breath called <ArabicTerm ar="الهَمْس" en="Hams" />.</span></li>
                    </>
                  )}
                </ul>

                <div className="grid grid-cols-2 gap-2 mt-5">
                  <AudioButton
                    src={audioUrl("qaf.mp3")}
                    label={isAr ? "استمع قَ" : "Hear قَ"}
                    testId="button-play-lesson-qaf"
                    variant={letter === "qaf" ? "primary" : "soft"}
                  />
                  <AudioButton
                    src={audioUrl("kaf.mp3")}
                    label={isAr ? "استمع كَ" : "Hear كَ"}
                    testId="button-play-lesson-kaf"
                    variant={letter === "kaf" ? "primary" : "soft"}
                  />
                </div>
                <div className="mt-2">
                  <AudioButton
                    src={audioUrl(letter === "qaf" ? "qaf-slow.mp3" : "kaf-slow.mp3")}
                    label={isAr ? `استمع ببطء (٠.٥×) لـ ${letter === "qaf" ? "قَ" : "كَ"}` : `Listen slowly (0.5×) — ${letter === "qaf" ? "قَ" : "كَ"}`}
                    testId="button-play-lesson-slow"
                    variant="soft"
                    playbackRate={0.75}
                    className="w-full"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Classical Tajweed Grounding & Qaf Citations */}
      <section className="mt-8 rounded-[2rem] bg-card border border-border p-5 md:p-7 space-y-6">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-accent font-semibold inline-flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5" />
              {isAr ? "التأصيل العلمي من كتب التجويد" : "Classical Tajweed Grounding"}
            </p>
            <h2 className="font-display text-2xl mt-1">
              {isAr ? "مراتب التفخيم الخمس لحرف القاف" : "Five Levels of Tafkhim for ق"}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isAr
                ? "وفق مذهب الإمام ابن الجزري، تبقى حروف الاستعلاء مفخّمة في جميع حالاتها، وتبلغ أقصاها مع المفتوح بعده ألف وأخفّها مع المكسور."
                : "Per Imam Ibn al-Jazari, heavy letters remain heavy on every vowel—strongest before an alif and gentlest on a kasra."}
            </p>
          </div>
          <span dir="rtl" lang="ar" className="font-arabic text-xl text-primary bg-primary/10 px-3.5 py-1.5 rounded-full">
            خُصَّ ضَغْطٍ قِظْ
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {TAFKHIM_LEVELS.map((lvl) => (
            <div key={lvl.ar} className="rounded-2xl bg-background border border-border/70 p-3.5 text-center">
              <span className="text-[11px] font-semibold text-accent">{isAr ? lvl.rankAr : lvl.rankEn}</span>
              <p dir="rtl" lang="ar" className="font-arabic text-2xl text-primary mt-1">{lvl.ar}</p>
              <p className="text-xs font-medium mt-1">{isAr ? lvl.labelAr : lvl.labelEn}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{isAr ? lvl.noteAr : lvl.noteEn}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-border/70">
          <p className="text-xs text-muted-foreground mb-3">
            {isAr ? "مصادر علمية موثّقة عبر منصة قاف (Qaf)" : "Verified Scholarly Sources via Qaf"}
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            {QAF_CITATIONS.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl bg-background border border-border/70 p-4 hover:border-primary/40 transition flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <p dir="rtl" lang="ar" className="font-arabic text-base text-primary">{src.bookAr}</p>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                  </div>
                  {!isAr && <p className="text-xs font-medium text-foreground mt-0.5">{src.bookEn}</p>}
                  <p className="text-[11px] text-muted-foreground">
                    {isAr ? `${src.authorAr} · ${src.refAr}` : `${src.authorEn} · ${src.refEn}`}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {isAr ? src.summaryAr : src.summaryEn}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-10 flex flex-col items-center text-center">
        <p className="text-muted-foreground text-sm max-w-md">
          {isAr ? (
            <>جرّب التبديل عدة مرات واشعر بحركة لسانك: إلى الخلف بعمق مع <span className="font-arabic text-lg font-bold text-primary">ق</span>، وإلى الأمام بخفّة مع <span className="font-arabic text-lg font-bold text-accent">ك</span>.</>
          ) : (
            <>Toggle a few times and feel it in your own mouth: back and deep for <span className="font-arabic text-lg font-bold text-primary">ق</span>, a touch forward and light for <span className="font-arabic text-lg font-bold text-accent">ك</span>.</>
          )}
        </p>
        <button
          onClick={finish}
          disabled={complete.isPending || !sessionId}
          data-testid="button-complete-lesson"
          className="mt-5 inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 min-h-14 font-semibold disabled:opacity-60 active:scale-[0.98] transition"
        >
          <Check className="h-4 w-4" />
          {complete.isPending
            ? isAr ? "جارٍ الحفظ…" : "Saving…"
            : isAr ? "أكمل الدرس وابدأ التدريب" : "Complete lesson & practice"}
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}
