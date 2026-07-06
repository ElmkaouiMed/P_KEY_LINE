"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const t = useTranslations("faq");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [open, setOpen] = useState<number | null>(null);

  const faqs = [
    { q: t("q1"), a: t("a1") },
    { q: t("q2"), a: t("a2") },
    { q: t("q3"), a: t("a3") },
    { q: t("q4"), a: t("a4") },
    { q: t("q5"), a: t("a5") },
  ];

  return (
    <section className="py-24 lg:py-32">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        <div className="text-center max-w-xl mx-auto">
          <span className="inline-flex items-center gap-2 border border-accent/15 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wider text-accent uppercase backdrop-blur-sm shadow-sm">
            {t("label")}
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-3 text-ink-light">{t("subtitle")}</p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-border bg-white overflow-hidden transition-all hover:shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-sand/50"
              >
                <span className="text-sm font-medium text-ink sm:text-base">{faq.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-ink-lighter transition-transform duration-200",
                    open === i && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-200",
                  open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-4 text-sm text-ink-light leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
