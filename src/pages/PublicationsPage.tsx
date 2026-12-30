import { useState } from "react";
import { Download } from "lucide-react";
import { BlockTitle, Card, PageBanner } from "@/components/ui";
import { content, formatDate, pick, type Publication } from "@/lib/content";
import { useSite } from "@/lib/routes";

function PublicationCard({ p }: { p: Publication }) {
  const { t } = useSite();
  const q = t.publications;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(p.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* presse-papiers refusé : le texte reste sélectionnable */
    }
  };
  const links = [
    [p.links.pdf, q.pdf],
    [p.links.code, q.code],
    [p.links.slides, q.slides],
    [p.links.doi, "DOI"],
  ].filter(([href]) => href);
  return (
    <article className="ac-pub" id={p.key}>
      <p className="ac-pub-mark">
        {q.typeOne[p.type]}, {p.year}
      </p>
      <h3>{p.title}</h3>
      <p>
        {p.authors.map((a, i) => (
          <span key={a.name}>
            {i > 0 && ", "}
            {a.isOwner ? <strong>{a.name}</strong> : a.name}
          </span>
        ))}
      </p>
      <p className="ac-muted">
        <em>{p.venue}</em>
        {p.details && `, ${p.details}`}
      </p>
      <div className="ac-actions">
        {links.map(([href, label]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {q.cite}
        </button>
      </div>
      {open && (
        <div className="ac-bibtex">
          <pre>{p.bibtex}</pre>
          <button type="button" onClick={copy}>
            <span aria-live="polite">{copied ? q.copied : q.copy}</span>
          </button>
        </div>
      )}
    </article>
  );
}

export function PublicationsPage() {
  const { locale, t } = useSite();
  const q = t.publications;
  const [year, setYear] = useState("all");
  const years = [...new Set(content.publications.map((p) => p.year))];
  const shown = content.publications.filter((p) => year === "all" || p.year === year);
  return (
    <>
      <PageBanner title={t.nav.publications} />
      <section className="lx-section lx-section-hero lx-section-follow">
        <div className="lx-container">
          <div className="ac-toolbar">
            <div className="lx-filters" role="group" aria-label={q.filterYear}>
              {["all", ...years].map((y) => (
                <button key={y} type="button" aria-pressed={y === year} className={y === year ? "is-active" : undefined} onClick={() => setYear(y)}>
                  {y === "all" ? q.allYears : y}
                </button>
              ))}
            </div>
            <a className="lx-cv" href="/uploads/publications.bib" download>
              BibTeX
              <Download size={18} />
            </a>
          </div>
          <div className="ac-pubs">
            {shown.map((p) => (
              <PublicationCard key={p.key} p={p} />
            ))}
          </div>
        </div>
      </section>
      <section id="talks" className="lx-section lx-section-alt">
        <div className="lx-container">
          <BlockTitle>{q.talks}</BlockTitle>
          <p className="ac-muted">{q.talksText}</p>
          <div className="ac-grid-2">
            {content.events.map((e) => (
              <Card
                key={e.date}
                mark={`${formatDate(locale, e.date)}, ${q.talkTypes[e.type].toLowerCase()}`}
                title={pick(e.title, locale)}
                meta={`${pick(e.event, locale)}, ${e.location}`}
              >
                {e.summary && <p className="ac-gap">{pick(e.summary, locale)}</p>}
                {e.slides && (
                  <a className="ac-more" href={e.slides}>
                    {q.slides}
                  </a>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
