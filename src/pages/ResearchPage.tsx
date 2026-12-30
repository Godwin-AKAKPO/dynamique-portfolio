import { Projects } from "@/components/Projects";
import { BlockTitle, Keywords, PageBanner } from "@/components/ui";
import { useSite } from "@/lib/routes";

const FIELDS = ["supervisors", "laboratory", "doctoralSchool", "cotutelle", "progress"] as const;

export function ResearchPage() {
  const { t, c } = useSite();
  const r = c.research;
  return (
    <>
      <PageBanner title={r.title} />
      <section className="lx-section lx-section-hero lx-section-follow">
        <div className="lx-container">
          <div className="lx-panel ac-thesis-panel">
            <div>
              <h2 className="ac-panel-title">{t.research.thesis}</h2>
              <p className="ac-thesis">{r.thesisTitle}</p>
              <p className="ac-muted">{r.question}</p>
            </div>
            <dl className="ac-dl">
              {FIELDS.map((k) => (
                <div key={k}>
                  <dt>{t.research.fields[k]}</dt>
                  <dd>{r[k]}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="ac-block">
            <BlockTitle>{t.research.areas}</BlockTitle>
            <Keywords />
          </div>
        </div>
      </section>
      <section id="projects" className="lx-section lx-section-alt">
        <div className="lx-container">
          <BlockTitle>{t.research.projects}</BlockTitle>
          <Projects />
        </div>
      </section>
    </>
  );
}
