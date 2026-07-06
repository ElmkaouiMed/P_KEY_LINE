import { getTranslations } from "next-intl/server";
import { fetchContent, fetchSettings } from "@/lib/sheets";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages" });
  const [content, settings] = await Promise.all([fetchContent(), fetchSettings()]);

  return (
    <div className="pt-18">
      <section className="container-page pt-16 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("aboutTitle")}
        </h1>
        <p className="mt-3 text-ink-light max-w-lg text-lg">
          {t("aboutDesc")}
        </p>
      </section>
      <AboutSection
        name={content.aboutName}
        title={content.aboutTitle}
        text={content.aboutText}
        image={content.aboutImage}
        years={content.aboutYears}
      />
      <StatsSection />
      <WhyChooseUs />
      <CtaBanner number={settings.whatsapp} />
    </div>
  );
}
