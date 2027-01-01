import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/content";
import { buildCaseStudyJsonLd } from "@/lib/seo";
import { CaseStudyView } from "@/components/work/CaseStudyView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title =
    project.seo?.metaTitle || `${project.title} — ${project.category.title} Case Study`;
  const description = project.seo?.metaDescription || project.description;
  const canonicalUrl = `/work/${project.slug}`;
  const ogImg = project.seo?.ogImage || project.coverImage;

  return {
    title,
    description,
    keywords: project.seo?.keywords?.length ? project.seo.keywords : project.tags,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: project.seo?.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      images: [
        {
          url: ogImg.url,
          width: ogImg.width,
          height: ogImg.height,
          alt: ogImg.alt || `${project.title} case study preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg.url],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, allProjects, settings] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] ||
    project;
  const nextProject =
    allProjects[(currentIdx + 1 + allProjects.length) % allProjects.length] ||
    project;

  const jsonLd = buildCaseStudyJsonLd({ project, settings });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CaseStudyView
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
