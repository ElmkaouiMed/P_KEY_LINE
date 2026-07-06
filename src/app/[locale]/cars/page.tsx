import { getTranslations } from "next-intl/server";
import { fetchCars, fetchSettings } from "@/lib/sheets";
import { FleetList } from "@/components/sections/FleetList";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default async function CarsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages" });
  const [cars, settings] = await Promise.all([fetchCars(), fetchSettings()]);

  return (
    <div className="pt-18">
      <section className="container-page pt-16 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("carsTitle")}
        </h1>
        <p className="mt-3 text-ink-light max-w-lg text-lg">
          {t("carsDesc")}
        </p>
      </section>
      <FleetList cars={cars} whatsapp={settings.whatsapp} showHeading={false} />
      <WhyChooseUs />
      <FaqSection />
      <CtaBanner number={settings.whatsapp} />
    </div>
  );
}
