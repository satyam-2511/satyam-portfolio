import {
  getAboutPageData,
  getCategories,
  getCreativeDisciplines,
  getHomepageData,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/content";
import { HeroBoard } from "@/components/home/HeroBoard";
import { ProjectDialShowcase } from "@/components/home/ProjectDialShowcase";
import { ProcessTrack } from "@/components/home/ProcessTrack";
import { CategoryExplorerSection } from "@/components/home/CategoryExplorerSection";
import { AboutTeaserCard } from "@/components/home/AboutTeaserCard";
import { PhilosophyConveyorBands } from "@/components/shared/PhilosophyConveyorBands";
import { ContactCtaSection } from "@/components/home/ContactCtaSection";
import { ContactSheetForm } from "@/components/contact/ContactSheetForm";

export default async function HomePage() {
  const [homepage, disciplines, projects, categories, about, settings] =
    await Promise.all([
      getHomepageData(),
      getCreativeDisciplines(),
      getPublishedProjects(),
      getCategories(),
      getAboutPageData(),
      getSiteSettings(),
    ]);

  return (
    <>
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
