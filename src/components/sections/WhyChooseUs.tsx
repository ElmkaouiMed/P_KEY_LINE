"use client";

import { useTranslations, useLocale } from "next-intl";
import { Shield, Clock, Star, BadgeCheck, MessageSquareText, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export function WhyChooseUs() {
  const t = useTranslations("whyChooseUs");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const reasons = [
    { icon: Shield, title: t("r1Title"), desc: t("r1Desc") },
    { icon: Clock, title: t("r2Title"), desc: t("r2Desc") },
    { icon: Star, title: t("r3Title"), desc: t("r3Desc") },
    { icon: BadgeCheck, title: t("r4Title"), desc: t("r4Desc") },
    { icon: MessageSquareText, title: t("r5Title"), desc: t("r5Desc") },
    { icon: Award, title: t("r6Title"), desc: t("r6Desc") },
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r.title} className="border border-border bg-white p-6 transition-all hover:shadow-md hover:border-accent/15">
              <div className="flex h-11 w-11 items-center justify-center bg-accent-light text-accent">
                <r.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{r.title}</h3>
              <p className="mt-2 text-sm text-ink-light leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
