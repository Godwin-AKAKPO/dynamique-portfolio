// Lit content/ (YAML, Markdown, BibTeX) et génère src/generated/content.json.
// Lancé automatiquement avant `npm run dev` et `npm run build`.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { parse as parseBibtex } from "@retorquere/bibtex-parser";
import matter from "gray-matter";
import YAML from "yaml";

const read = (path) => readFileSync(`content/${path}`, "utf8");
const iso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));
const norm = (s = "") => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

const TYPES = ["journal", "conference", "chapter", "preprint", "poster"];
const BY_ENTRY = {
  article: "journal",
  inproceedings: "conference",
  conference: "conference",
  proceedings: "conference",
  incollection: "chapter",
  inbook: "chapter",
  book: "chapter",
};

function publications(bibtexName) {
  const [last, first] = bibtexName.split(",").map(norm);
  return parseBibtex(read("shared/publications.bib"))
    .entries.map((e) => {
      const f = (k) => (typeof e.fields[k] === "string" ? e.fields[k] : "");
      return {
        key: e.key,
        type: TYPES.includes(f("pubtype")) ? f("pubtype") : (BY_ENTRY[e.type] ?? "preprint"),
        title: f("title"),
        authors: (e.fields.author ?? []).map((a) => ({
          name: [a.firstName, a.lastName].filter(Boolean).join(" "),
          isOwner: norm(a.lastName) === last && norm(a.firstName) === first,
        })),
        venue: f("journal") || f("booktitle") || f("publisher") || f("howpublished"),
        year: f("year"),
        details: [f("volume") && `vol. ${f("volume")}`, f("number") && `n° ${f("number")}`, f("pages") && `pp. ${f("pages")}`]
          .filter(Boolean)
          .join(", "),
        links: { pdf: f("url_pdf"), code: f("url_code"), slides: f("url_slides"), doi: f("doi") && `https://doi.org/${f("doi")}` },
        bibtex: e.input,
      };
    })
    .sort((a, b) => b.year.localeCompare(a.year));
}

function localeContent(locale) {
  const page = (name) => {
    const { data, content } = matter(read(`pages/${locale}/${name}.md`));
    return { ...data, body: content.trim() };
  };
  return {
    author: YAML.parse(read(`author/${locale}.yaml`)),
    research: page("research"),
    teaching: page("teaching"),
    supervision: page("supervision"),
    activities: page("activities"),
    contact: page("contact"),
    news: readdirSync(`content/news/${locale}`)
      .filter((f) => f.endsWith(".md"))
      .map((f) => ({ slug: f.slice(0, -3), ...matter(read(`news/${locale}/${f}`)).data }))
      .map((n) => ({ ...n, date: iso(n.date) }))
      .sort((a, b) => b.date.localeCompare(a.date)),
  };
}

const fr = localeContent("fr");
const content = {
  fr,
  en: localeContent("en"),
  publications: publications(fr.author.bibtexName),
  events: YAML.parse(read("shared/events.yaml"))
    .map((e) => ({ ...e, date: iso(e.date) }))
    .sort((a, b) => b.date.localeCompare(a.date)),
  projects: YAML.parse(read("shared/projects.yaml")),
};

mkdirSync("src/generated", { recursive: true });
mkdirSync("public/uploads", { recursive: true });
writeFileSync("src/generated/content.json", JSON.stringify(content));
copyFileSync("content/shared/publications.bib", "public/uploads/publications.bib");

// Application installable : le nom affiché sous l'icône vient du profil.
const { name, role } = fr.author;
const icon = (file, sizes, purpose) => ({ src: `/icons/${file}`, sizes, type: "image/png", purpose });
writeFileSync(
  "public/manifest.webmanifest",
  JSON.stringify({
    id: "/",
    name,
    short_name: name,
    description: role,
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07110e",
    theme_color: "#f7faf7",
    icons: [
      icon("icon-192.png", "192x192", "any"),
      icon("icon-512.png", "512x512", "any"),
      icon("icon-maskable-512.png", "512x512", "maskable"),
    ],
  }),
);
console.log(`Contenu prêt : ${content.publications.length} publications, ${content.events.length} communications.`);
