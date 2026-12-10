import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, BookOpen, Mic } from "lucide-react";
import { AudioButton } from "@workspace/qul-design-system/components/audio-button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { PageTitle } from "@/components/shell";
import { useLang, ArabicTerm } from "@/lib/i18n";
import { audioUrl } from "@/lib/session";

interface QuizQuestion {
  id: string;
  unitId: string;
  unitLabelEn: string;
  unitLabelAr: string;
  promptEn: string;
  promptAr: string;
  arabicSample?: string;
  audioFile?: string;
  options: { id: string; en: string; ar: string }[];
  correctId: string;
  explanationEn: string;
  explanationAr: string;
  sourceEn: string;
  sourceAr: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: "q1-nun-izhar",
    unitId: "nun-sakinah",
    unitLabelEn: "Unit 03 · Nun Sakinah",
    unitLabelAr: "الوحدة ٠٣ · النون الساكنة",
    promptEn: "In «مِنْ خَوْفٍ», Nun Sakinah (نْ) is followed by the throat letter خ. Which rule applies?",
    promptAr: "في قوله تعالى «مِنْ خَوْفٍ»، جاءت النون الساكنة قبل حرف الحلق (خ). ما الحكم التجويدي هنا؟",
    arabicSample: "مِنْ خَوْفٍ",
    options: [
      { id: "a", en: "Izhar Halqi — pronounce Nun clearly without extra Ghunnah", ar: "الإظهار الحلقي — نطق النون بوضوح دون غنة زائدة" },
      { id: "b", en: "Idgham — merge Nun into خ with Ghunnah", ar: "الإدغام — إدخال النون في الخاء بغنة" },
      { id: "c", en: "Iqlab — turn Nun into a soft Mim", ar: "الإقلاب — قلب النون ميمًا مخفاة" },
    ],
    correctId: "a",
    explanationEn: "خ is one of the six throat letters (ء هـ ع ح غ خ), so Nun Sakinah is pronounced clearly (Izhar Halqi) without extra nasal hold.",
    explanationAr: "حرف الخاء من حروف الحلق الستة (ء هـ ع ح غ خ)، لذا يجب الإظهار الحلقي للنون الساكنة بوضوح من غير غنة زائدة.",
    sourceEn: "Tuhfat al-Atfal (Qaf)",
    sourceAr: "تحفة الأطفال (قاف)",
  },
  {
    id: "q2-listening-qaf",
    unitId: "tafkhim",
    unitLabelEn: "Unit 07 · Audio Recognition",
    unitLabelAr: "الوحدة ٠٧ · تمييز صوتي",
    promptEn: "Listen to this male model recitation. Does it use heavy Tafkhim (ق) or light Tarqiq (ك)?",
    promptAr: "استمع إلى التلاوة النموذجية. هل الصوت هنا مفخّم (ق) أم مرقّق (ك)؟",
    audioFile: "qalb.mp3",
    options: [
      { id: "a", en: "Heavy Tafkhim — قَلْب (Qalb: heart)", ar: "تفخيم — قَلْب (بمعنى الفؤاد)" },
      { id: "b", en: "Light Tarqiq — كَلْب (Kalb: dog)", ar: "ترقيق — كَلْب (بكاف مرقّقة)" },
    ],
    correctId: "a",
    explanationEn: "You heard قَلْب with a full, deep back-tongue articulation (Tafkhim). Keeping ق heavy and ك light protects the exact meaning.",
    explanationAr: "الكلمة هي «قَلْب» بقافٍ مفخّمة من أقصى اللسان مع الحنك اللحمي؛ التفريق بينها وبين «كَلْب» يحفظ المعنى.",
    sourceEn: "Ghayat al-Murid (Qaf)",
    sourceAr: "غاية المريد في علم التجويد (قاف)",
  },
  {
    id: "q3-ghunnah",
    unitId: "ghunnah",
    unitLabelEn: "Unit 05 · Ghunnah",
    unitLabelAr: "الوحدة ٠٥ · الغنة",
    promptEn: "How long do you hold the nasal Ghunnah on a doubled Nun or Mim (إِنَّ / ثُمَّ) in Hafs ‘an ‘Asim?",
    promptAr: "ما مقدار الغنة الواجبة في النون والميم المشددتين مثل «إِنَّ» و«ثُمَّ» في رواية حفص عن عاصم؟",
    arabicSample: "إِنَّ · ثُمَّ",
    options: [
      { id: "a", en: "No hold — move immediately", ar: "بلا غنة — الانتقال فورًا" },
      { id: "b", en: "2 steady counts (Harakat) from Al-Khayshum", ar: "حركتان كاملتان من الخيشوم" },
      { id: "c", en: "6 counts like Madd Lazim", ar: "٦ حركات مثل المد اللازم" },
    ],
    correctId: "b",
    explanationEn: "Doubled Nun (نّ) and Mim (مّ) always carry a full 2-count nasal Ghunnah emerging from Al-Khayshum.",
    explanationAr: "يجب إظهار الغنة في النون والميم المشددتين أكمل ما تكون بمقدار حركتين تخرجان من الخيشوم.",
    sourceEn: "al-Wafi fi Kayfiyyat Tartil al-Qur'an (Qaf)",
    sourceAr: "الوافي في كيفية ترتيل القرآن الكريم (قاف)",
  },
  {
    id: "q4-madd-muttasil",
    unitId: "mudud",
    unitLabelEn: "Unit 06 · Al-Mudud",
    unitLabelAr: "الوحدة ٠٦ · أحكام المدّ",
    promptEn: "In «السَّمَاءِ», the long vowel Alif is followed by Hamza in the same word. What is this Madd and its length in Hafs (Shatibiyyah)?",
    promptAr: "في كلمة «السَّمَاءِ»، جاء حرف المدّ وبعده همزة في نفس الكلمة. ما نوع هذا المدّ ومقداره عند حفص من طريق الشاطبية؟",
    arabicSample: "السَّمَاءِ",
    options: [
      { id: "a", en: "Madd Tabi‘i — 2 counts", ar: "مدّ طبيعي — حركتان" },
      { id: "b", en: "Madd Wajib Muttasil — 4 or 5 counts", ar: "مدّ واجب متصل — ٤ أو ٥ حركات" },
      { id: "c", en: "No elongation needed", ar: "لا مدّ فيه" },
    ],
    correctId: "b",
    explanationEn: "Because the vowel and Hamza appear inside the same word, it is Madd Wajib Muttasil—held 4 or 5 counts in Hafs ‘an ‘Asim.",
    explanationAr: "لاجتماع حرف المدّ والهمزة في كلمة واحدة يسمّى مدًّا واجبًا متصلًا ويُمدّ ٤ أو ٥ حركات عند حفص.",
    sourceEn: "Hidayat al-Qari (Qaf)",
    sourceAr: "هداية القاري إلى تجويد كلام الباري (قاف)",
  },
  {
    id: "q5-qalqalah",
    unitId: "qalqalah",
    unitLabelEn: "Unit 08 · Al-Qalqalah",
    unitLabelAr: "الوحدة ٠٨ · القلقلة",
    promptEn: "Which five Arabic letters take Qalqalah (clean elastic bounce) when they are sakin?",
    promptAr: "ما الحروف الخمسة التي تُقلقَل عند سكونها في التلاوة؟",
    arabicSample: "الْفَلَقْ · أَحَدْ",
    options: [
      { id: "a", en: "ق ط ب ج د (Qutbu Jaddin — قُطْبُ جَدٍّ)", ar: "ق ط ب ج د (مجموعة في: قُطْبُ جَدٍّ)" },
      { id: "b", en: "ي ر م ل و ن (Yarmalun — يَرْمَلُون)", ar: "ي ر م ل و ن (مجموعة في: يَرْمَلُون)" },
      { id: "c", en: "ء هـ ع ح غ خ (Throat letters)", ar: "ء هـ ع ح غ خ (حروف الحلق)" },
    ],
    correctId: "a",
    explanationEn: "The five Qalqalah letters are gathered in «قُطْبُ جَدٍّ» (ق ط ب ج د)—giving a clear elastic release without adding a vowel.",
    explanationAr: "حروف القلقلة خمسة مجموعة في لفظ «قُطْبُ جَدٍّ»، وتكون صغرى في وسط الكلام وكبرى عند الوقف.",
    sourceEn: "Fath Rabb al-Bariyya (Qaf)",
    sourceAr: "فتح رب البرية شرح الجزرية (قاف)",
  },
  {
    id: "q6-mim-sakinah",
    unitId: "mim-sakinah",
    unitLabelEn: "Unit 04 · Mim Sakinah",
    unitLabelAr: "الوحدة ٠٤ · الميم الساكنة",
    promptEn: "In «تَرْمِيهِم بِحِجَارَةٍ», Mim Sakinah (مْ) meets ب. Which rule applies?",
    promptAr: "في قوله تعالى «تَرْمِيهِم بِحِجَارَةٍ»، جاءت الميم الساكنة وبعدها باء. ما الحكم هنا؟",
    arabicSample: "تَرْمِيهِم بِحِجَارَةٍ",
    options: [
      { id: "a", en: "Ikhfa Shafawi — soft labial concealment with 2-count Ghunnah", ar: "الإخفاء الشفوي — إخفاء الميم بلطف مع غنة حركتين" },
      { id: "b", en: "Izhar Shafawi — clear Mim without Ghunnah", ar: "الإظهار الشفوي — إظهار الميم بلا غنة" },
      { id: "c", en: "Qalqalah Kubra", ar: "قلقلة كبرى" },
    ],
    correctId: "a",
    explanationEn: "Whenever Mim Sakinah (مْ) is followed by ب, apply Ikhfa Shafawi with a gentle lip touch and 2 counts of Ghunnah.",
    explanationAr: "إذا أتى بعد الميم الساكنة حرف الباء يكون الحكم إخفاءً شفويًّا مع غنة حركتين وتلامس خفيف للشفتين.",
    sourceEn: "Fath Rabb al-Bariyya (Qaf)",
    sourceAr: "فتح رب البرية شرح الجزرية (قاف)",
  },
  {
    id: "q7-lam-allah",
    unitId: "tafkhim",
    unitLabelEn: "Unit 07 · Lam of Allah",
    unitLabelAr: "الوحدة ٠٧ · لام لفظ الجلالة",
    promptEn: "In «بِسْمِ اللَّهِ», the Lam of Allah comes after a Kasra (ـِ). How is it pronounced?",
    promptAr: "في «بِسْمِ اللَّهِ»، سُبقت لام لفظ الجلالة بكسرة. كيف تُنطق اللام؟",
    arabicSample: "بِسْمِ اللَّهِ",
    options: [
      { id: "a", en: "Heavy (Tafkhim)", ar: "مفخّمة (تغليظ اللام)" },
      { id: "b", en: "Light (Tarqiq) because it follows a Kasra", ar: "مرقّقة لأن ما قبلها مكسور" },
    ],
    correctId: "b",
    explanationEn: "The Lam in «اللَّه» is light (Tarqiq) after a Kasra (بِسْمِ اللَّهِ) and heavy (Tafkhim) after a Fatha or Damma (قُلْ هُوَ اللَّهُ).",
    explanationAr: "تُرقَّق لام لفظ الجلالة إذا سُبقت بكسر مثل «بِسْمِ اللَّهِ»، وتُفخَّم إذا سُبقت بفتح أو ضم مثل «قُلْ هُوَ اللَّهُ».",
    sourceEn: "Ghayat al-Murid (Qaf)",
    sourceAr: "غاية المريد في علم التجويد (قاف)",
  },
  {
    id: "q8-waqf",
    unitId: "waqf",
    unitLabelEn: "Unit 09 · Al-Waqf",
    unitLabelAr: "الوحدة ٠٩ · الوقف والابتداء",
    promptEn: "What does the small Mushaf stop sign «لا» above a word guide you to do?",
    promptAr: "إلى ماذا تشير علامة الوقف «لا» في المصحف الشريف؟",
    arabicSample: "لا",
    options: [
      { id: "a", en: "Do not stop here — stopping would break the meaning", ar: "ممنوع الوقف هنا — لأن الوقف يُخلّ بالمعنى" },
      { id: "b", en: "Mandatory stop", ar: "وقف لازم" },
      { id: "c", en: "Stretch the vowel to 6 counts", ar: "مدّ الحرف ٦ حركات" },
    ],
    correctId: "a",
    explanationEn: "«لا» marks a place where stopping would cut off the sentence’s meaning. Keep flowing until a clean pause.",
    explanationAr: "علامة «لا» تنبّه القارئ إلى عدم الوقف لأن المعنى لم يتمّ بعد؛ وإن اضطررت للوقف فارجع كلمةً لتصل المعنى.",
    sourceEn: "al-Nashr fi al-Qira'at al-Ashr (Qaf)",
    sourceAr: "النشر في القراءات العشر — ابن الجزري (قاف)",
  },
];

export default function QuizPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUESTIONS[idx];
  const answered = selected !== null;
  const isCorrect = selected === q.correctId;

  const choose = (optId: string) => {
    if (answered) return;
    setSelected(optId);
    if (optId === q.correctId) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx < QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div>
      <PageTitle
        eyebrow={isAr ? "اختبار التجويد التفاعلي · حفص عن عاصم" : "Hafs ‘an ‘Asim Knowledge Check"}
        title={isAr ? "اختبر فهمك لأحكام التجويد" : "Tajweed Quiz"}
        arabic="اخْتِبَار"
      >
        {isAr ? (
          <>٨ أسئلة هادئة تغطي أحكام <ArabicTerm ar="التَّجْوِيد" /> الأساسية مع شرحٍ فوري ومصادر موثّقة عبر قاف.</>
        ) : (
          <>8 calm, non-judgmental questions across all core <ArabicTerm ar="التَّجْوِيد" en="Tajweed" /> rules—with instant explanations backed by Qaf.</>
        )}
      </PageTitle>

      {finished ? (
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] bg-card border border-border p-7 md:p-9 text-center space-y-5"
          data-testid="quiz-summary"
        >
          <span className="inline-grid place-items-center h-14 w-14 rounded-full bg-primary/10 text-primary mx-auto">
            <CheckCircle2 className="h-7 w-7" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold">
              {isAr ? "تقدّم جميل — ما شاء الله" : "Nice progress"}
            </p>
            <h2 className="font-display text-3xl mt-1">
              {isAr ? `أجبت بدقة على ${score} من ${QUESTIONS.length} أسئلة` : `You recognized ${score} of ${QUESTIONS.length} rules`}
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto leading-relaxed">
              {isAr
                ? "كل مراجعة هادئة ترسّخ القاعدة في ذهنك وتجعلك تقرأ القرآن بثقةٍ أكبر."
                : "You are building real control. Every calm review makes these rules feel natural in your daily recitation."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={restart}
              data-testid="button-retake-quiz"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" />
              {isAr ? "أعد الاختبار" : "Retake quiz"}
            </button>
            <Link
              href="/lesson"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 min-h-12 text-sm font-medium"
            >
              <BookOpen className="h-4 w-4" />
              {isAr ? "مراجعة الدروس" : "Review lessons"}
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 min-h-12 text-sm font-medium"
            >
              <Mic className="h-4 w-4" />
              {isAr ? "التدريب الصوتي" : "Voice practice"}
            </Link>
          </div>
        </motion.section>
      ) : (
        <div className="space-y-5">
          {/* Progress Dots */}
          <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>{isAr ? `السؤال ${idx + 1} من ${QUESTIONS.length}` : `Question ${idx + 1} of ${QUESTIONS.length}`}</span>
            <span className="font-medium text-primary">{isAr ? q.unitLabelAr : q.unitLabelEn}</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={idx + 1}
            aria-valuemin={1}
            aria-valuemax={QUESTIONS.length}
            aria-label={isAr ? "تقدّم الاختبار" : "Quiz progress"}
            className="flex gap-1.5"
          >
            {QUESTIONS.map((item, i) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i < idx ? "bg-primary" : i === idx ? "bg-accent" : "bg-muted",
                )}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.section
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2rem] bg-card border border-border p-6 md:p-7 space-y-5"
            >
              <h2 className="font-display text-xl md:text-2xl leading-snug">
                {isAr ? q.promptAr : q.promptEn}
              </h2>

              {q.arabicSample && (
                <div className="rounded-2xl bg-secondary/55 border border-border/60 py-5 px-4 text-center">
                  <p dir="rtl" lang="ar" className="font-quran text-4xl md:text-5xl text-primary leading-relaxed">
                    {q.arabicSample}
                  </p>
                </div>
              )}

              {q.audioFile && (
                <AudioButton
                  src={audioUrl(q.audioFile)}
                  label={isAr ? "استمع للتلاوة النموذجية (صوت قارئ)" : "Play model recitation (male voice)"}
                  testId="button-quiz-audio"
                  className="w-full"
                />
              )}

              <div className="space-y-2.5">
                {q.options.map((opt) => {
                  const chosen = selected === opt.id;
                  const rightOption = opt.id === q.correctId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(opt.id)}
                      data-testid={`quiz-opt-${opt.id}`}
                      className={cn(
                        "w-full rounded-2xl border p-4 text-start text-sm font-medium transition flex items-center justify-between gap-3",
                        !answered && "bg-background border-border hover:border-primary/50 active:scale-[0.99]",
                        answered && rightOption && "bg-primary/10 border-primary text-foreground",
                        answered && chosen && !rightOption && "bg-accent/15 border-accent text-foreground",
                        answered && !chosen && !rightOption && "opacity-55 bg-background border-border",
                      )}
                    >
                      <span>{isAr ? opt.ar : opt.en}</span>
                      {answered && rightOption && <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl bg-secondary/70 border border-border p-4 space-y-2"
                  data-testid="quiz-explanation"
                >
                  <p className="text-sm font-semibold text-primary flex items-center gap-1.5">
                    {isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <HelpCircle className="h-4 w-4 text-primary" />}
                    {isCorrect
                      ? isAr ? "تقدّم جميل — أصبت الحكم بدقة." : "Nice progress — you spotted the rule cleanly."
                      : isAr ? "محاولة طيبة — إليك توضيح القاعدة بهدوء:" : "Good try — here’s how this rule works:"}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {isAr ? q.explanationAr : q.explanationEn}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1 text-xs text-muted-foreground flex-wrap">
                    <span>{isAr ? `المصدر: ${q.sourceAr}` : `Source: ${q.sourceEn}`}</span>
                    <Link href={`/lesson?unit=${q.unitId}`} className="text-primary font-medium hover:underline underline-offset-4">
                      {isAr ? "راجع الوحدة في الدرس" : "Open unit in Lesson"}
                    </Link>
                  </div>
                </motion.div>
              )}

              {answered && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={next}
                    data-testid="button-quiz-next"
                    className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 min-h-12 text-sm font-semibold"
                  >
                    {idx < QUESTIONS.length - 1
                      ? isAr ? "السؤال التالي" : "Next question"
                      : isAr ? "عرض النتيجة" : "See summary"}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                </div>
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
