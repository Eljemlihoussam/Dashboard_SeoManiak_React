# Dashboard utilisateurs (React)

Mini-dashboard **utilisateurs** avec :
- **Affichage**: tableau + statistiques (total, admins, éditeurs, actifs)
- **Formulaire**: ajout / édition via une modale
- **Actions**: modifier / supprimer
- **Recherche / filtres / tri**
- **Persistance**: données sauvegardées dans `localStorage`

## Stack
- **React** (Vite)
- **ESLint**
- **Aucun backend** (données locales)

## Lancement

```bash
npm install
npm run dev
```

Puis ouvre l’URL affichée (ex: `http://localhost:5175/`).  
Si un port est déjà pris, Vite en choisit un autre automatiquement.

## Build production

```bash
npm run build
npm run preview
```

## “Routes”
- **Une seule page**: `/` (pas de React Router dans ce projet).

## Structure

```text
App_Demo/
  index.html
  src/
    main.jsx              # point d’entrée React
    App.jsx               # page dashboard + orchestration UI
    components/
      Filters.jsx
      StatCard.jsx
      UserForm.jsx
      UserTable.jsx
    hooks/
      useUsers.js         # CRUD + filtres/tri + stats + persistance
    services/
      initialData.js      # dataset initial + roles
    utils/
      helpers.js          # formatDate
    styles/
      global.css
```

## Notes
- Les utilisateurs sont stockés dans le navigateur : clé `dashboard_users` dans `localStorage`.
