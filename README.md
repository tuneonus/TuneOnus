# TuneOnus

One repository for the TuneOnus websites and backend. Each app is its own
project with its own `package.json`. The Next.js apps are each their own Vercel
project that points at its folder through Vercel's **Root Directory** setting.

| Folder | What | Deploy |
| --- | --- | --- |
| `apps/web` | www.tuneonus.com (main website, Next.js) | Vercel, Root Directory `apps/web` |
| `apps/ai` | ai.tuneonus.com (TuneOnus AI products hub, Next.js) | Vercel, Root Directory `apps/ai` |
| `services/api` | api.tuneonus.com (Express + Neon Postgres backend) | Render, Root Directory `services/api` |
| `apps/dashboard` | Planned: internal dashboard (not created yet) | - |
| `packages/shared` | Planned: code shared between apps (not created yet) | - |

`services/api` was brought in from the old `tuneonus-api` repo with its git
history kept (`git subtree`).

## Working on a project

```bash
cd apps/web   # or apps/ai, or services/api
npm install
npm run dev
```

## Working on an app

```bash
cd apps/web   # or apps/ai
npm install
npm run dev
```

## Environment variables

- `apps/web`: see `apps/web/.env.example` (`NEXT_PUBLIC_WHATSAPP_NUMBER`, plus
  `NEXT_PUBLIC_API_URL` for the contact form). Set them in the www Vercel project.
- `apps/ai`: none yet.
- `services/api`: see `services/api/.env.example` (`PORT`, `DATABASE_URL`). Never commit `.env` files.

## Adding an AI product to the hub

Add an entry to `products` in `apps/ai/src/lib/site.ts` and bump `lastUpdated`.
