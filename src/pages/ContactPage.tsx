import { Mail, MapPin } from "lucide-react";
import { Markdown, PageBanner, ProfileLinks } from "@/components/ui";
import { useSite } from "@/lib/routes";

export function ContactPage() {
  const { t, c } = useSite();
  const { contact } = c;
  return (
    <>
      <PageBanner title={contact.title} />
      <section className="lx-section lx-section-hero lx-section-follow">
        <div className="lx-container ac-contact">
          <div className="lx-panel ac-mail">
            <Mail size={36} aria-hidden="true" />
            <h2>{t.contact.email}</h2>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <Markdown>{contact.body}</Markdown>
          </div>
          <div className="lx-panel">
            <MapPin size={36} className="ac-icon" aria-hidden="true" />
            <h2 className="ac-panel-title">{t.contact.lab}</h2>
            <address>
              {contact.address.map((l) => (
                <div key={l}>{l}</div>
              ))}
            </address>
            <h2 className="ac-panel-title ac-block">{t.ui.profiles}</h2>
            <ProfileLinks email={false} />
          </div>
        </div>
      </section>
    </>
  );
}
