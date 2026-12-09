import type { Metadata } from "next";
import { ExpandTile } from "../../components/home/ExpandTile";
import { personalProjects } from "../../content/personal-projects";
import { pageMetadata } from "../../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Side projects",
  description:
    "Along, a group-trip planner, Knockout, a tournament app, and Wick, a trading workspace: products Praveenkumar designed and coded with AI, from the first screen to a live product.",
  path: "/side-projects",
});

export default function SideProjectsPage() {
  return (
    <section aria-labelledby="side-projects-title">
      <h1 id="side-projects-title" className="sr-only">
        Side projects
      </h1>
      <ul className="flex flex-col gap-16">
        {personalProjects.map((project, i) => (
          <li key={project.slug}>
            <ExpandTile
              title={project.title}
              aside={project.category}
              image={project.thumbnail}
              imageAlt={project.imageAlt}
              description={project.description}
              link={project.url ? { href: project.url, label: `Visit ${project.host}` } : undefined}
              note={project.url ? undefined : "Private project"}
              priority={i === 0}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
