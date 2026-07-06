"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeaturedReviewProps {
  name: string;
  text: string;
}

export function FeaturedReview({ name, text }: FeaturedReviewProps) {
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section className="py-16 lg:py-20">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden bg-gradient-to-br from-accent to-accent-dark px-8 py-12 sm:px-14 sm:py-14"
        >
          <Quote className="absolute top-4 right-6 h-16 w-16 text-white/10" />
          <div className="relative z-10 max-w-2xl">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, s) => (
                <Star key={s} className="h-5 w-5 fill-warm text-warm" />
              ))}
            </div>
            <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
              &ldquo;{text}&rdquo;
            </p>
            <p className="mt-5 text-sm font-medium text-white/70">— {name}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
