import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkList } from "../../../components/home/WorkList";
import { ProjectOverlay } from "../../../components/projects/ProjectOverlay";
import { ProjectPage } from "../../../components/projects/ProjectPage";
import {
  findRealProject,
  getNextRealProject,
  getRealProjects,
  toNextProjectData,
} from "../../../content/projects";
import { pageMetadata } from "../../../lib/metadata";
import { SITE_URL } from "../../../lib/site";
import { withMarkdownContent } from "../../../lib/project-content";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getRealProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findRealProject(slug);
  if (!project) return {};

  // The share image is this route's opengraph-image.tsx.
  return pageMetadata({
    title: project.client ? `${project.title} at ${project.client}` : project.title,
    description: project.description,
    path: `/work/${project.slug}`,
    type: "article",
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = findRealProject(slug);
  if (!project) notFound();

  const next = getNextRealProject(slug);

  const url = `${SITE_URL}/work/${project.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: project.headline ?? project.title,
        description: project.description,
        url,
        mainEntityOfPage: url,
        image: `${url}/opengraph-image`,
        inLanguage: "en",
        author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Praveenkumar", url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Work", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };

  // A direct visit shows the same as clicking through: the sheet over the work list.
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WorkList />
      <ProjectOverlay key={slug} closeHref="/">
        <ProjectPage
          project={withMarkdownContent(project)}
          nextProject={next ? toNextProjectData(next) : undefined}
        />
      </ProjectOverlay>
    </>
  );
}
