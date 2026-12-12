import { Link } from "wouter";
import { CircleHelp, Sparkles } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@workspace/qul-design-system/components/ui/accordion";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { cn } from "@workspace/qul-design-system/lib/utils";
import { useLang } from "@/lib/i18n";

const FAQ = {
  en: [
    {
      q: "What is QUL for?",
      a: "QUL is a guided companion for learning and practising theoretical Tajweed rules in the Hafs ‘an ‘Asim curriculum.",
    },
    {
      q: "How is the curriculum organized?",
      a: "The curriculum has nine chapters. Each chapter is divided into learning topics. A topic explains one rule, offers related examples, then links to focused Guided Practice and a quiz for that topic.",
    },
    {
      q: "How do practice and recording work?",
      a: "Practice prompts are connected to the selected chapter. Available model audio is provided only where reviewed audio exists. Recordings stay in your browser for local playback and are not uploaded.",
    },
    {
      q: "What do quiz results mean?",
      a: "A result shows how you answered that set of questions. It is a learning signal, not a ruling on your recitation or mastery. Revisit the relevant topic and ask a teacher when you need validation.",
    },
    {
      q: "How are lesson sources shown?",
      a: "Each topic links to relevant source passages indexed through Qaf. These citations support traceability; Qaf indexing is not teacher approval. Curriculum content remains subject to qualified Tajweed review.",
    },
    {
      q: "Can I use the app without an account?",
      a: "Yes. Guest mode is available. Quran ID is shown as a planned option, but account linking and Quran Foundation account APIs are not connected in this version.",
    },
  ],
  ar: [
    {
      q: "ما الغرض من قُلْ؟",
      a: "قُلْ رفيق موجّه لتعلّم قواعد التجويد النظرية والتدرّب عليها في منهج حفص عن عاصم.",
    },
    {
      q: "كيف نُظّم المنهج؟",
      a: "يتكوّن المنهج من تسعة أبواب، وينقسم كل باب إلى موضوعات تعليمية. يشرح الموضوع قاعدة واحدة ويعرض أمثلة مرتبطة بها، ثم يتيح تدريبًا موجّهًا واختبارًا خاصًا بالموضوع.",
    },
    {
      q: "كيف يعمل التدريب والتسجيل؟",
      a: "ترتبط توجيهات التدريب بالباب المختار. لا يُعرض صوت نموذجي إلا عند توفر تسجيل مُراجع. تبقى تسجيلاتك داخل المتصفح للتشغيل المحلي ولا تُرفع.",
    },
    {
      q: "ماذا تعني نتائج الاختبار؟",
      a: "توضح النتيجة إجاباتك في مجموعة الأسئلة هذه، وهي إشارة للتعلّم وليست حكمًا على التلاوة أو الإتقان. راجع الموضوع واستعن بمعلم عند الحاجة إلى التحقق.",
    },
    {
      q: "كيف تُعرض مصادر الدروس؟",
      a: "يرتبط كل موضوع بمقاطع مصادر مناسبة مفهرسة عبر قاف. تساعد الإحالات على تتبع المصدر، لكن فهرسة قاف لا تعني اعتماد المعلم، وما زال المحتوى بحاجة إلى مراجعة مختص في التجويد.",
    },
    {
      q: "هل أستطيع استخدام التطبيق دون حساب؟",
      a: "نعم، وضع الضيف متاح. يظهر Quran ID كخيار مخطط له، لكن ربط الحساب وواجهات حساب Quran Foundation غير متصلة في هذه النسخة.",
    },
  ],
} as const;

const COPY = {
  en: {
    title: "Find your way around QUL",
    replay: "Start the tour",
    faq: "Frequently asked questions",
  },
  ar: {
    title: "تعرّف على أقسام قُلْ",
    replay: "ابدأ الجولة",
    faq: "الأسئلة الشائعة",
  },
} as const;

export default function HelpPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const items = isAr ? FAQ.ar : FAQ.en;

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className={cn("text-xl font-semibold", isAr ? "font-arabic" : "font-display")}>{copy.title}</h1>
        <Button asChild data-testid="button-replay-tour">
          <Link href="/?tour=1">
            <Sparkles aria-hidden="true" className="me-2 h-4 w-4" />
            {copy.replay}
          </Link>
        </Button>
      </header>

      <section aria-labelledby="faq-heading">
        <div className="mb-3 flex items-center gap-2">
          <CircleHelp aria-hidden="true" className="h-5 w-5 text-primary" />
          <h2 id="faq-heading" className={cn("text-xl", isAr ? "font-arabic" : "font-display")}>{copy.faq}</h2>
        </div>
        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-4">
          {items.map((item, index) => (
            <AccordionItem key={item.q} value={`faq-${index}`} data-testid={`faq-item-${index}`}>
              <AccordionTrigger className="text-start">{item.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
