import { getTranslations } from "next-intl/server";
import { fetchContent, fetchCars, fetchReviews, fetchSettings } from "@/lib/sheets";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { StatsSection } from "@/components/sections/StatsSection";
import { FleetList } from "@/components/sections/FleetList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { AboutSection } from "@/components/sections/AboutSection";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppButton } from "@/components/sections/WhatsAppButton";
import { Link } from "@/routing";
import { ArrowRight } from "lucide-react";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "fleet" });
  const tReviews = await getTranslations({ locale, namespace: "reviews" });
  const [content, cars, reviews, settings] = await Promise.all([
    fetchContent(),
    fetchCars(),
    fetchReviews(),
    fetchSettings(),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Keyline Rentals",
    description: "Simple car rental in Dubai",
    url: "https://keyline-rentals.com",
    image: content.aboutImage,
    telephone: settings.phone,
    email: settings.email,
    address: { "@type": "PostalAddress", streetAddress: settings.address, addressLocality: "Dubai", addressCountry: "AE" },
    openingHours: settings.hours,
    founder: { "@type": "Person", name: content.aboutName },
    priceRange: "$$",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <HowItWorks />
      <StatsSection />
      <FleetList cars={cars} whatsapp={settings.whatsapp} max={4} />
      <div className="text-center -mt-8 pb-8">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
        >
          {t("viewAll")} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <CtaBanner number={settings.whatsapp} />
      <WhyChooseUs />
      <AboutSection
        name={content.aboutName}
        title={content.aboutTitle}
        text={content.aboutText}
        image={content.aboutImage}
        years={content.aboutYears}
      />
      <Reviews reviews={reviews} max={3} />
      <div className="text-center -mt-8 pb-8">
        <Link
          href="/reviews"
          className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:text-accent-dark transition-colors"
        >
          {tReviews("readAll")} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <Contact settings={settings} />
      <WhatsAppButton number={settings.whatsapp} />
    </>
  );
}
