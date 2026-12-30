import { Link } from "react-router-dom";
import { PAGE_KEYS, useSite } from "@/lib/routes";

export function Footer() {
  const { paths, t, c } = useSite();
  return (
    <footer className="lx-footer">
      <div className="lx-footer-inner">
        <Link to={paths.home} className="lx-footer-brand">
          {c.author.name}
        </Link>
        <ul className="lx-footer-links">
          {PAGE_KEYS.slice(1).map((key) => (
            <li key={key}>
              <Link to={paths[key]}>{t.nav[key]}</Link>
            </li>
          ))}
        </ul>
        <p className="lx-copy">
          © {new Date().getFullYear()} {c.author.name}. {t.ui.footer}
        </p>
      </div>
    </footer>
  );
}
