import { useLocation } from "react-router-dom";
import { content, messages, type Locale } from "./content";

export const PAGE_KEYS = ["home", "research", "publications", "teaching", "supervision", "activities", "contact"] as const;
export type PageKey = (typeof PAGE_KEYS)[number];

// Français à la racine, anglais sous /en.
export const PATHS: Record<Locale, Record<PageKey, string>> = {
  fr: {
    home: "/",
    research: "/recherche",
    publications: "/publications",
    teaching: "/enseignement",
    supervision: "/encadrement",
    activities: "/activites",
    contact: "/contact",
  },
  en: {
    home: "/en",
    research: "/en/research",
    publications: "/en/publications",
    teaching: "/en/teaching",
    supervision: "/en/supervision",
    activities: "/en/activities",
    contact: "/en/contact",
  },
};

// Langue et page courantes, déduites de l'adresse.
export function useSite() {
  const pathname = useLocation().pathname.replace(/\/+$/, "") || "/";
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
  const page = PAGE_KEYS.find((k) => PATHS[locale][k] === pathname);
  return { locale, page, paths: PATHS[locale], t: messages[locale], c: content[locale] };
}
