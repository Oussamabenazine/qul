import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowRight, CircleUserRound, Languages, Moon, Sun, Target } from "lucide-react";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import { useOnboarding } from "@/hooks/use-onboarding";
import { formatLocalizedNumber, useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { PageTitle } from "@/components/shell";
import { consumeSettingsReturnPath } from "@/lib/settings-navigation";

const TEXT = {
  en: {
    eyebrow: "Your preferences",
    title: "Settings",
    intro: "Control language, appearance, and the pace of your learning path.",
    language: "Language",
    english: "English",
    arabic: "العربية",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    dailyGoal: "Daily topic-check goal",
    goalDetail: "This is a gentle target, not a streak or a mastery measure.",
    topics: (count: number) => `${count} topic ${count === 1 ? "check" : "checks"} a day`,
    guest: "Guest mode",
    active: "Active",
    guestDetail: "You can use lessons, Guided Practice, quizzes, and progress without an account.",
    quranId: "Quran ID",
    planned: "Planned, not connected",
    quranIdDetail: "The Quran Foundation account connection will be considered after the learning journey and content are reviewed. No sign-in or account data is connected now.",
    help: "Help and tour",
    helpDetail: "Open the FAQ or replay the guided introduction.",
    openHelp: "Open help",
  },
  ar: {
    eyebrow: "تفضيلاتك",
    title: "الإعدادات",
    intro: "تحكّم في اللغة والمظهر ووتيرة مسار تعلّمك.",
    language: "اللغة",
    english: "English",
    arabic: "العربية",
    appearance: "المظهر",
    light: "فاتح",
    dark: "داكن",
    dailyGoal: "هدف اختبارات الموضوع اليومية",
    goalDetail: "هدف مرن، وليس سلسلة أيام أو مقياسًا للإتقان.",
    topics: (count: number) => `${formatLocalizedNumber(count, "ar")} ${count === 1 ? "اختبار موضوع" : "اختبارات موضوع"} يوميًا`,
    guest: "وضع الضيف",
    active: "نشط",
    guestDetail: "يمكنك استخدام الدروس والتدريب الموجّه والاختبارات والتقدّم دون حساب.",
    quranId: "Quran ID",
    planned: "مخطط له، غير متصل",
    quranIdDetail: "سننظر في ربط حساب Quran Foundation بعد مراجعة مسار التعلّم والمحتوى. لا يوجد تسجيل دخول أو اتصال ببيانات الحساب الآن.",
    help: "المساعدة والجولة",
    helpDetail: "افتح الأسئلة الشائعة أو أعد الجولة الإرشادية.",
    openHelp: "افتح المساعدة",
  },
} as const;

export default function SettingsPage() {
  const [, setLocation] = useLocation();
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const { preferences, updatePreferences } = useOnboarding();
  const isAr = lang === "ar";
  const text = isAr ? TEXT.ar : TEXT.en;
  const goBack = () => setLocation(consumeSettingsReturnPath());

  const setAppearance = (value: string) => {
    if ((value === "dark" || value === "light") && value !== theme) toggleTheme();
  };

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="space-y-6" data-testid="settings-page">
      <Button
        type="button"
        variant="ghost"
        onClick={goBack}
        aria-label={isAr ? "العودة إلى الصفحة السابقة" : "Back to previous page"}
        data-testid="button-settings-back"
        className="min-h-11"
      >
        {isAr
          ? <ArrowRight aria-hidden="true" className="me-2 h-4 w-4" />
          : <ArrowLeft aria-hidden="true" className="me-2 h-4 w-4" />}
        {isAr ? "رجوع" : "Back"}
      </Button>
      <PageTitle eyebrow={text.eyebrow} title={text.title}>{text.intro}</PageTitle>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages aria-hidden="true" className="h-5 w-5 text-primary" />
            {text.language}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={lang}
            onValueChange={(value) => setLang(value === "ar" ? "ar" : "en")}
            aria-label={text.language}
            className="grid gap-3 sm:grid-cols-2"
          >
            {(["en", "ar"] as const).map((value) => (
              <Label key={value} htmlFor={`settings-language-${value}`} data-testid={`option-language-${value}`} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:border-primary/50">
                <RadioGroupItem id={`settings-language-${value}`} value={value} />
                <span className="font-medium">{value === "en" ? text.english : text.arabic}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{text.appearance}</CardTitle>
        </CardHeader>
        <CardContent>
          <RadioGroup value={theme} onValueChange={setAppearance} aria-label={text.appearance} className="grid gap-3 sm:grid-cols-2">
            {(["light", "dark"] as const).map((value) => (
              <Label key={value} htmlFor={`settings-theme-${value}`} data-testid={`option-theme-${value}`} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:border-primary/50">
                <RadioGroupItem id={`settings-theme-${value}`} value={value} />
                {value === "light" ? <Sun aria-hidden="true" className="h-4 w-4 text-primary" /> : <Moon aria-hidden="true" className="h-4 w-4 text-primary" />}
                <span className="font-medium">{value === "light" ? text.light : text.dark}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target aria-hidden="true" className="h-5 w-5 text-primary" />
            {text.dailyGoal}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{text.goalDetail}</p>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={String(preferences.dailyGoalTopics)}
            onValueChange={(value) => updatePreferences({ dailyGoalTopics: Number(value) as 1 | 2 | 3 })}
            aria-label={text.dailyGoal}
            className="grid gap-3 sm:grid-cols-3"
          >
            {([1, 2, 3] as const).map((count) => (
              <Label key={count} htmlFor={`settings-goal-${count}`} data-testid={`option-settings-goal-${count}`} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:border-primary/50">
                <RadioGroupItem id={`settings-goal-${count}`} value={String(count)} />
                <span className="font-medium">{text.topics(count)}</span>
              </Label>
            ))}
          </RadioGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2">
              <CircleUserRound aria-hidden="true" className="h-5 w-5 text-primary" />
              {text.guest}
            </CardTitle>
            <Badge variant="secondary" data-testid="status-guest-active">{text.active}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed text-muted-foreground">{text.guestDetail}</p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge dir="ltr" lang="en" variant="outline">{text.quranId}</Badge>
            <span className="text-sm font-medium text-muted-foreground">{text.planned}</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{text.quranIdDetail}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{text.help}</CardTitle>
          <p className="text-sm text-muted-foreground">{text.helpDetail}</p>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline" data-testid="link-settings-help">
            <Link href="/help">{text.openHelp}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
