import { ArrowRight } from "lucide-react";
import { content, pick } from "@/lib/content";
import { useSite } from "@/lib/routes";

// Lignes « services » du design d'origine, appliquées aux projets de recherche.
export function Projects() {
  const { locale } = useSite();
  return (
    <div>
      {content.projects.map((p) => {
        const inner = (
          <>
            <div className="lx-service-main">
              <h3>{pick(p.title, locale)}</h3>
            </div>
            <p className="lx-service-copy">{pick(p.summary, locale)}</p>
            {p.url && <ArrowRight className="lx-service-arrow" />}
          </>
        );
        const key = pick(p.title, "fr");
        return p.url ? (
          <a key={key} className="lx-service" href={p.url}>
            {inner}
          </a>
        ) : (
          <div key={key} className="lx-service">
            {inner}
          </div>
        );
      })}
    </div>
  );
}
