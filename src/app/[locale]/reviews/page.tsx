import { getTranslations } from "next-intl/server";
import { fetchReviews, fetchSettings } from "@/lib/sheets";
import { Reviews } from "@/components/sections/Reviews";
import { FeaturedReview } from "@/components/sections/FeaturedReview";
import { StatsSection } from "@/components/sections/StatsSection";
import { CtaBanner } from "@/components/sections/CtaBanner";

export default async function ReviewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pages" });
  const tr = await getTranslations({ locale, namespace: "reviews" });
  const [reviews, settings] = await Promise.all([fetchReviews(), fetchSettings()]);

  const firstName = reviews[0] ? (() => {
    const key = `${reviews[0].id}name`;
    const val = tr(key);
    return val !== key ? val : reviews[0].name;
  })() : "";
  const firstText = reviews[0] ? (() => {
    const key = `${reviews[0].id}text`;
    const val = tr(key);
    return val !== key ? val : reviews[0].text;
  })() : "";

  return (
    <div className="pt-18">
      <section className="container-page pt-16 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {t("reviewsTitle")}
        </h1>
        <p className="mt-3 text-ink-light max-w-lg text-lg">
          {t("reviewsDesc")}
        </p>
      </section>
      <StatsSection />
      <FeaturedReview name={firstName} text={firstText} />
      <Reviews reviews={reviews} showHeading={false} />
      <CtaBanner number={settings.whatsapp} />
    </div>
  );
}
