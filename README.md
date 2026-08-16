# Trackweeb Site

Public tracking website — env-driven branding via `VITE_*` vars (see [../BRANDING.md](../BRANDING.md)).

## Development

```sh
npm install
npm run dev    # http://localhost:5175
```

Copy `.env.example` to `.env` and set Supabase keys plus brand variables.

## Deploy on Vercel

1. Import the repo and set **Framework Preset** to **TanStack Start** (or Other — Nitro auto-detects via `VERCEL=1`).
2. Build command: `npm run build` (default).
3. Do **not** set Output Directory to `dist` — Nitro emits `.vercel/output` when `VERCEL=1`.
4. Add environment variables from `.env.example` (all `VITE_*` brand vars, Supabase keys, and server vars `APP_NAME`, `RESEND_*`, `SUPPORT_EMAIL`).


All visible names, support email, SEO, sitemap, and emails read from `.env`. Change `VITE_APP_NAME` and related vars per client, then rebuild.
