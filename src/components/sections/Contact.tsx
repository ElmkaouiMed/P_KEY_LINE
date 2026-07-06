"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Mail, MessageSquareText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import type { Settings } from "@/types";

interface ContactProps {
  settings: Settings;
  showHeading?: boolean;
}

export function Contact({ settings, showHeading = true }: ContactProps) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const whatsappUrl = createWhatsAppUrl(settings.whatsapp, t("whatsappMessage"));

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" dir={isRtl ? "rtl" : "ltr"}>
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            {showHeading && (
              <>
                <span className="inline-flex items-center gap-2 border border-accent/15 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wider text-accent uppercase backdrop-blur-sm shadow-sm">
                  {t("title")}
                </span>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {t("heading")}
                </h2>
                <p className="mt-3 text-ink-light">{t("subtitle")}</p>
              </>
            )}

            <div className={cn("space-y-3", showHeading ? "mt-8" : "")}>
              <ContactItem icon={MapPin} label={t("address")} content={settings.address} />
              <ContactItem icon={Clock} label={t("hours")} content={settings.hours} />
              <ContactItem icon={Phone} label={t("phone")} href={`tel:${settings.phone}`} content={settings.phone} />
              <ContactItem icon={Mail} label={t("email")} href={`mailto:${settings.email}`} content={settings.email} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group flex items-center justify-between gap-3 bg-accent px-6 py-5",
                "text-white font-medium transition-all hover:bg-accent-dark",
                "shadow-lg shadow-accent/20 hover:shadow-xl hover:shadow-accent/25"
              )}
            >
              <span className="flex items-center gap-3">
                <MessageSquareText className="h-5 w-5 shrink-0" />
                <span>{t("whatsapp")}</span>
              </span>
              <ArrowRight className={cn("h-5 w-5 transition-transform group-hover:translate-x-1", isRtl && "rotate-180")} />
            </a>

            <div className="flex-1 overflow-hidden border border-border shadow-sm">
              <iframe
                src={settings.mapSrc}
                className="h-full w-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t("address")}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ icon: Icon, label, content, href }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  content: string;
  href?: string;
}) {
  const classes = "flex items-center gap-3 border border-border bg-white px-4 py-3.5 transition-all hover:shadow-sm hover:border-accent/20";
  const children = (
    <>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-accent-light text-accent">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-ink-lighter uppercase tracking-wider">{label}</p>
        <p className="mt-0.5 text-sm text-ink truncate">{content}</p>
      </div>
    </>
  );

  if (href) return <a href={href} className={classes}>{children}</a>;
  return <div className={classes}>{children}</div>;
}
