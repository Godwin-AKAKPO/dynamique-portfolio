import { Link } from "react-router-dom";
import { BookOpen, Download, GraduationCap, Newspaper } from "lucide-react";
import { BlockTitle, Card, Keywords, Markdown, ProfileLinks } from "@/components/ui";
import { content, formatDate } from "@/lib/content";
import { useSite } from "@/lib/routes";

function Photo() {
  const { author } = useSite().c;
  const initials = author.name.split(/\s+/).map((p) => p[0]).join("");
  return (
    <div className="lx-hero-photo">
      {author.photo ? (
        <img src={author.photo} alt={author.name} />
      ) : (
        <div className="ac-initials" aria-hidden="true">
          {initials}
        </div>
      )}
    </div>
  );
}

export function HomePage() {
  const { locale, paths, t, c } = useSite();
  const { author, research } = c;
  const facts = [
    { value: content.publications.length, label: t.nav.publications, to: paths.publications },
    { value: content.events.length, label: t.timeline.lanes.talks, to: `${paths.publications}#talks` },
    { value: content.projects.length, label: t.research.projectsShort, to: `${paths.research}#projects` },
    { value: author.awards.length, label: t.timeline.lanes.awards, to: `${paths.activities}#awards` },
  ].filter((f) => f.value > 0);
  const cv = [
    { lang: "fr", label: t.home.cvFr },
    { lang: "en", label: t.home.cvEn },
  ].sort((a) => (a.lang === locale ? -1 : 1));

  return (
    <>
      <section className="lx-hero">
        <div className="lx-container">
          <div className="lx-hero-row">
            <div className="lx-hero-left">
              <h1 className="lx-hero-title">{author.name}</h1>
              <p className="lx-kicker">{author.role}</p>
              <p className="ac-affiliation">{author.affiliations.map((a) => a.name).join(", ")}</p>
              <div className="lx-hero-photo-mobile">
                <Photo />
              </div>
              <p className="lx-lead">{author.tagline}</p>
              <div className="lx-hero-actions">
                {cv.map(({ lang, label }, i) => (
                  <a key={lang} className={i === 0 ? "lx-hire ac-cta" : "lx-cv"} href={`/uploads/cv-${lang}.pdf`} target="_blank" rel="noopener noreferrer">
                    {label}
                    <Download size={18} />
                  </a>
                ))}
              </div>
              <p className="ac-note">
                {t.home.cvUpdated} {author.cvUpdated}
              </p>
              <ProfileLinks />
            </div>
            <div className="lx-hero-right">
              <Photo />
            </div>
          </div>
          <div className="lx-facts">
            {facts.map((f) => (
              <Link className="lx-fact" key={f.label} to={f.to}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-section-alt">
        <div className="lx-container ac-feature">
          <div>
            <BlockTitle>{t.home.about}</BlockTitle>
            <Markdown>{author.bio}</Markdown>
          </div>
          <div className="lx-panel">
            <h2 className="ac-panel-title">{t.home.researchTeaser}</h2>
            <p className="ac-thesis">{research.thesisTitle}</p>
            <p className="ac-muted">{research.question}</p>
            <Keywords />
            <Link className="ac-more" to={paths.research}>
              {t.home.readResearch}
            </Link>
          </div>
        </div>
      </section>

      <section className="lx-section lx-section-hero">
        <div className="lx-container lx-split">
          <div className="lx-split-col">
            <BlockTitle icon={<BookOpen />}>{t.home.selectedPublications}</BlockTitle>
            {content.publications.slice(0, 3).map((p) => (
              <Card key={p.key} mark={p.year} title={<Link to={`${paths.publications}#${p.key}`}>{p.title}</Link>} meta={p.venue} />
            ))}
            <Link className="ac-more" to={paths.publications}>
              {t.home.seeAll}
            </Link>
          </div>
          <div className="lx-split-col">
            <BlockTitle icon={<Newspaper />}>{t.home.latestNews}</BlockTitle>
            {c.news.slice(0, 3).map((n) => (
              <Card key={n.slug} mark={formatDate(locale, n.date)} title={n.title} meta={n.summary} />
            ))}
          </div>
        </div>
      </section>

      <section className="lx-section lx-section-alt">
        <div className="lx-container">
          <BlockTitle icon={<GraduationCap />}>{t.home.education}</BlockTitle>
          <div className="ac-grid-3">
            {[...author.education]
              .sort((a, b) => b.start.localeCompare(a.start))
              .map((e) => (
                <Card key={e.degree} mark={`${e.start} – ${e.end}`} title={e.degree} meta={e.institution}>
                  {e.summary && <p className="ac-gap">{e.summary}</p>}
                  {e.url && (
                    <a className="ac-more" href={e.url}>
                      {t.home.memoir}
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
