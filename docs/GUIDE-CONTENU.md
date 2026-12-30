# Guide de contenu : où mettre le contenu réel

Tout le texte factice est repérable par `[À compléter : …]` (FR) / `[To complete: …]` (EN) et `[Exemple fictif]`.
Pour le retrouver : `grep -rn "À compléter\|To complete\|Exemple fictif\|Sample" content`.

Règle générale : les **textes rédigés existent en deux versions** (`fr` et `en`) ; les **publications, communications et projets sont stockés une seule fois** dans `content/shared/`.
Après toute modification : `npm run dev` (aperçu sur http://localhost:8081) puis `npm run build` (doit passer sans erreur).

## Fichiers transverses

| Quoi | Fichier |
|---|---|
| Adresse du site (provisoire `https://example.com`) | rien à configurer dans ce template |
| Libellés du menu, titres de sections, boutons | `messages/fr.json` et `messages/en.json` |
| Ordre et URL des pages | `src/lib/routes.ts` |
| Photo de profil | remplacer `public/images/me.jpg` (≥ 800 px). L'image actuelle est une illustration libre de droits (`docs/CREDITS.md`). Pour afficher les initiales, retirer `photo:` de `content/author/fr.yaml` **et** `en.yaml`. |
| CV PDF | `public/uploads/cv-fr.pdf` et `public/uploads/cv-en.pdf` (garder les noms) |
| Texte du pied de page (« Site en construction… ») | `messages/fr.json` / `en.json` → `ui.footer` |

## Section par section

| # | Section | Où modifier |
|---|---|---|
| 1 | En-tête : nom, titre, laboratoire, accroche, liens, e-mail | `content/author/fr.yaml` **et** `content/author/en.yaml` : `name`, `role`, `affiliations`, `tagline`, `links` (liens à répéter dans les 2 fichiers). Le bouton CV pointe vers les PDF ci-dessus. |
| 2 | À propos (biographie, Markdown) | `bio` dans `author/fr.yaml` / `en.yaml` |
| 3 | Formation | `education` dans `author/*.yaml` : `degree`, `institution`, `start`, `end` (années), `summary` (mémoire, encadrants), `url` facultatif ; affichage du plus récent au plus ancien |
| 4 | Curriculum vitæ | PDF : voir ci-dessus. Date affichée : `cvUpdated` dans `author/*.yaml` (à modifier à la main) |
| 5 | Thèse en cours | `content/pages/fr/research.md` / `en/research.md`, champs d'en-tête : `thesisTitle`, `question`, `supervisors`, `laboratory`, `doctoralSchool`, `cotutelle`, `progress` |
| 5 | Axes de recherche | `keywords` en tête du même fichier |
| 5 | Projets, collaborations, jeux de données, codes | `content/shared/projects.yaml` (une entrée par projet ; `title`/`summary` : texte ou `{fr, en}`) |
| 6 | Publications | `content/shared/publications.bib` (voir ci-dessous) |
| 7 | Communications et conférences | `content/shared/events.yaml` (`type` : oral, poster, seminar, school ; `slides` : lien) |
| 8 | Enseignement | `content/pages/fr/teaching.md` / `en/teaching.md` : une section par année universitaire, puis une liste (intitulé en gras, puis type, niveau, établissement, volume) |
| 9 | Encadrement | `content/pages/fr/supervision.md` / `en/supervision.md` : une section par niveau (master, licence…), une sous-section par année, puis une liste (sujet en gras, puis étudiant, parcours, co-encadrants, statut) |
| 10 | Actualités | un fichier par actualité : `content/news/fr/<nom>.md` et `content/news/en/<nom>.md` (champs `title`, `date` AAAA-MM-JJ, `summary`, et `publication` facultatif : clé BibTeX, le titre devient un lien vers cette publication). Les 3 plus récentes s'affichent sur l'Accueil, toutes sur Activités. Pas de page de détail par actualité. |
| 11 | Services à la communauté | `content/pages/fr/activities.md` / `en/activities.md` |
| 11 | Distinctions, bourses | `awards` dans `author/*.yaml` |
| 12 | Contact | `content/pages/fr/contact.md` / `en/contact.md` (`address`, `email`). Pas de formulaire (aucun service tiers). |

## Publications (BibTeX)

1. Ajouter ou modifier les entrées dans `content/shared/publications.bib` (copie de téléchargement mise à jour automatiquement par `npm run dev` / `npm run build`).
2. Le classement se fait par type BibTeX : `@article` → revue, `@inproceedings` → actes, `@incollection`/`@inbook` → chapitre, `@unpublished`/`@misc` → prépublication. Pour forcer un type (par ex. poster) : `pubtype = {poster}` (valeurs : `journal`, `conference`, `chapter`, `preprint`, `poster`). Les types sans publication ne s'affichent pas.
3. Champs facultatifs : `doi`, `url_pdf`, `url_code`, `url_slides` (boutons affichés sous la référence).
4. Le nom de l'auteure est mis en gras s'il correspond à `bibtexName` (« Nom, Prénom ») dans `author/*.yaml` : écrire son nom de la même façon dans le `.bib`.
5. Le bouton « Citer » affiche l'entrée BibTeX telle qu'écrite dans le fichier.

## Ajouter une langue ou une page
- Libellés : `messages/<langue>.json` ; chemins : `src/lib/routes.ts` ; pages : `src/pages/`, déclarées dans `src/App.tsx`.

## Limites à connaître
- Les titres des publications restent dans leur langue d'origine.
- Le nom de l'auteure dans les listes de publications provient du `.bib` (pas traduit).
- Le site est statique : pas de formulaire d'envoi, pas de recherche plein texte.
