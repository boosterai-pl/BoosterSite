import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { loadSite } from "@/content";
import { toSiteLocale, localeHrefPrefix, localeAlternates } from "@/i18n/locale";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SiteRuntime } from "@/components/SiteRuntime";
import { PracticeLayout } from "@/components/PracticeLayout";

type Props = { params: Promise<{ locale: string }> };

// Landing page for AI agents that run Google and Facebook marketing for print shops. Uses the practice page layout.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = loadSite(toSiteLocale(locale)).printMarketing;
  const { canonical, languages } = localeAlternates(locale, "/drukarnie");
  const title = `${page.eyebrow.split(" / ")[1] ?? page.headline.text} | Booster`;
  return {
    title,
    description: page.lead,
    alternates: { canonical, languages },
    openGraph: { title, description: page.lead, type: "website", url: canonical, siteName: "Booster" },
  };
}

export default async function PrintMarketingPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const prefix = localeHrefPrefix(locale);
  const site = loadSite(toSiteLocale(locale));

  return (
    <div className="practice-page">
      <SiteRuntime />
      <Nav brand={site.meta.brand} links={site.nav} cta={site.navCta} logoHref={prefix} />
      <PracticeLayout page={site.printMarketing} />
      <Footer brand={site.meta.brand} content={site.footer} />
    </div>
  );
}
