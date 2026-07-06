"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/routing";
import { GeometricPattern } from "@/components/decorations";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section className="relative min-h-dvh flex overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.04] via-sand-light to-sand max-lg:opacity-0 lg:bg-none" />
      <GeometricPattern className="absolute top-16 left-10 h-72 w-72 text-accent/30 hidden lg:block" />

      <div className="grid w-full lg:grid-cols-2" dir={isRtl ? "rtl" : "ltr"}>
        <div className="flex items-center pt-18 pb-20 px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-xl w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 border border-accent/15 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wider text-accent uppercase backdrop-blur-sm shadow-sm">
                <span className="h-1.5 w-1.5 bg-accent" />
                Keyline Rentals
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-display text-5xl leading-[1.06] font-semibold tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              {t("title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 max-w-lg text-lg text-ink-light leading-relaxed sm:text-xl"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="/cars"
                className={cn(
                  "inline-flex items-center gap-2 bg-accent px-7 py-4",
                  "text-sm font-medium text-white shadow-lg shadow-accent/20 transition-all",
                  "hover:bg-accent-dark hover:shadow-xl hover:shadow-accent/25 active:scale-[0.97]"
                )}
              >
                {t("cta")}
                <ArrowRight className={cn("h-4 w-4", isRtl && "rotate-180")} />
              </Link>
              <Link
                href="/about"
                className={cn(
                  "inline-flex items-center gap-2 border border-border bg-white/70 px-7 py-4",
                  "text-sm font-medium text-ink transition-all backdrop-blur-sm",
                  "hover:bg-white hover:border-ink-lighter active:scale-[0.97]"
                )}
              >
                {t("learnMore")}
              </Link>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block min-h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt={t("altImage")}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
