"use client";

import { useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useSelectedLayoutSegment } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "@/routing";
import { DiamondOrnament } from "@/components/decorations";

const locales = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "ar", label: "العربية", flag: "🇦🇪" },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const segment = useSelectedLayoutSegment();
  const isRtl = locale === "ar";
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [segment]);

  const links = [
    { href: "/", label: t("home") },
    { href: "/cars", label: t("cars") },
    { href: "/about", label: t("about") },
    { href: "/reviews", label: t("reviews") },
    { href: "/contact", label: t("contact") },
  ];

  const isActive = (href: string) => {
    if (href === "/") return segment === null;
    return segment === href.slice(1);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-sand-light/85 backdrop-blur-lg shadow-sm"
          : "bg-transparent"
      )}
    >
      {!scrolled && (
        <div className={cn("absolute top-0 w-1/2 h-full bg-sand/50 hidden lg:block", isRtl ? "left-0" : "right-0")} />
      )}
      <div className="container-page relative z-10">
        <div className="flex h-16 items-center justify-between sm:h-18" dir={isRtl ? "rtl" : "ltr"}>
          <Link href="/" className="flex items-center">
            <img src="/images/LOGO.png" alt="Keyline Rentals" className="h-11 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-accent bg-accent-light/60"
                    : "text-ink-light hover:text-ink hover:bg-ink/5"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 border border-border px-3 py-1.5 text-xs text-ink-light transition-all hover:border-ink-lighter"
              >
                <span className="text-sm">{locales.find((l) => l.code === locale)?.flag}</span>
                <span className="text-xs">{locales.find((l) => l.code === locale)?.code.toUpperCase()}</span>
                <ChevronDown className={cn("h-3 w-3 transition-transform", langOpen && "rotate-180")} />
              </button>
              {langOpen && (
                <div
                  className={cn(
                    "absolute top-full mt-1 w-36 overflow-hidden border border-border bg-white shadow-lg z-10",
                    isRtl ? "left-0" : "right-0"
                  )}
                >
                  {locales
                    .filter((l) => l.code !== locale)
                    .map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          const segments = window.location.pathname.split("/");
                          segments[1] = l.code;
                          window.location.href = segments.join("/");
                        }}
                        className="flex w-full items-center gap-2 px-3 py-2.5 text-sm text-ink-light transition-all hover:bg-sand"
                      >
                        <span className="text-base">{l.flag}</span>
                        <span>{l.label}</span>
                      </button>
                    ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex md:hidden items-center justify-center h-9 w-9 text-ink-light hover:bg-ink/5 transition-colors"
              aria-label={t("menuLabel")}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-sand-light">
          <div className="container-page py-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block px-4 py-3 text-sm font-medium transition-colors",
                  isActive(link.href)
                    ? "text-accent bg-accent-light/60"
                    : "text-ink-light hover:text-ink hover:bg-ink/5"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border pt-3 mt-3">
              <p className="px-4 pb-2 text-xs text-ink-lighter uppercase tracking-wider">{t("languageLabel")}</p>
              <div className="flex gap-2 px-4">
                {locales.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      const segments = window.location.pathname.split("/");
                      segments[1] = l.code;
                      window.location.href = segments.join("/");
                    }}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 text-sm transition-colors",
                      l.code === locale ? "bg-accent-light text-accent font-medium" : "text-ink-light hover:bg-ink/5"
                    )}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
