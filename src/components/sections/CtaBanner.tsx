"use client";

import { useTranslations, useLocale } from "next-intl";
import { MessageSquareText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { GeometricPattern } from "@/components/decorations";

interface CtaBannerProps {
  number: string;
}

export function CtaBanner({ number }: CtaBannerProps) {
  const t = useTranslations("cta");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const url = createWhatsAppUrl(number, t("message"));

  return (
    <section className="py-20 lg:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden bg-accent px-8 py-14 sm:px-14 sm:py-16" dir={isRtl ? "rtl" : "ltr"}>
          <GeometricPattern className="absolute top-0 right-0 h-64 w-64 text-white/5" />
          <GeometricPattern className="absolute bottom-0 left-0 h-48 w-48 text-white/5 rotate-45" />

          <div className="relative z-10 text-center max-w-lg mx-auto">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-white/80 text-lg">
              {t("subtitle")}
            </p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "mt-6 inline-flex items-center gap-2 bg-white px-7 py-4",
                "text-sm font-medium text-accent transition-all shadow-lg",
                "hover:bg-sand-light hover:shadow-xl active:scale-[0.97]"
              )}
            >
              <MessageSquareText className="h-4 w-4" />
              {t("button")}
              <ArrowRight className={cn("h-4 w-4", isRtl && "rotate-180")} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
