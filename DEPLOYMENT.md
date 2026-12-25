# Deployment Guide — Sri Gurukula Website

This repository is the complete website (Next.js 16, React 19, Tailwind 4).
It includes a password-protected admin dashboard (`/admin`) for media uploads,
news posts, enquiries and site content.

> **Important:** the dashboard needs a running Node server. Purely static
> hosting (GitHub Pages, static export) will serve the public pages but the
> admin, uploads and enquiry form will **not** work there.

## Environment variables

Set these on every deployment (see `.env.example`):

| Variable | Required | Purpose |
|---|---|---|
| `ADMIN_PASSWORD` | yes | Admin sign-in password (username is `admin`) |
| `SESSION_SECRET` | yes | Signs the admin session cookie. Generate: `openssl rand -hex 32` |
| `RESEND_API_KEY` | optional | Enables enquiry email notifications |
| `ENQUIRY_NOTIFY_TO` | optional | Office email that receives enquiry notifications |
| `ENQUIRY_FROM` | optional | Sender address (must be on a verified Resend domain) |
| `DATA_DIR` | optional | Where `site.json` / `media.json` / `posts.json` / `enquiries.json` live (default `./data`) |
| `UPLOAD_DIR` | optional | Where uploaded files live (default `./public/uploads`) |

## Option A — GitHub + Vercel (fastest preview)

1. Push this repo to GitHub (it is already a git repo; add your remote and `git push`).
2. In Vercel: **Add New → Project → Import** the GitHub repo.
3. Framework preset: Next.js. Build command `npm run build`, output default.
4. Add the environment variables above in Project Settings → Environment Variables.
5. Deploy. `/admin` works, but see the storage caveat below.

**Storage caveat on Vercel/serverless:** `data/` and `public/uploads/` live on
ephemeral disk — uploads and edits can be lost when instances recycle or on
redeploy. Fine for a preview; for the live school site use Option B, or move
storage to an external service later.

## Option B — Long-running server (recommended for the live site)

Works on Render, Railway, a VPS, or the school’s own machine.

```bash
git clone <your-repo-url> sri-gurukula-website
cd sri-gurukula-website
npm ci
cp .env.example .env.local   # fill in ADMIN_PASSWORD, SESSION_SECRET, (optional) Resend keys
npm run build
npm run start -- -p 3100
```

- Put `DATA_DIR` and `UPLOAD_DIR` on a persistent disk/volume if your host offers one.
- Run behind HTTPS (host proxy or reverse proxy, e.g. Caddy/Nginx) so cookies are secure.
- Back up `data/` + `public/uploads/` regularly (Admin → Settings also offers JSON downloads).

## Option C — GitHub Pages static snapshot (public pages only)

GitHub Pages cannot run the dashboard/API, but it can host a static snapshot
of the public pages 24×7 with no server of your own:

1. Run `./scripts/publish-pages.sh` (builds a static export in a scratch copy
   and pushes it to the `gh-pages` branch).
2. Once, in the GitHub repo: **Settings → Pages → Source: Deploy from a branch
   → `gh-pages` / (root) → Save**.
3. Site goes live at `https://<user>.github.io/<repo>/` within a minute.

Limitations: admin dashboard, enquiry form backend, uploads and analytics do
not work on Pages (the form falls back to email/call options); gallery/news
category filters show “All”; content updates need a re-run of the script.
Use this for a public preview — keep Option B for the live school site.

## Option D — Static export (not supported)

`next export` outputs are not used in this project because the dashboard needs
server routes (`/api/admin/*`, `/admin/*`). Don’t deploy it this way.

## Going live on your own domain

1. Add the domain in your host (Vercel/Railway/Render/VPS panel).
2. At your registrar/DNS, add the record the host gives you (usually an `A`,
   `AAAA` or `CNAME` record) pointing to the host.
3. Wait for DNS + certificate provisioning (host dependent, often minutes).
4. Set `ENQUIRY_NOTIFY_TO` to the office email and verify a sending domain in
   Resend (resend.com/domains), then set `ENQUIRY_FROM` to an address on it.

## Day-to-day updates

- Code: `git pull`, `npm ci`, `npm run build`, restart the server.
  `data/` and `public/uploads/` are git-ignored and survive updates.
- Content/media: use `/admin` — no redeploy needed.

## CI

`.github/workflows/ci.yml` runs the TypeScript unit tests and a production
build on every push/PR.
