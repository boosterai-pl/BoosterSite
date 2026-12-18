import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { loadSite } from "@/content";
import { toSiteLocale, localeHrefPrefix, localeAlternates } from "@/i18n/locale";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SiteRuntime } from "@/components/SiteRuntime";
import { PracticeLayout } from "@/components/PracticeLayout";

type Props = { params: Promise<{ locale: string }> };

// Landing page for AI training for e-commerce teams. Uses the practice page layout.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = loadSite(toSiteLocale(locale)).trainingEcommerce;
  const t = await getTranslations({ locale, namespace: "trainingEcommerce" });
  const { canonical, languages } = localeAlternates(locale, "/ai-training-ecommerce");
  return {
    title: t("metaTitle"),
    description: page.lead,
    alternates: { canonical, languages },
    openGraph: {
      title: t("metaTitle"),
      description: page.lead,
      type: "website",
      url: canonical,
      siteName: "Booster",
      images: page.heroImage ? [{ url: page.heroImage.src, alt: page.heroImage.alt }] : undefined,
    },
  };
}

export default async function TrainingEcommercePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const prefix = localeHrefPrefix(locale);
  const site = loadSite(toSiteLocale(locale));

  return (
    <div className="practice-page">
      <SiteRuntime />
      <Nav brand={site.meta.brand} links={site.nav} cta={site.navCta} logoHref={prefix} />
      <PracticeLayout page={site.trainingEcommerce} />
      <Footer brand={site.meta.brand} content={site.footer} />
    </div>
  );
}
