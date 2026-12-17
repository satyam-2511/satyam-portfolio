import {
  aboutPageData,
  categories,
  creativeDisciplines,
  homepageData,
  navigationData,
  projects,
  siteSettings,
} from "@/data/portfolio-content";
import {
  AboutPageData,
  CreativeDiscipline,
  HomepageData,
  NavigationData,
  ProjectCategory,
  ProjectItem,
  SiteSettings,
} from "@/types/portfolio";

export async function getSiteSettings(): Promise<SiteSettings> {
  return siteSettings;
}

export async function getNavigationData(): Promise<NavigationData> {
  return navigationData;
}

export async function getCategories(): Promise<ProjectCategory[]> {
  return [...categories].sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getPublishedProjects(): Promise<ProjectItem[]> {
  return projects
    .filter((p) => p.status === "published")
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  return (
    projects.find((p) => p.slug === slug && p.status === "published") ?? null
  );
}

export async function getHomepageData(): Promise<HomepageData> {
  return homepageData;
}

export async function getAboutPageData(): Promise<AboutPageData> {
  return aboutPageData;
}

export async function getCreativeDisciplines(): Promise<CreativeDiscipline[]> {
  return creativeDisciplines;
}
