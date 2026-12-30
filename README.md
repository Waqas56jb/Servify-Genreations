# Servify

| Folder    | What it is                                                     | Tech                |
|-----------|----------------------------------------------------------------|---------------------|
| `client/` | Client website: browse, hire, chat & negotiate, orders, payments | React (Vite)        |
| `admin/`  | Admin panel: provider KYC approvals, users, orders             | React (Vite)        |
| `app/`    | Client mobile app                                              | React Native (Expo) |
| `server/` | Backend API for website, admin and app                         | Node.js (Express)   |

## client/src
```
modules/        doctor · worker · nutritionist  (config + seed data per service)
pages/          Home, Explore, ProviderProfile, Login, dashboard/*
components/     ui, layout, provider, chat, orders, assistant
context/        AppContext (saved, chats, offers, orders — demo state)
data/           providers + demo seed
utils/          formatting, AI assistant matcher
styles/         design tokens + per-area CSS
```

## Run & deploy
```
cd client && npm install && npm run dev
cd client && npx vercel deploy --prod --global-config C:\Users\rumes\.vercel-waqas
```
Live: https://servifygenerations.org
