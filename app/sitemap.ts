import type { MetadataRoute } from "next";
import { getRealProjects } from "./content/projects";
import { SITE_URL } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/side-projects", priority: 0.6 },
    { path: "/experiments", priority: 0.5 },
    { path: "/contact", priority: 0.6 },
  ].map(({ path, priority }) => ({ url: `${SITE_URL}${path}`, lastModified, priority }));
  const projects = getRealProjects().map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    lastModified,
    priority: 0.9,
  }));
  return [...pages, ...projects];
}
