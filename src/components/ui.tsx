import type { ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { useSite } from "@/lib/routes";

export const PageBanner = ({ title, intro }: { title: string; intro?: ReactNode }) => (
  <header className="lx-page-hero">
    <div className="lx-container lx-page-hero-inner">
      <h1>{title}</h1>
      {intro && <p>{intro}</p>}
    </div>
  </header>
);

export const BlockTitle = ({ icon, children }: { icon?: ReactNode; children: ReactNode }) => (
  <div className="lx-block-title">
    {icon}
    <h2>{children}</h2>
  </div>
);

// Carte du design d'origine : date, titre, précisions ; fond vert au survol.
export const Card = ({ id, mark, title, meta, children }: { id?: string; mark?: ReactNode; title: ReactNode; meta?: ReactNode; children?: ReactNode }) => (
  <article className="lx-exp-card" id={id}>
    {mark && <span>{mark}</span>}
    <h3>{title}</h3>
    {meta && <p>{meta}</p>}
    {children}
  </article>
);

export const Markdown = ({ children }: { children: string }) => (
  <div className="ac-md">
    <ReactMarkdown>{children}</ReactMarkdown>
  </div>
);

export const Keywords = () => (
  <ul className="ac-pills">
    {useSite().c.research.keywords.map((k) => (
      <li key={k}>{k}</li>
    ))}
  </ul>
);

export const ProfileLinks = ({ email = true }: { email?: boolean }) => (
  <ul className="ac-links">
    {useSite()
      .c.author.links.filter((l) => email || l.type !== "email")
      .map((l) => (
        <li key={l.type}>
          <a href={l.url} {...(l.type === "email" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
            {l.label}
          </a>
        </li>
      ))}
  </ul>
);
