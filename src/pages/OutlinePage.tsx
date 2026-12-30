import { BlockTitle, Markdown, PageBanner } from "@/components/ui";
import { outline } from "@/lib/outline";
import { useSite } from "@/lib/routes";

// Enseignement et Encadrement : un bloc par titre ##, une carte par élément de liste.
function OutlinePage({ page }: { page: { title: string; body: string } }) {
  const { intro, groups } = outline(page.body);
  return (
    <>
      <PageBanner title={page.title} intro={intro} />
      {groups.map((g, i) => (
        <section key={g.title} className={`lx-section ac-entries ${i % 2 ? "lx-section-alt" : "lx-section-hero"} ${i === 0 ? "lx-section-follow" : "ac-compact"}`}>
          <div className="lx-container">
            <BlockTitle>{g.title}</BlockTitle>
            {g.body && <Markdown>{g.body}</Markdown>}
            {g.children.map((child) => (
              <div key={child.title}>
                <h3 className="ac-year">{child.title}</h3>
                <Markdown>{child.body}</Markdown>
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

export const TeachingPage = () => <OutlinePage page={useSite().c.teaching} />;
export const SupervisionPage = () => <OutlinePage page={useSite().c.supervision} />;
