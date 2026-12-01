import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import RouteProgress from "./RouteProgress";
import { contact } from "../data/contact";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <RouteProgress />
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-teal px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <footer className="pb-4 pt-10">
        <div className="container-page">
        <div className="glass flex flex-col gap-3 rounded-[2rem] px-6 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
          <p>© {new Date().getFullYear()} Jacob Ota</p>
          <div className="flex gap-5">
            <Link to="/projects" className="link-teal">Projects</Link>
            <a href={contact.github} className="link-teal" target="_blank" rel="noreferrer">GitHub</a>
            <a href={contact.linkedin} className="link-teal" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        </div>
      </footer>
    </div>
  );
}
