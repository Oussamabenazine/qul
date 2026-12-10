import { useState } from "react";
import { Apple, CircleUserRound, Languages, Moon, Sun } from "lucide-react";
import { Badge } from "@workspace/qul-design-system/components/ui/badge";
import { Button } from "@workspace/qul-design-system/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/qul-design-system/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@workspace/qul-design-system/components/ui/dialog";
import { Label } from "@workspace/qul-design-system/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@workspace/qul-design-system/components/ui/radio-group";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

type ConnectionName = "Google" | "Apple" | "Quran ID";

const TEXT = {
  en: {
    eyebrow: "Your preferences",
    title: "Settings",
    intro: "Choose how QUL appears and keep learning as a guest. Your language and appearance choices are saved on this device.",
    language: "Language",
    english: "English",
    arabic: "العربية",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    guestTitle: "Guest mode",
    active: "Active",
    guestDescription: "You can explore lessons, practice, quizzes, and progress without creating an account.",
    connectionsTitle: "Future connections",
    connectionsIntro: "These options are previews only. No sign-in or account connection is available yet.",
    connectGoogle: "Continue with Google",
    connectApple: "Continue with Apple",
    connectQuranId: "Connect Quran ID",
    previewOnly: "Preview only",
    guestStill: "You remain in guest mode.",
    unavailable: (name: ConnectionName) => `${name} connection is not available yet.`,
    dialogTitle: "Not available yet",
    close: "Close",
  },
  ar: {
    eyebrow: "تفضيلاتك",
    title: "الإعدادات",
    intro: "اختر طريقة ظهور قُلْ، وتابع التعلّم كضيف. تُحفظ اختيارات اللغة والمظهر على هذا الجهاز.",
    language: "اللغة",
    english: "English",
    arabic: "العربية",
    appearance: "المظهر",
    light: "فاتح",
    dark: "داكن",
    guestTitle: "وضع الضيف",
    active: "نشط",
    guestDescription: "يمكنك استكشاف الدروس والتدريب والاختبارات والتقدّم من دون إنشاء حساب.",
    connectionsTitle: "خيارات اتصال مستقبلية",
    connectionsIntro: "هذه الخيارات للمعاينة فقط. تسجيل الدخول أو ربط الحساب غير متاح بعد.",
    connectGoogle: "المتابعة باستخدام Google",
    connectApple: "المتابعة باستخدام Apple",
    connectQuranId: "ربط Quran ID",
    previewOnly: "معاينة فقط",
    guestStill: "ستبقى في وضع الضيف.",
    unavailable: (name: ConnectionName) => `الاتصال بخدمة ${name} غير متاح بعد.`,
    dialogTitle: "غير متاح بعد",
    close: "إغلاق",
  },
} as const;

export default function SettingsPage() {
  const { lang, setLang } = useLang();
  const { theme, toggleTheme } = useTheme();
  const isAr = lang === "ar";
  const text = isAr ? TEXT.ar : TEXT.en;
  const [connection, setConnection] = useState<ConnectionName | null>(null);

  const setAppearance = (value: string) => {
    if ((value === "dark" || value === "light") && value !== theme) toggleTheme();
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">{text.eyebrow}</p>
        <h1 className="font-display text-3xl leading-tight md:text-4xl">{text.title}</h1>
        <p className="max-w-2xl text-muted-foreground leading-relaxed">{text.intro}</p>
      </header>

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
              <Label
                key={value}
                htmlFor={`settings-language-${value}`}
                data-testid={`option-language-${value}`}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:border-primary/50"
              >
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
          <RadioGroup
            value={theme}
            onValueChange={setAppearance}
            aria-label={text.appearance}
            className="grid gap-3 sm:grid-cols-2"
          >
            {(["light", "dark"] as const).map((value) => (
              <Label
                key={value}
                htmlFor={`settings-theme-${value}`}
                data-testid={`option-theme-${value}`}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-border p-4 hover:border-primary/50"
              >
                <RadioGroupItem id={`settings-theme-${value}`} value={value} />
                {value === "light"
                  ? <Sun aria-hidden="true" className="h-4 w-4 text-primary" />
                  : <Moon aria-hidden="true" className="h-4 w-4 text-primary" />}
                <span className="font-medium">{value === "light" ? text.light : text.dark}</span>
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
              {text.guestTitle}
            </CardTitle>
            <Badge variant="secondary" data-testid="status-guest-active">{text.active}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-muted-foreground">{text.guestDescription}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <CardTitle>{text.connectionsTitle}</CardTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">{text.connectionsIntro}</p>
            </div>
            <Badge variant="outline">{text.previewOnly}</Badge>
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setConnection("Google")}
            data-testid="button-preview-google"
            className="min-h-12"
          >
            {text.connectGoogle}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setConnection("Apple")}
            data-testid="button-preview-apple"
            className="min-h-12"
          >
            <Apple aria-hidden="true" className="h-4 w-4" />
            {text.connectApple}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => setConnection("Quran ID")}
            data-testid="button-preview-quran-id"
            className="min-h-12"
          >
            {text.connectQuranId}
          </Button>
        </CardContent>
      </Card>

      <Dialog open={connection !== null} onOpenChange={(open) => { if (!open) setConnection(null); }}>
        <DialogContent dir={isAr ? "rtl" : "ltr"} lang={lang}>
          <DialogHeader>
            <DialogTitle>{text.dialogTitle}</DialogTitle>
            <DialogDescription>
              {connection ? text.unavailable(connection) : ""}
            </DialogDescription>
          </DialogHeader>
          <p className="text-sm font-medium text-primary">{text.guestStill}</p>
          <div className="flex justify-end">
            <Button type="button" onClick={() => setConnection(null)} data-testid="button-close-connection-preview">
              {text.close}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
