import type { Metadata } from "next";
import {
  getAboutPageData,
  getCategories,
  getCreativeDisciplines,
  getHomepageData,
  getNavigationData,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/content";
import { buildHomeJsonLd } from "@/lib/seo";
import { HeroBoard } from "@/components/home/HeroBoard";
import { ProjectDialShowcase } from "@/components/home/ProjectDialShowcase";
import { ProcessTrack } from "@/components/home/ProcessTrack";
import { CategoryExplorerSection } from "@/components/home/CategoryExplorerSection";
import { AboutTeaserCard } from "@/components/home/AboutTeaserCard";
import { PhilosophyConveyorBands } from "@/components/shared/PhilosophyConveyorBands";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { ContactSheetForm } from "@/components/contact/ContactSheetForm";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title =
    settings.defaultSeo.metaTitle ||
    "Satyam Sharma — Product Designer & UI/UX Designer Portfolio";
  const description = settings.defaultSeo.metaDescription;
  const ogImage = settings.defaultSeo.ogImage?.url || "/images/studio-desk.jpg";

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: settings.defaultSeo.keywords,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1152,
          height: 864,
          alt: "Satyam Sharma — Product Designer & UI/UX Architect Portfolio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function HomePage() {
  const [homepage, disciplines, projects, categories, about, settings, navigation] =
    await Promise.all([
      getHomepageData(),
      getCreativeDisciplines(),
      getPublishedProjects(),
      getCategories(),
      getAboutPageData(),
      getSiteSettings(),
      getNavigationData(),
    ]);

  const jsonLd = buildHomeJsonLd({
    settings,
    navigation,
    projects,
    about,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HeroBoard data={homepage} settings={settings} />
      <ProjectDialShowcase data={homepage} disciplines={disciplines} />
      <ProcessTrack data={homepage} />
      <CategoryExplorerSection
        data={homepage}
        categories={categories}
        projects={projects}
        showDiscHeader={false}
      />
      <AboutTeaserCard data={homepage} about={about} />
      <PhilosophyConveyorBands
        data={about}
        topBiteFromLime
        zClassName="z-[28]"
      >
        <ContactCtaSection
          data={homepage}
          settings={settings}
          seamless
          compactBottom
        />
        <ContactSheetForm settings={settings} seamless />
      </PhilosophyConveyorBands>
    </>
  );
}
