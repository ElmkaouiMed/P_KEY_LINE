"use client";

import { useLocale, useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Quote, Shield, Heart, Handshake } from "lucide-react";
import { CornerFrame, DiamondOrnament } from "@/components/decorations";

export function AboutSection({
  name,
  title,
  text,
  image,
  years,
}: {
  name: string;
  title: string;
  text: string;
  image: string;
  years: string;
}) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("about");

  const values = [
    { icon: Shield, label: t("v1Title"), desc: t("v1Desc") },
    { icon: Heart, label: t("v2Title"), desc: t("v2Desc") },
    { icon: Handshake, label: t("v3Title"), desc: t("v3Desc") },
  ];

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-accent-light/30" />
      <CornerFrame className="absolute top-6 right-6 h-20 w-20 text-accent hidden md:block" />
      <CornerFrame className="absolute bottom-6 left-6 h-16 w-16 text-warm hidden md:block rotate-180" />

      <div className="container-page relative z-10" dir={isRtl ? "rtl" : "ltr"}>
        <div className="grid gap-14 lg:grid-cols-5 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="relative mx-auto w-fit">
              <div className="absolute -inset-3 bg-gradient-to-br from-accent/10 to-warm/10" />
              <div className="relative h-44 w-44 overflow-hidden ring-4 ring-white shadow-lg sm:h-52 sm:w-52">
                <img src={image} alt={name} className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-white px-4 py-2 shadow-md border border-border">
                <p className="text-xs font-medium text-warm whitespace-nowrap">{years}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="relative border border-border bg-white p-6 sm:p-8 shadow-sm">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-accent/10" />
              <span className="inline-flex items-center gap-2 border border-accent/15 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wider text-accent uppercase backdrop-blur-sm shadow-sm">
                <DiamondOrnament className="h-3 w-3" />
                {t("badgeTitle")}
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">{name}</h3>
              <p className="mt-0.5 text-sm text-ink-light">{title}</p>
              <div className="mt-3 h-px w-16 bg-gradient-to-r from-warm/50 to-transparent" />
              <p className="mt-4 text-base leading-relaxed text-ink-light">{text}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {values.map((v) => (
                  <div key={v.label} className="border border-border bg-sand/50 p-3.5 text-center">
                    <v.icon className="mx-auto h-5 w-5 text-accent" />
                    <p className="mt-1.5 text-sm font-medium text-ink">{v.label}</p>
                    <p className="text-xs text-ink-light mt-0.5">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
