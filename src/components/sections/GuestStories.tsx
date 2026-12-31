import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { Decor } from "@/components/ui/Decor";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews as realReviews } from "@/content/home";
import type { Locale } from "@/i18n/routing";
import { StoryCarousel } from "./StoryCarousel";

/**
 * Test versions: `npm run dev`, and the site on Vercel while its main address still ends in vercel.app.
 * The first build after a real domain is connected counts as the live site.
 */
const isTestVersion =
  process.env.NODE_ENV === "development" || !!process.env.VERCEL_PROJECT_PRODUCTION_URL?.endsWith(".vercel.app");

/** Real reviews, or labelled samples in test versions while there are none. */
async function getReviews() {
  if (realReviews.length === 0 && isTestVersion) {
    return (await import("@/content/sampleReviews")).sampleReviews;
  }
  return realReviews;
}

/** Hidden on the real domain until real reviews are added to src/content/home.ts. */
export async function GuestStories() {
  const reviews = await getReviews();
  if (reviews.length === 0) return null;
  const [t, locale] = await Promise.all([getTranslations("stories"), getLocale()]);
  return (
    <section className="relative overflow-x-clip py-section">
      <Decor src="/decor/leaf-stories.svg" width={408.456} height={509.114} box={[577.948, 629.963]} rotate={23.57} style={{ left: -18, top: -163 }} className="hidden md:flex" />
      <Container>
        <div className="mx-auto flex max-w-[680px] flex-col gap-[16px] text-center">
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
          <Reveal as="p" className="body-16 font-medium text-body">{t("text")}</Reveal>
        </div>
      </Container>
      <StoryCarousel
        items={reviews.map((review) => ({
          id: review.id, name: review.name, avatar: review.avatar, rating: review.rating,
          text: review.text[locale as Locale], ratingLabel: t("rating", { rating: review.rating }),
        }))}
        labels={{ previous: t("previous"), next: t("next") }}
      />
    </section>
  );
}
