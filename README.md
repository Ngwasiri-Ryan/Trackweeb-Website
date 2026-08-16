# Trackweeb Site

Public tracking website — env-driven branding via `VITE_*` vars (see [../BRANDING.md](../BRANDING.md)).

## Development

```sh
npm install
npm run dev    # http://localhost:5175
```

Copy `.env.example` to `.env` and set Supabase keys plus brand variables.

## Branding

All visible names, support email, SEO, sitemap, and emails read from `.env`. Change `VITE_APP_NAME` and related vars per client, then rebuild.
