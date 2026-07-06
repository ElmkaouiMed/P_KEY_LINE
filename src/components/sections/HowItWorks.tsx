"use client";

import { useTranslations, useLocale } from "next-intl";
import { MessageSquareText, Car, Key } from "lucide-react";

export function HowItWorks() {
  const t = useTranslations("howItWorks");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const steps = [
    { icon: MessageSquareText, title: t("step1Title"), desc: t("step1Desc") },
    { icon: Car, title: t("step2Title"), desc: t("step2Desc") },
    { icon: Key, title: t("step3Title"), desc: t("step3Desc") },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 border border-warm/15 bg-warm-light/60 px-4 py-1.5 text-xs font-medium tracking-wider text-warm uppercase">
            {t("label")}
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-ink-light">{t("subtitle")}</p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center bg-accent-light text-accent shadow-sm">
                <step.icon className="h-7 w-7" />
              </div>
              <div className="mt-2 hidden sm:block">
                <span className="inline-flex h-6 w-6 items-center justify-center bg-accent text-xs font-medium text-white">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-ink-light leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
