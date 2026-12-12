import { Card, CardContent } from "@workspace/qul-design-system/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function NotFound() {
  const { lang } = useLang();
  const isAr = lang === "ar";

  return (
    <div dir={isAr ? "rtl" : "ltr"} lang={lang} className="flex w-full items-center justify-center">
      <Card className="mx-4 w-full max-w-md">
        <CardContent className="pt-6">
          <div className="mb-4 flex items-center gap-3">
            <AlertCircle aria-hidden="true" className="h-8 w-8 shrink-0 text-primary" />
            <h1 className="font-display text-2xl font-bold text-foreground">
              {isAr ? "الصفحة غير موجودة" : "Page not found"}
            </h1>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {isAr ? "تعذّر العثور على هذه الصفحة. استخدم التنقّل للعودة إلى أحد أقسام قُلْ." : "We couldn’t find that page. Use the navigation to return to a QUL section."}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
