# Laravel Guia - Web Divulgativa

Web divulgativa sobre Laravel, el seu ecosistema i bones pràctiques. Conté guia documental, receptes pràctiques, projectes tipus i un quiz interactiu.

## Tecnologies

- **React 18** amb Vite
- **React Router 6** (SPA real)
- Contingut carregat des de fitxers JSON locals
- Estat amb `useState` i `useEffect`

## Estructura del projecte

```
laravel-guia-web/
├── public/
│   └── laravel-icon.svg
├── src/
│   ├── components/
│   │   └── Layout.jsx
│   ├── data/
│   │   ├── guides.json      # Temes de la guia
│   │   ├── recipes.json     # Receptes del cookbook
│   │   ├── projects.json   # Projectes tipus
│   │   └── quiz.json       # Preguntes del quiz
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── GuiaList.jsx
│   │   ├── GuiaDetail.jsx
│   │   ├── ReceptesList.jsx
│   │   ├── ReceptaDetail.jsx
│   │   ├── ProjectesList.jsx
│   │   ├── ProjecteDetail.jsx
│   │   └── Quiz.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── netlify.toml
```

## Instal·lació

```bash
# Clonar el repositori
git clone https://github.com/TU_USUARI/laravel-guia-web.git
cd laravel-guia-web

# Instal·lar dependències
npm install

# Iniciar servidor de desenvolupament
npm run dev
```

## Scripts disponibles

| Comando | Descripció |
|---------|------------|
| `npm run dev` | Inicia el servidor de desenvolupament (Vite) |
| `npm run build` | Genera la build de producció |
| `npm run preview` | Previsualitza la build localment |

## Contingut

- **Home**: Presentació de Laravel i enllaços als apartats
- **Guia**: 10 temes (Routing, MVC, Controllers, Blade, Eloquent, Migrations, Middleware, Validation, API, Auth)
- **Receptes**: 8 receptes amb tags, filtre i cerca
- **Projectes**: 5 projectes tipus amb objectiu, mòduls i stack
- **Quiz**: 10 preguntes amb resultat final i opció de reintentar

## Deploy a Netlify

1. Vincula el repositori de GitHub a Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. La configuració `netlify.toml` inclou les redireccions per SPA

## Requisits

- Node.js 18+
- npm o yarn
