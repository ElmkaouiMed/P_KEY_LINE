"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

interface ReviewsProps {
  reviews: Review[];
  max?: number;
  showHeading?: boolean;
}

export function Reviews({ reviews, max, showHeading = true }: ReviewsProps) {
  const t = useTranslations("reviews");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const displayReviews = max ? reviews.slice(0, max) : reviews;

  const translatedName = (id: string) => {
    const key = `${id}name`;
    const val = t(key);
    return val !== key ? val : null;
  };
  const translatedText = (id: string) => {
    const key = `${id}text`;
    const val = t(key);
    return val !== key ? val : null;
  };

  return (
    <section className="py-24 lg:py-32">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        {showHeading && (
          <div className="text-center max-w-xl mx-auto">
            <span className="inline-flex items-center gap-2 border border-warm/15 bg-warm-light/60 px-4 py-1.5 text-xs font-medium tracking-wider text-warm uppercase">
              {t("title")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t("heading")}
            </h2>
            <p className="mt-3 text-ink-light">{t("subtitle")}</p>
          </div>
        )}

        <div className={cn("grid gap-6", showHeading ? "mt-12" : "", "sm:grid-cols-2 lg:grid-cols-3")}>
          {displayReviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <div className="group relative flex h-full flex-col border border-border bg-white p-6 transition-all hover:shadow-lg hover:border-accent/20">
                <Quote className="h-6 w-6 text-accent/15 mb-3" />
                <p className="flex-1 text-base leading-relaxed text-ink-light">
                  &ldquo;{translatedText(r.id) ?? r.text}&rdquo;
                </p>
                <div className="mt-5 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-ink">{translatedName(r.id) ?? r.name}</p>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="h-3 w-3 fill-warm text-warm" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


