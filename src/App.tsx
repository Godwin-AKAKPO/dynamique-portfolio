import { useEffect, type ComponentType } from "react";
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Preloader } from "@/components/Preloader";
import { PageBanner } from "@/components/ui";
import { PAGE_KEYS, PATHS, useSite, type PageKey } from "@/lib/routes";
import { ActivitiesPage } from "@/pages/ActivitiesPage";
import { ContactPage } from "@/pages/ContactPage";
import { HomePage } from "@/pages/HomePage";
import { SupervisionPage, TeachingPage } from "@/pages/OutlinePage";
import { PublicationsPage } from "@/pages/PublicationsPage";
import { ResearchPage } from "@/pages/ResearchPage";

const PAGES: Record<PageKey, ComponentType> = {
  home: HomePage,
  research: ResearchPage,
  publications: PublicationsPage,
  teaching: TeachingPage,
  supervision: SupervisionPage,
  activities: ActivitiesPage,
  contact: ContactPage,
};

function Layout() {
  const { locale, page, t, c } = useSite();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = !page || page === "home" ? `${c.author.name} — ${t.siteTitleSuffix}` : `${t.nav[page]} | ${c.author.name}`;
  }, [locale, page, t, c]);

  return (
    <>
      <a href="#contenu" className="ac-skip">
        {t.ui.skip}
      </a>
      <Preloader name={c.author.name} />
      <Navbar />
      <main id="contenu">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  const { locale, paths } = useSite();
  return (
    <>
      <PageBanner title={locale === "fr" ? "Page introuvable" : "Page not found"} />
      <section className="lx-section lx-section-follow ac-center">
        <Link className="lx-hire" to={paths.home}>
          {locale === "fr" ? "Retour à l'accueil" : "Back to home"}
        </Link>
      </section>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {(["fr", "en"] as const).flatMap((l) =>
            PAGE_KEYS.map((key) => {
              const Page = PAGES[key];
              return <Route key={l + key} path={PATHS[l][key]} element={<Page key={l + key} />} />;
            }),
          )}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
