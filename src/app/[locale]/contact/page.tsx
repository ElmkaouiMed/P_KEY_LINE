import { getTranslations } from "next-intl/server";
import { fetchSettings } from "@/lib/sheets";
import { Contact } from "@/components/sections/Contact";
import { FaqSection } from "@/components/sections/FaqSection";
import { StatsSection } from "@/components/sections/StatsSection";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages" });
  const settings = await fetchSettings();

  return (
    <div className="pt-18">
      <section className="container-page pt-16 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("contactTitle")}
        </h1>
        <p className="mt-3 text-ink-light max-w-lg text-lg">
          {t("contactDesc")}
        </p>
      </section>
      <Contact settings={settings} showHeading={false} />
      <StatsSection />
      <FaqSection />
    </div>
  );
}
