# Template 2 : Dynamique

Portfolio académique bilingue (FR à la racine, EN sous `/en`), en React et Vite. Design vert à cartes, avec les mêmes rubriques que les deux autres templates.
**Le profil et les contenus sont fictifs.** Voir `docs/GUIDE-CONTENU.md` pour les remplacer.

```bash
npm install
npm run dev      # http://localhost:8081
npm run build    # génère dist/
```

`scripts/build-content.mjs` transforme `content/` en `src/generated/content.json` avant chaque `dev` ou `build` : relancer `npm run dev` après une modification du contenu.

Vercel : importer le projet, préréglage Vite, aucune variable à définir.
