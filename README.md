# Template 2 : Dynamique

Portfolio académique bilingue (FR à la racine, EN sous `/en`), en React et Vite. Design vert à cartes, avec les mêmes rubriques que les deux autres templates.
**Le profil et les contenus sont fictifs.** Voir `docs/GUIDE-CONTENU.md` pour les remplacer.

```bash
npm install
npm run dev      # http://localhost:8081
npm run build    # génère dist/
```

`scripts/build-content.mjs` transforme `content/` en `src/generated/content.json` avant chaque `dev` ou `build` : relancer `npm run dev` après une modification du contenu.

## Application installable

Le site peut être ajouté à l'écran d'accueil et s'ouvre alors en plein écran. `public/manifest.webmanifest` est généré avec le nom du profil ; les icônes sont dans `public/icons/`. Une connexion reste nécessaire : il n'y a pas de mode hors ligne.

Vercel : importer le projet, préréglage Vite, aucune variable à définir.
