# Servify

| Folder    | What it is                                                     | Tech                |
|-----------|----------------------------------------------------------------|---------------------|
| `client/` | Hiring website + provider portal (`/pro`) for doctors, workers, nutritionists | React (Vite)        |
| `admin/`  | Admin panel: provider KYC approvals, users, orders             | React (Vite)        |
| `app/`    | Client mobile app                                              | React Native (Expo) |
| `server/` | Backend API for website, admin and app                         | Node.js (Express)   |

## client/src
```
modules/        doctor · worker · nutritionist  (config + seed data per service)
pages/          Home, Explore, ProviderProfile, Login, dashboard/*  (client side)
portal/         provider side: Join, Onboarding (5 steps), Pro dashboard, requests/chat,
                orders, earnings, reviews, profile editor, settings
components/     ui, layout, provider, chat, orders, assistant
context/        AppContext (saved, chats, offers, orders, provider account — demo state)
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

## Provider flow (demo, front end only)
/pro/join → create account → /pro/onboarding (basic, professional, services, KYC & payout, review)
→ submit (pending admin approval; "Demo: approve now" until the admin panel exists)
→ profile goes live on /doctors, /home-help or /nutrition → requests, offers, orders, reviews in /pro.
