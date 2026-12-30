import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, FlaskConical, Home, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { PAGE_KEYS, PATHS, useSite, type PageKey } from "@/lib/routes";

const TABS: { key: PageKey; icon: typeof Home }[] = [
  { key: "home", icon: Home },
  { key: "research", icon: FlaskConical },
  { key: "publications", icon: BookOpen },
  { key: "contact", icon: Mail },
];

export function Navbar() {
  const { locale, page, paths, t, c } = useSite();
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const other = locale === "fr" ? "en" : "fr";

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* stockage refusé : le choix vaut pour cette visite */
    }
  };

  const link = (key: PageKey, onClick?: () => void) => (
    <NavLink to={paths[key]} end className={({ isActive }) => (isActive ? "is-active" : undefined)} onClick={onClick}>
      {t.nav[key]}
    </NavLink>
  );
  const closeLabel = locale === "fr" ? "Fermer le menu" : "Close menu";

  return (
    <>
      <header className={`lx-header ${sticky ? "is-sticky" : ""}`}>
        <nav className="lx-container lx-nav" aria-label={t.ui.menu}>
          <Link to={paths.home} className="lx-logo ac-brand">
            {c.author.name}
          </Link>
          <div className="lx-nav-right">
            <ul className="lx-nav-links">
              {PAGE_KEYS.map((key) => (
                <li key={key}>{link(key)}</li>
              ))}
            </ul>
            <Link to={PATHS[other][page ?? "home"]} className="lx-icon-btn lx-lang" hrefLang={other} aria-label={t.ui.otherLanguage}>
              {other.toUpperCase()}
            </Link>
            <button type="button" className="lx-icon-btn" onClick={toggleTheme} aria-label={t.ui.theme}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button type="button" className="lx-burger" aria-label={t.ui.menu} aria-expanded={open} onClick={() => setOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <>
          <button type="button" className="lx-backdrop" aria-label={closeLabel} onClick={() => setOpen(false)} />
          <aside className="lx-drawer is-open">
            <div className="lx-drawer-head">
              <strong>{c.author.name}</strong>
              <button type="button" className="lx-drawer-close" aria-label={closeLabel} autoFocus onClick={() => setOpen(false)}>
                <X size={26} />
              </button>
            </div>
            <ul>
              {PAGE_KEYS.map((key) => (
                <li key={key}>{link(key, () => setOpen(false))}</li>
              ))}
            </ul>
          </aside>
        </>
      )}

      <nav className="lx-tabbar" aria-label={t.ui.menu}>
        {TABS.map(({ key, icon: Icon }) => (
          <NavLink key={key} to={paths[key]} end className={({ isActive }) => (isActive ? "is-active" : undefined)}>
            <Icon size={20} />
            <span>{t.nav[key]}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
