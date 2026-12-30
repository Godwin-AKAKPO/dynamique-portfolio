import { Link } from "react-router-dom";
import { Award } from "lucide-react";
import { BlockTitle, Card, Markdown, PageBanner } from "@/components/ui";
import { formatDate } from "@/lib/content";
import { useSite } from "@/lib/routes";

export function ActivitiesPage() {
  const { locale, paths, t, c } = useSite();
  return (
    <>
      <PageBanner title={c.activities.title} />
      <section className="lx-section lx-section-hero lx-section-follow">
        <div className="lx-container lx-split">
          <div className="lx-split-col">
            <BlockTitle>{t.activities.news}</BlockTitle>
            {c.news.map((n) => (
              <Card
                key={n.slug}
                mark={formatDate(locale, n.date)}
                title={n.publication ? <Link to={`${paths.publications}#${n.publication}`}>{n.title}</Link> : n.title}
                meta={n.summary}
              />
            ))}
          </div>
          <div className="lx-split-col ac-services">
            <BlockTitle>{t.activities.services}</BlockTitle>
            <Markdown>{c.activities.body}</Markdown>
          </div>
        </div>
      </section>
      <section id="awards" className="lx-section lx-section-alt">
        <div className="lx-container">
          <BlockTitle>{t.activities.awards}</BlockTitle>
          <div className="ac-grid-3">
            {[...c.author.awards]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((a) => (
                <article className="ac-award" key={a.title}>
                  <Award size={40} aria-hidden="true" />
                  <span>{formatDate(locale, a.date, { year: "numeric", month: "long" })}</span>
                  <h3>{a.title}</h3>
                  <p>{a.awarder}</p>
                  {a.summary && <p>{a.summary}</p>}
                </article>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
