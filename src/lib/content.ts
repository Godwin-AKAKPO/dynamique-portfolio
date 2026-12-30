import raw from "@/generated/content.json";
import fr from "../../messages/fr.json";
import en from "../../messages/en.json";

export type Locale = "fr" | "en";
export type Localized = string | { fr: string; en: string };
export type PubType = "journal" | "conference" | "chapter" | "preprint" | "poster";

export type Publication = {
  key: string;
  type: PubType;
  title: string;
  authors: { name: string; isOwner: boolean }[];
  venue: string;
  year: string;
  details: string;
  links: { pdf: string; code: string; slides: string; doi: string };
  bibtex: string;
};

type Page = { title: string; body: string };
type LocaleContent = {
  author: {
    name: string;
    photo?: string;
    role: string;
    tagline: string;
    affiliations: { name: string }[];
    links: { type: string; label: string; url: string }[];
    cvUpdated: string;
    bio: string;
    education: { degree: string; institution: string; start: string; end: string; summary?: string; url?: string }[];
    awards: { title: string; awarder: string; date: string; summary?: string }[];
  };
  research: Page & {
    keywords: string[];
    thesisTitle: string;
    question: string;
    supervisors: string;
    laboratory: string;
    doctoralSchool: string;
    cotutelle: string;
    progress: string;
  };
  teaching: Page;
  supervision: Page;
  activities: Page;
  contact: Page & { address: string[]; email: string };
  news: { slug: string; title: string; date: string; summary: string; publication?: string }[];
};

export const content = raw as unknown as Record<Locale, LocaleContent> & {
  publications: Publication[];
  events: {
    title: Localized;
    date: string;
    event: Localized;
    location: string;
    type: "oral" | "poster" | "seminar" | "school";
    summary?: Localized;
    slides?: string;
  }[];
  projects: { title: Localized; summary: Localized; url?: string }[];
};

export const messages: Record<Locale, typeof fr> = { fr, en };

export const pick = (v: Localized | undefined, l: Locale) => (v === undefined ? "" : typeof v === "string" ? v : v[l]);

export const formatDate = (l: Locale, iso: string, opts: Intl.DateTimeFormatOptions = { dateStyle: "long" }) =>
  new Intl.DateTimeFormat(l === "fr" ? "fr-FR" : "en-US", { timeZone: "UTC", ...opts }).format(new Date(iso));
