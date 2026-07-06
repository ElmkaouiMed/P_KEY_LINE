"use client";

import { useRef, useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Car, Users, Star, Award } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatsSection() {
  const t = useTranslations("stats");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { icon: Car, value: 50, suffix: "+", label: t("cars") },
    { icon: Users, value: 500, suffix: "+", label: t("customers") },
    { icon: Star, value: 4.9, suffix: "", label: t("rating") },
    { icon: Award, value: 12, suffix: "+", label: t("years") },
  ];

  return (
    <section ref={ref} className="py-20 lg:py-24">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat, i) => {
            const count = visible ? stat.value : 0;
            return (
              <div key={stat.label} className="text-center border border-border bg-white p-6 shadow-sm">
                <stat.icon className="mx-auto h-6 w-6 text-accent" />
                <p className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
                  {stat.icon === Star ? (
                    <AnimatedStar value={count} visible={visible} />
                  ) : (
                    <AnimatedNumber value={count} visible={visible} />
                  )}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm text-ink-light">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AnimatedNumber({ value, visible }: { value: number; visible: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const step = Math.max(1, Math.floor(value / 40));
    const timer = setInterval(() => {
      current += step;
      if (current >= value) { current = value; clearInterval(timer); }
      setDisplay(current);
    }, 40);
    return () => clearInterval(timer);
  }, [visible, value]);
  return <>{display}</>;
}

function AnimatedStar({ value, visible }: { value: number; visible: boolean }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let current = 0;
    const timer = setInterval(() => {
      current += 0.1;
      if (current >= value) { current = value; clearInterval(timer); }
      setDisplay(Math.round(current * 10) / 10);
    }, 50);
    return () => clearInterval(timer);
  }, [visible, value]);
  return <>{display.toFixed(1)}</>;
}
