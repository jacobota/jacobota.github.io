import { StaggerItem } from "./Motion";
import {
  siAmazonwebservices,
  siClaude,
  siDrupal,
  siGithub,
  siJavascript,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";

type Icon =
  | { path: string } // brand glyph
  | { text: string } // small lettermark for tools without a brand glyph
  | { database: true }
  | { java: true }; // hand-drawn steaming coffee cup (the official Java mark isn't in the icon set)

const icons: Record<string, Icon> = {
  Drupal: { path: siDrupal.path },
  React: { path: siReact.path },
  "React Native": { path: siReact.path },
  TypeScript: { path: siTypescript.path },
  JavaScript: { path: siJavascript.path },
  Java: { java: true },
  "C#": { text: "C#" },
  Python: { path: siPython.path },
  SQL: { database: true },
  "Tailwind CSS": { path: siTailwindcss.path },
  AWS: { path: siAmazonwebservices.path },
  "Git/GitHub": { path: siGithub.path },
  "Claude Code": { path: siClaude.path },
};

function IconGlyph({ icon }: { icon: Icon }) {
  if ("path" in icon) {
    return (
      <svg viewBox="0 0 24 24" className="skill-icon h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
        <path d={icon.path} />
      </svg>
    );
  }
  if ("text" in icon) {
    return (
      <span
        className="skill-icon flex h-4 w-4 shrink-0 items-center justify-center text-[11px] font-extrabold leading-none"
       
        aria-hidden
      >
        {icon.text}
      </span>
    );
  }
  if ("java" in icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="skill-icon h-4 w-4 shrink-0"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {/* steam */}
        <path d="M9.2 1.8c1.4 1.3-1.4 2.4 0 4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13 1c1.6 1.5-1.6 2.7 0 4.5" stroke="currentColor" strokeWidth="1.6" />
        {/* cup, handle, saucer */}
        <path d="M4.5 8.5h11.2v5.4a4.6 4.6 0 0 1-4.6 4.6H9.1a4.6 4.6 0 0 1-4.6-4.6V8.5z" fill="currentColor" />
        <path d="M15.7 10h1.3a2.4 2.4 0 0 1 0 4.8h-1.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3 21h14.5" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="skill-icon h-4 w-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
     
      aria-hidden
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14a9 3 0 0 0 18 0V5" />
      <path d="M3 12a9 3 0 0 0 18 0" />
    </svg>
  );
}

export default function SkillChip({ name }: { name: string }) {
  const icon = icons[name];
  return (
    // Part of the Skills section's Stagger: chips cascade in one at a time.
    <StaggerItem
      as="li"
      className="skill-chip glass inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-semibold sm:text-base"
    >
      {icon && <IconGlyph icon={icon} />}
      {name}
    </StaggerItem>
  );
}
