# TuneOnus

One repository for the TuneOnus websites. Each app is its own Next.js project
with its own `package.json`, and each one is its own Vercel project that points
at its folder through Vercel's **Root Directory** setting.

| Folder | Site | Vercel Root Directory |
| --- | --- | --- |
| `apps/web` | www.tuneonus.com (main website) | `apps/web` |
| `apps/ai` | ai.tuneonus.com (TuneOnus AI products hub) | `apps/ai` |

The API lives in its own repository (`tuneonus-api`, api.tuneonus.com).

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

## Adding an AI product to the hub

Add an entry to `products` in `apps/ai/src/lib/site.ts` and bump `lastUpdated`.
