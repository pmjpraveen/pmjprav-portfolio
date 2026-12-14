import { Sticker, type Tool } from "../Sticker";

type ToolStackProps = {
  label: string;
  groups: { title: string; tools: Tool[] }[];
};

// Stickers with the name already written on them need no caption.
const NAMED: Partial<Record<Tool, string>> = {
  figjam: "FigJam",
};

const CAPTIONS: Partial<Record<Tool, string>> = {
  figma: "Figma",
  sketch: "Sketch",
  adobexd: "Adobe XD",
  miro: "Miro",
  dovetail: "Dovetail",
  googleanalytics: "Google Analytics",
  claudecode: "Claude Code",
  chatgpt: "ChatGPT",
  claude: "Claude",
  antigravity: "Antigravity",
  visualstudiocode: "VS Code",
  github: "GitHub",
  vercel: "Vercel",
  supabase: "Supabase",
};

// A small, repeating set of tilts, so the stickers look placed by hand.
const TILTS = [-7, 5, -3, 8, -5, 4];

/** The tools I work with, as die-cut stickers, one row per kind of work. */
export function ToolStack({ label, groups }: ToolStackProps) {
  return (
    <section aria-labelledby="about-tools">
      <h2 id="about-tools" className="text-meta leading-[1.5] font-medium tracking-normal text-smoke">
        {label}
      </h2>
      <div className="mt-3 border-b border-stone">
        {groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-4 border-t border-stone py-5 sm:flex-row sm:gap-2">
            <h3 className="w-12 shrink-0 text-meta font-medium tracking-normal text-smoke">{group.title}</h3>
            <ul className="flex flex-wrap items-start gap-x-2 gap-y-5">
              {group.tools.map((tool, i) => (
                <li key={tool} className="flex w-16 flex-col items-center gap-2">
                  <Sticker tool={tool} tilt={TILTS[i % TILTS.length]} large word={Boolean(NAMED[tool])} />
                  {NAMED[tool] ? null : (
                    <span className="text-center text-meta leading-[1.35] text-smoke">{CAPTIONS[tool]}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
