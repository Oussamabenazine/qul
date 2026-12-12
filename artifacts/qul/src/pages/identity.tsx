import { ArrowRight, CircleUserRound, ExternalLink, ShieldCheck } from "lucide-react";
import { useLocation } from "wouter";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import { useOnboarding } from "@/hooks/use-onboarding";
import { useLang } from "@/lib/i18n";
import { PageTitle } from "@/components/shell";

const COPY = {
  en: {
    eyebrow: "Your account choice",
    title: "Continue in the way that suits you",
    intro: "You can use the learning experience as a guest. Quran ID connection is planned, but not connected in this preview.",
    guest: "Continue as a guest",
    guestDetail: "Start learning now. Your current guest progress stays on this device and in the app’s anonymous progress service.",
    quranId: "Quran ID",
    planned: "Planned",
    quranDetail: "A future connection can bring Quran Foundation account features. No sign-in or data sharing happens here.",
    note: "You can review account and data choices later in Settings.",
  },
  ar: {
    eyebrow: "اختيار الحساب",
    title: "تابع بالطريقة المناسبة لك",
    intro: "يمكنك استخدام التعلّم كضيف. ربط Quran ID مخطّط له، لكنه غير متصل في هذه المعاينة.",
    guest: "المتابعة كضيف",
    guestDetail: "ابدأ التعلّم الآن. يبقى تقدّمك كضيف على هذا الجهاز وفي خدمة التقدّم المجهولة للتطبيق.",
    quranId: "Quran ID",
    planned: "مخطط له",
    quranDetail: "قد يتيح الربط مستقبلًا ميزات حساب Quran Foundation. لا يحدث هنا تسجيل دخول أو مشاركة بيانات.",
    note: "يمكنك مراجعة خيارات الحساب والبيانات لاحقًا من الإعدادات.",
  },
} as const;

export default function IdentityPage() {
  const { lang } = useLang();
  const isAr = lang === "ar";
  const copy = isAr ? COPY.ar : COPY.en;
  const { updatePreferences } = useOnboarding();
  const [, setLocation] = useLocation();

  const continueAsGuest = () => {
    updatePreferences({ completed: true, accountChoice: "guest", tourPending: true });
    setLocation("/");
  };

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="mx-auto max-w-3xl space-y-6">
      <PageTitle eyebrow={copy.eyebrow} title={copy.title}>{copy.intro}</PageTitle>

      <section className="grid gap-4 md:grid-cols-2" aria-label={isAr ? "خيارات الحساب" : "Account options"}>
        <Card className="flex flex-col overflow-hidden border-primary/30">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary text-primary">
                <CircleUserRound aria-hidden="true" />
              </div>
              <Badge variant="secondary">{isAr ? "متاح الآن" : "Available now"}</Badge>
            </div>
            <CardTitle className="font-display text-xl">{copy.guest}</CardTitle>
          </CardHeader>
          <CardContent className="mt-auto space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{copy.guestDetail}</p>
            <Button type="button" onClick={continueAsGuest} data-testid="button-continue-guest" className="min-h-12 gap-2">
              {copy.guest}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-muted text-muted-foreground">
                <ShieldCheck aria-hidden="true" />
              </div>
              <Badge variant="outline">{copy.planned}</Badge>
            </div>
            <CardTitle dir="ltr" lang="en" className="font-display text-xl">{copy.quranId}</CardTitle>
          </CardHeader>
          <CardContent className="mt-auto space-y-4">
            <p className="text-sm leading-relaxed text-muted-foreground">{copy.quranDetail}</p>
            <Button type="button" variant="outline" disabled data-testid="button-quran-id-planned" className="min-h-12 gap-2">
              {copy.quranId}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </Button>
            <p className="text-xs text-muted-foreground">{copy.note}</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
