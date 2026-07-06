"use client";

import { useTranslations, useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DiamondOrnament } from "@/components/decorations";
import { Link } from "@/routing";

const locales = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇦🇪" },
];

export function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const [open, setOpen] = useState(false);

  const switchLocale = (code: string) => {
    const segments = window.location.pathname.split("/");
    segments[1] = code;
    window.location.href = segments.join("/");
  };

  return (
    <footer className="border-t border-border py-16">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <Link href="/" className="inline-flex items-center gap-2">
              <img src="/images/LOGO.png" alt="Keyline Rentals" className="h-11 w-auto" />
            </Link>
            <p className="mt-2 text-sm text-ink-lighter max-w-xs">{t("tagline")}</p>
          </div>

          <nav className="flex items-center gap-5 text-sm text-ink-light">
            <Link href="/cars" className="transition-colors hover:text-ink">{t("navCars")}</Link>
            <Link href="/about" className="transition-colors hover:text-ink">{t("navAbout")}</Link>
            <Link href="/reviews" className="transition-colors hover:text-ink">{t("navReviews")}</Link>
            <Link href="/contact" className="transition-colors hover:text-ink">{t("navContact")}</Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-ink-lighter">
            &copy; {new Date().getFullYear()} Keyline Rentals. {t("rights")}
          </p>

          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 border border-border bg-white px-4 py-2.5 text-sm text-ink-light transition-all hover:border-ink-lighter hover:shadow-sm"
            >
              <span className="text-base">{locales.find((l) => l.code === locale)?.flag}</span>
              <span className="hidden sm:inline">{locales.find((l) => l.code === locale)?.label}</span>
              <span className="sm:hidden">{locales.find((l) => l.code === locale)?.code.toUpperCase()}</span>
              <ChevronDown className={cn("h-3.5 w-3.5 text-ink-lighter transition-transform", open && "rotate-180")} />
            </button>
            {open && (
              <div
                className={cn(
                  "absolute bottom-full mb-2 w-40 overflow-hidden border border-border bg-white shadow-lg z-10",
                  isRtl ? "left-0" : "right-0"
                )}
              >
                {locales.filter((l) => l.code !== locale).map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { switchLocale(l.code); setOpen(false); }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-ink-light transition-all hover:bg-sand"
                  >
                    <span className="text-base">{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
