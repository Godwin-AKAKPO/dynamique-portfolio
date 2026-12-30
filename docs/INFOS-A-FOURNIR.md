# Informations à fournir pour remplacer les données de test

Le site affiche aujourd’hui un **profil entièrement fictif**, créé pour voir la mise en page avec du contenu :

- **Léa Fontaine**, doctorante en intelligence artificielle
- **Université de Valclaire**, Laboratoire Documents et Modèles (LDM)
- adresses en `@valclaire.example` et liens vers `example.com`

Rien de ce profil n’est réel. Ce document liste **tout ce qu’il faut recueillir** pour le remplacer. Tant qu’une ligne n’est pas fournie, on laisse le texte de test ou on retire la ligne : on n’invente pas une information manquante.

Le guide technique (quel fichier modifier) est dans [`GUIDE-CONTENU.md`](GUIDE-CONTENU.md). Ici, l’objectif est de savoir **quoi demander**.

Presque tous les textes existent en **français et en anglais**. Les publications, les communications et les projets n’existent qu’**une fois** : le titre d’une publication reste dans sa langue d’origine ; le titre d’un projet ou d’une communication peut être bilingue.

---

## 1. Identité (haut de la page d’accueil)

| Information | À fournir | Exemple de forme attendue |
|---|---|---|
| Nom complet, tel qu’il doit apparaître | oui | Camille Dupont |
| Grade ou fonction | oui, FR et EN | Doctorante en intelligence artificielle / PhD student in artificial intelligence |
| Accroche | oui, FR et EN | Une phrase sur le domaine de recherche |
| Laboratoire | oui | Nom officiel, sigle éventuel |
| Université ou autre tutelle | oui | On peut en indiquer plusieurs |
| E-mail institutionnel | oui | Sert au bouton e-mail et à la page Contact |
| Google Scholar | si le profil existe | URL complète |
| ORCID | si le profil existe | URL `https://orcid.org/…` |
| ResearchGate | si le profil existe | URL complète |
| DBLP | si le profil existe | URL complète |
| LinkedIn | si le profil existe | URL complète |
| GitHub | si le profil existe | URL complète |
| Nom dans le fichier BibTeX | oui | Forme exacte `Nom, Prénom`, identique à celle des publications. C’est ce nom qui est mis en gras dans les listes. |
| Photo | oui | Fichier carré, au moins 800 px de côté. Une seule photo pour les deux langues. Nom du fichier : `me.jpg`. |

Un lien absent se retire. On ne met pas l’adresse de la page d’accueil du service à la place du profil.

## 2. Biographie

Deux ou trois paragraphes, en français **et** en anglais :

- parcours (formation, poste actuel) ;
- thème de recherche, en langage accessible ;
- domaines d’application visés ;
- engagements : enseignement, encadrement, communauté scientifique, vulgarisation.

## 3. Formation

Une entrée par diplôme, du plus récent au plus ancien. Pour chacun :

| Information | À fournir |
|---|---|
| Intitulé du diplôme et spécialité | oui, FR et EN |
| Établissement | oui |
| Année de début | oui |
| Année de fin | oui, ou « en cours » / « ongoing » si le diplôme n’est pas terminé |
| Résumé | oui : intitulé du mémoire ou de la thèse, encadrants |
| Lien vers le document | seulement s’il est public |

## 4. Curriculum vitæ

| Information | À fournir |
|---|---|
| PDF du CV en français | oui, fichier nommé `cv-fr.pdf` |
| PDF du CV en anglais | oui, fichier nommé `cv-en.pdf` |
| Date de mise à jour affichée sur le site | oui, FR et EN (par exemple « mars 2026 » / « March 2026 ») |

La date n’est pas lue dans le PDF : elle est saisie à part, et il faut la changer à chaque nouveau CV.

## 5. Recherche

### Thèse ou recherche en cours

| Information | À fournir |
|---|---|
| Titre | oui, FR et EN |
| Problématique | oui, FR et EN, rédigée pour un lecteur non spécialiste |
| Directeur ou directrice, co-encadrants | oui |
| Laboratoire | oui |
| École doctorale | oui, ou « sans objet » si ce n’est pas une thèse |
| Cotutelle | oui : le nom de l’autre établissement, ou « aucune » |
| État d’avancement | oui : année, ce qui est déjà fait, ce qui est en cours |

### Mots-clés

Quatre à huit expressions courtes, en français et en anglais. Elles s’affichent comme des pastilles sur la page Recherche.

### Projets, collaborations, jeux de données, codes

Une fiche par élément. Pour chacun :

| Information | À fournir |
|---|---|
| Titre | oui, FR et EN si les deux ont un sens |
| Description | oui, quelques lignes, FR et EN |
| Lien | seulement si une page, un dépôt ou un jeu de données est public |

## 6. Publications

La liste vient d’un fichier BibTeX. Pour chaque publication, fournir l’entrée BibTeX, ou les éléments suivants pour qu’elle soit rédigée :

| Information | À fournir |
|---|---|
| Type | article de revue, communication (actes), chapitre, prépublication, ou poster |
| Titre | dans la langue d’origine (il n’est pas traduit) |
| Auteurs | dans l’ordre de la publication, avec le nom de la personne du site écrit exactement comme dans la section 1 |
| Support | nom de la revue, de la conférence, de l’ouvrage ou de l’archive |
| Année | oui |
| Volume, numéro, pages | quand ils existent |
| DOI | quand il existe |
| Lien PDF | seulement si le fichier est librement accessible |
| Lien vers le code | seulement s’il est public |
| Lien vers les slides | seulement s’ils sont publics |
| Résumé | facultatif |

Le bouton « Citer » reprend l’entrée BibTeX telle qu’elle est écrite. Un type sans aucune publication n’apparaît pas.

Les titres sont remis en minuscules à l’affichage, sauf le premier mot. Un nom propre au milieu du titre doit être entouré d’accolades pour garder sa majuscule : `{Valclaire}`.

## 7. Communications et conférences

Distinct des publications : il s’agit des prises de parole, y compris sans article. Une fiche par communication :

| Information | À fournir |
|---|---|
| Titre de l’intervention | oui, FR et EN si les deux ont un sens |
| Date | oui, jour précis (année-mois-jour) |
| Nom de l’événement | oui |
| Ville et pays | oui |
| Type | oral, poster, séminaire, ou école |
| Résumé | quelques lignes, FR et EN |
| Lien vers les slides | seulement s’ils sont publics |

Pour une école ou une conférence suivie **sans** présentation, le préciser dans le résumé.

## 8. Enseignement

Une liste, regroupée par année universitaire (la plus récente d’abord). Pas de tableau. Pour chaque enseignement :

| Information | À fournir |
|---|---|
| Intitulé | oui, FR et EN, en tête de la ligne |
| Type | cours magistral, TD ou TP (en anglais : lecture, tutorial, lab) |
| Niveau | Licence, Master, etc., avec l’année d’études |
| Établissement | oui |
| Année universitaire | par exemple 2025-2026, c’est le titre du groupe |
| Volume horaire | par exemple 24 h |

Et, s’il y en a, les **ressources pédagogiques** publiques : titre, lien, une ligne de description, en français et en anglais.

## 9. Encadrement

Des listes, pas un tableau. Même principe que sur [ratheil.info/encadrements](https://ratheil.info/encadrements/) : un grand groupe par niveau (thèse, master, licence…), puis un sous-groupe par année. Pour chaque mémoire :

| Information | À fournir |
|---|---|
| Sujet | oui, FR et EN, en tête de la ligne |
| Nom de l’étudiant ou de l’étudiante | oui, avec son accord pour être nommé sur un site public |
| Niveau et parcours | Licence, Master, etc. |
| Année | par exemple 2025-2026, c’est le titre du sous-groupe |
| Co-encadrants | noms, ou rien s’il n’y en a pas |
| Statut | en cours, ou soutenu |
| Lien vers le mémoire | seulement s’il est public |

## 10. Actualités

Un texte court par nouvelle. Les trois plus récentes s’affichent sur l’accueil ; toutes s’affichent sur la page Activités. Il n’y a pas de page détaillée par actualité.

| Information | À fournir |
|---|---|
| Titre | oui, FR et EN |
| Date | oui, jour précis |
| Résumé | une ou deux phrases, FR et EN |
| Publication liée | facultatif : la clé BibTeX, si la nouvelle concerne une publication. Le titre renvoie alors vers elle. |

Exemples de sujets : publication acceptée, communication, prix, événement, recrutement.

## 11. Activités et distinctions

### Services à la communauté

Quatre rubriques, en français et en anglais. Écrire « aucun » si la rubrique est vide :

- relecture d’articles (revues et conférences, années) ;
- comités d’organisation ;
- associations ou sociétés savantes ;
- vulgarisation (intitulé, public, date, lieu).

### Prix, bourses, financements

Une fiche par distinction :

| Information | À fournir |
|---|---|
| Intitulé | oui, FR et EN |
| Organisme | oui |
| Date | oui, au moins le mois et l’année |
| Description | une phrase, FR et EN |

## 12. Contact

| Information | À fournir |
|---|---|
| Nom du laboratoire | oui |
| Université | oui |
| Adresse postale (rue) | oui |
| Code postal, ville, pays | oui |
| E-mail affiché | oui, en général le même que dans la section 1 |
| Phrase d’accompagnement | facultative |

Il n’y a pas de formulaire : le visiteur écrit par e-mail.

---

## Hors des pages, mais nécessaire avant la mise en ligne

| Information | Pourquoi |
|---|---|
| Adresse définitive du site (`https://…`) | Liens canoniques, plan du site, partage. La valeur actuelle est un exemple. |
| Photo `me.jpg` | Voir la section 1. |
| `cv-fr.pdf` et `cv-en.pdf` | Voir la section 4. |

Le pied de page indique encore que le site est en construction. Cette phrase se retire au moment de la mise en ligne, quand le contenu réel est en place.

---

## Check-list de collecte

- [ ] Nom, fonction, accroche, laboratoire, université
- [ ] E-mail et liens de profils (seulement ceux qui existent)
- [ ] Nom exact pour les publications (`Nom, Prénom`)
- [ ] Photo carrée
- [ ] Biographie en français et en anglais
- [ ] Chaque diplôme : intitulé, établissement, années, mémoire, encadrants
- [ ] CV PDF français, CV PDF anglais, date de mise à jour
- [ ] Thèse : titre, problématique, encadrants, labo, école doctorale, cotutelle, avancement
- [ ] Mots-clés
- [ ] Projets, jeux de données, codes, avec leurs liens publics
- [ ] Fichier BibTeX ou liste complète des publications
- [ ] Communications : titre, date, événement, lieu, type, slides
- [ ] Enseignements groupés par année, et ressources pédagogiques
- [ ] Encadrements, avec l’accord des personnes nommées
- [ ] Actualités
- [ ] Relectures, comités, associations, vulgarisation
- [ ] Prix et bourses
- [ ] Adresse postale de contact
- [ ] Adresse web définitive du site
