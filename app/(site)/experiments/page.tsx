import type { Metadata } from "next";
import { ExpandTile } from "../../components/home/ExpandTile";
import { experiments } from "../../content/experiments";
import { pageMetadata } from "../../lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Experiments",
  description: "Small tools and visual experiments by Praveenkumar, starting with Blobstack, a shape generator.",
  path: "/experiments",
});

export default function ExperimentsPage() {
  return (
    <section aria-labelledby="experiments-title">
      <h1 id="experiments-title" className="sr-only">
        Experiments
      </h1>
      <ul className="flex flex-col gap-16">
        {experiments.map((item, i) => (
          <li key={item.slug}>
            <ExpandTile
              title={item.title}
              aside={item.category}
              image={item.thumbnail}
              imageAlt={item.imageAlt}
              video={item.video}
              description={item.description}
              link={{ href: item.url, label: `Visit ${item.host}` }}
              priority={i === 0}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
