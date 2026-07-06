"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { MessageSquareText, Fuel, Users, Gauge } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import type { Car } from "@/types";

interface FleetListProps {
  cars: Car[];
  whatsapp: string;
  max?: number;
  showHeading?: boolean;
}

const carFeatures: Record<string, { seats: string; fuel: string; transmission: string }> = {
  "Toyota Yaris": { seats: "5", fuel: "Petrol", transmission: "Auto" },
  "Honda Civic": { seats: "5", fuel: "Petrol", transmission: "Auto" },
  "Nissan Altima": { seats: "5", fuel: "Petrol", transmission: "Auto" },
  "Toyota Fortuner": { seats: "7", fuel: "Diesel", transmission: "Auto" },
  "Mercedes C-Class": { seats: "5", fuel: "Petrol", transmission: "Auto" },
};

export function FleetList({ cars, whatsapp, max, showHeading = true }: FleetListProps) {
  const t = useTranslations("fleet");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const displayCars = max ? cars.slice(0, max) : cars;
  const fuelLabel = (fuel: string) => fuel === "Petrol" ? t("fuelPetrol") : t("fuelDiesel");

  return (
    <section className="py-24 lg:py-32">
      <div className="container-page" dir={isRtl ? "rtl" : "ltr"}>
        {showHeading && (
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 border border-accent/15 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wider text-accent uppercase backdrop-blur-sm shadow-sm">
              {t("label")}
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-3 text-ink-light max-w-lg">{t("subtitle")}</p>
          </div>
        )}

        <div className={cn("grid gap-6", showHeading ? "mt-12" : "", "sm:grid-cols-2")}>
          {displayCars.map((car, i) => {
            const price = formatPrice(car.pricePerDay, locale);
            const msg = t("message", { car: car.name, price });
            const url = createWhatsAppUrl(whatsapp, msg);
            const features = carFeatures[car.name] || { seats: "-", fuel: "-", transmission: "Auto" };

            return (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <div className="group relative overflow-hidden border border-border bg-white transition-all hover:shadow-lg hover:border-accent/20 h-full flex flex-col">
                  <div className="relative h-48 overflow-hidden sm:h-56">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-10" />
                    <img
                      src={car.image}
                      alt={car.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading={i < 3 ? "eager" : "lazy"}
                    />
                    <div className="absolute top-3 right-3 z-20 bg-white/90 px-3 py-1.5 text-sm font-semibold text-accent backdrop-blur-sm shadow-sm">
                      {price}
                      <span className="text-xs font-normal text-ink-lighter ml-0.5">{t("perDay")}</span>
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-tight">{car.name}</h3>
                      <p className="mt-1.5 text-sm text-ink-light leading-relaxed line-clamp-2">{car.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 bg-sand px-2.5 py-1 text-xs text-ink-light">
                          <Users className="h-3 w-3" /> {features.seats}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-sand px-2.5 py-1 text-xs text-ink-light">
                           <Fuel className="h-3 w-3" /> {fuelLabel(features.fuel)}
                        </span>
                        <span className="inline-flex items-center gap-1 bg-sand px-2.5 py-1 text-xs text-ink-light">
                           <Gauge className="h-3 w-3" /> {t("transmissionAuto")}
                        </span>
                      </div>
                    </div>
                    <div className="mt-5 pt-4 border-t border-border">
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "flex items-center justify-center gap-2 bg-accent px-5 py-3 w-full",
                          "text-sm font-medium text-white transition-all shadow-md shadow-accent/15",
                          "hover:bg-accent-dark hover:shadow-lg hover:shadow-accent/20 active:scale-[0.97]"
                        )}
                      >
                        <MessageSquareText className="h-4 w-4" />
                        {t("whatsapp")}
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
