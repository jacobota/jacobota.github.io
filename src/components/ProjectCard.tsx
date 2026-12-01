import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "../data/projects";
import StatusBadge from "./StatusBadge";
import Screenshot from "./Screenshot";

export default function ProjectCard({ project: p }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const logo = p.image && p.imageKind === "logo" ? p.image : null;
  const shot = p.image && p.imageKind !== "logo" ? p.image : null;

  return (
    <article className="card-lift panel rounded-[1.75rem]">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full flex-col gap-3.5 rounded-[1.75rem] p-4 text-left focus-visible:![outline-offset:-5px] sm:p-5"
      >
        <span className="flex w-full items-center justify-between gap-4 px-1">
          <h3 className="font-display text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{p.title}</h3>
          <span
            aria-hidden
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal transition-transform duration-300 ease-out group-hover:scale-110"
          >
            <motion.svg
              animate={{ rotate: open ? 180 : 0 }}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </span>
        </span>
        <span className="flex w-full flex-wrap items-center gap-2 px-1">
          <StatusBadge tone={p.statusTone} status={p.status} />
          <span className="text-xs font-medium text-muted">
            {p.kind}
            {p.date ? ` · ${p.date}` : ""}
          </span>
        </span>
        <span className="block px-1 text-[0.95rem] leading-relaxed text-muted sm:text-base">{p.summary}</span>
        <span className="flex flex-wrap gap-2 px-1 pb-1">
          {p.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mx-5 border-t border-line pb-6 pt-5 sm:mx-6">
              {logo && <img src={logo} alt={`${p.title} logo`} loading="lazy" className="mx-auto mb-5 h-28 w-28 rounded-3xl" />}
              {shot && (
                <Screenshot src={shot} alt={`${p.title} screenshot`} className="mb-5" />
              )}
              <ul className="bullets">
                {p.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {p.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {p.links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`btn ${i === 0 ? "btn-primary" : "btn-glass"}`}
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
