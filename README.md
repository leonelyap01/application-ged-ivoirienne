# GED Archives — Frontend React

Application de Gestion Électronique de Documents (GED), convertie depuis les maquettes HTML
du dossier « Application GED Ivoirienne » en projet **React (JavaScript) + Vite**, fidèle au
pixel près au système de design (Manrope, teal profond #0E5049, corail #E2674C).

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build de production dans dist/
```

## Stack

- **React 19** (JavaScript / JSX, sans TypeScript)
- **Vite 7** — dev server et build
- **react-router-dom 7** — navigation entre les écrans
- Styles fidèles aux maquettes : styles inline convertis + classes d'interaction
  (`src/styles/interactions.css` pour les états hover/focus) + tokens globaux (`src/styles/base.css`)

## Écrans et routes

| Route | Écran |
|---|---|
| `/connexion` | Connexion (identifiants → 2FA → tableau de bord), mot de passe oublié |
| `/tableau-de-bord` | Tableau de bord (KPI, évolution des dépôts, derniers dépôts, alertes) |
| `/recherche` | Recherche (filtres, tri, sélection, export, vue liste/cartes) |
| `/import` | Import unitaire et en lot, file d'attente, fiche d'indexation |
| `/fiche-document` | Fiche document (aperçu PDF, indexation, versions, traçabilité) |
| `/plan-de-classement` | Plan de classement (arborescence, droits d'accès) |
| `/cycle-de-vie` | Cycle de vie (échéances DUA, bordereaux d'élimination) |
| `/workflow` | Workflow de validation (liste de travail, circuit, décisions) |
| `/journal-audit` | Journal d'audit (écriture seule, filtres, exports) |
| `/administration` | Administration (utilisateurs, matrice des droits, référentiels) |
| `/systeme-de-design` | Référentiel du système de design (hors navigation) |

Chaque page conserve la logique de démonstration des maquettes : passez une prop `etat`
au composant pour afficher les états alternatifs (ex. `<TableauDeBord etat="chargement" />` —
valeurs : voir `renderVals()` en tête de chaque page).

## Structure

```
src/
  main.jsx              Point d'entrée
  App.jsx               Routes (react-router)
  components/Layout.jsx Sidebar + layout commun des écrans internes
  pages/                Un composant par écran (données fictives incluses)
  api/client.js         Client HTTP centralisé (prêt pour Spring Boot)
  styles/               base.css (tokens globaux) + interactions.css (hover/focus)
```

## Intégration backend Spring Boot

Le frontend est prêt à consommer une API REST Spring Boot :

1. **En développement** — le proxy Vite est déjà configuré (`vite.config.js`) :
   tout appel à `/api/...` est redirigé vers `http://localhost:8080`.
   Aucun problème de CORS dans ce mode.

2. **Appels API** — utilisez `src/api/client.js` :

   ```js
   import { api } from '../api/client'
   const docs = await api.get('/documents?query=facture')
   ```

   Les données actuellement affichées sont fictives (issues des maquettes) ; remplacez-les
   progressivement par des appels `api.*` au fur et à mesure que les endpoints existent.

3. **CORS côté Spring Boot** (si le front est servi depuis un autre domaine) :

   ```java
   @Configuration
   public class CorsConfig implements WebMvcConfigurer {
     @Override
     public void addCorsMappings(CorsRegistry registry) {
       registry.addMapping("/api/**")
               .allowedOrigins("http://localhost:5173")
               .allowedMethods("GET", "POST", "PUT", "DELETE");
     }
   }
   ```

4. **En production** — deux options :
   - servir le contenu de `dist/` (après `npm run build`) depuis Spring Boot
     (`src/main/resources/static/`), en ajoutant un forward des routes vers `index.html`
     (routing côté client) ;
   - ou déployer le front séparément et définir `VITE_API_URL` au build.

## Déploiement sur Netlify

Le dépôt contient `netlify.toml` : commande `npm run build`, dossier publié `dist`, Node 20.
La règle de redirection `/* → /index.html` (également dans `public/_redirects`) est indispensable :
sans elle, un rafraîchissement sur `/recherche` ou `/plan-de-classement` renverrait une 404 Netlify,
puisque le routage est assuré côté client par React Router.

1. Sur Netlify : *Add new site → Import an existing project* → dépôt GitHub `application-ged-ivoirienne`.
2. Les paramètres de build sont lus depuis `netlify.toml`, rien à saisir.
3. Pour pointer vers l'API Spring Boot, ajouter la variable d'environnement `VITE_API_URL`
   (ex. `https://api.mon-domaine.ci/api`) dans *Site configuration → Environment variables*,
   puis relancer un déploiement. Sans cette variable, le front appelle `/api` en relatif.

Attention : le proxy de développement (`vite.config.js`) ne s'applique qu'à `npm run dev`.
En production, le backend devra autoriser l'origine Netlify dans sa configuration CORS.

## Notes

- La police Manrope est chargée depuis Google Fonts (`index.html`) ; pour un déploiement
  hors-ligne, remplacez par des fichiers de police locaux.
- Les maquettes affichaient un utilisateur différent par écran (persona de démonstration) ;
  l'application utilise un utilisateur unique (KOUAMÉ Adjoua, Archiviste) dans la sidebar —
  à brancher sur la session réelle lors de l'intégration.
- Le badge « 7 » du menu Workflow est statique pour l'instant (`src/components/Layout.jsx`).
- Le cahier des spécifications (`uploads/Cahier_Specifications_GED_v2.pdf`) reste la référence
  fonctionnelle pour l'implémentation des règles métier.
