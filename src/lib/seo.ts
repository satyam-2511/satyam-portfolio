import {
  AboutPageData,
  NavigationData,
  ProjectItem,
  SiteSettings,
} from "@/types/portfolio";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const prodVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodVercel) {
    return `https://${prodVercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  const branchVercel = process.env.VERCEL_URL?.trim();
  if (branchVercel) {
    return `https://${branchVercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;
  }

  return "http://localhost:3000";
}

export function buildHomeJsonLd({
  settings,
  navigation,
  projects,
  about,
}: {
  settings: SiteSettings;
  navigation: NavigationData;
  projects: ProjectItem[];
  about: AboutPageData;
}) {
  const siteUrl = getSiteUrl();
  const personId = `${siteUrl}/#satyam-sharma`;
  const websiteId = `${siteUrl}/#website`;
  const knowsAbout = about.skillGroups.flatMap((g) => g.items);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Satyam Sharma",
        alternateName: settings.brandName,
        jobTitle: settings.roleTitle,
        description: settings.defaultSeo.metaDescription,
        url: siteUrl,
        email: settings.email,
        image: `${siteUrl}/images/portrait-satyam.jpg`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
        sameAs: navigation.socialLinks.map((s) => s.url),
        knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: settings.defaultSeo.metaTitle || "Satyam Sharma — Product Designer & UI/UX Architect",
        description: settings.defaultSeo.metaDescription,
        publisher: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/#portfolio`,
        url: siteUrl,
        name: "Satyam Sharma Portfolio — Selected Product Design & UI/UX Case Studies",
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${siteUrl}/work/${project.slug}`,
            name: project.title,
          })),
        },
      },
    ],
  };
}

export function buildCaseStudyJsonLd({
  project,
  settings,
}: {
  project: ProjectItem;
  settings: SiteSettings;
}) {
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/work/${project.slug}`;
  const personId = `${siteUrl}/#satyam-sharma`;
  const keywords = project.seo?.keywords?.length
    ? project.seo.keywords.join(", ")
    : project.tags.join(", ");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${pageUrl}#work`,
        name: project.seo?.metaTitle || project.title,
        headline: project.title,
        description: project.seo?.metaDescription || project.description,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        genre: project.category.title,
        dateCreated: project.year,
        creator: {
          "@type": "Person",
          "@id": personId,
          name: "Satyam Sharma",
          jobTitle: settings.roleTitle,
          url: siteUrl,
        },
        author: { "@id": personId },
        image: `${siteUrl}${project.coverImage.url}`,
        keywords,
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Selected Work",
            item: `${siteUrl}/#work-explorer`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
