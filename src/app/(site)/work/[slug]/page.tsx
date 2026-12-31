import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, getPublishedProjects } from "@/lib/content";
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
    return { title: "Project Not Found" };
  }

  return {
    title: project.seo?.metaTitle || `${project.title} — ${project.category.title}`,
    description: project.seo?.metaDescription || project.description,
    robots: project.seo?.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title: project.seo?.metaTitle || project.title,
      description: project.seo?.metaDescription || project.description,
      images: [
        {
          url: project.seo?.ogImage?.url || project.coverImage.url,
        },
      ],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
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

  return (
    <CaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
