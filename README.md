# Sri Gurukula International Residential School: Website Rebuild

A complete mirror of the school's current website plus a new, modern Next.js site
built from it.

## What is here

```
sri gurukula/
├── DESIGN.md        Design direction, reference lock and decision ledger
├── mirror/          Full scrape of the old site (source material)
│   ├── ANALYSIS.md      Site analysis: sitemap, stack, media, content notes
│   ├── pages/           23 rendered HTML pages
│   ├── media/           137 original media files (images + 4 videos, 442 MB)
│   ├── assets/          24 theme/plugin JS assets
│   ├── api/             WordPress REST JSON (pages, posts, media, routes)
│   ├── content/         Per-page extracted text, headings and image refs (Markdown)
│   ├── crawl.mjs        Polite, resumable crawler
│   ├── extract.mjs      Content extractor
│   └── manifest.json    Every URL fetched, with status and byte size
├── web/             The new site (Next.js 16, React 19, Tailwind 4)
│   ├── app/             Routes: /, /about, /academics, /residential, /beyond,
│   │                    /admissions, /gallery, /contact
│   ├── components/      Header, footer, enquiry form, shared UI
│   ├── lib/site.ts      All school content in one typed data file
│   └── public/images/   Curated real photos, logo and icons from the mirror
└── qa/              Visual QA harness
    ├── check.mjs        Screenshots + overflow/console/broken-image checks
    └── shots/           Captured screenshots at 375/768/1440
```

## Deploy (GitHub → Vercel in ~2 minutes)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Prajwal8296/sri-gurukula-website&env=ADMIN_PASSWORD,SESSION_SECRET,RESEND_API_KEY,ENQUIRY_NOTIFY_TO&project-name=sri-gurukula-website)

Click the button, sign in with GitHub, fill the env values when prompted, deploy.
Note: Vercel's disk is ephemeral, so dashboard data/uploads won't persist across
redeploys there — see [DEPLOYMENT.md](DEPLOYMENT.md) for the long-running-server
setup used for the live domain.

## Run the new site

```bash
cd web
npm install
npm run dev        # development, Turbopack
npm run build      # production build
npm run start -- -p 3100
```

### Admin dashboard

The site includes a password-protected dashboard at `/admin` for uploading media
and editing site details.

```bash
cd web
cp .env.example .env.local   # then set ADMIN_PASSWORD and SESSION_SECRET
npm run build && npm run start -- -p 3100
# open http://localhost:3100/admin
```

- `ADMIN_PASSWORD`: the dashboard password (one shared password).
- `SESSION_SECRET`: random signing key for the session cookie (`openssl rand -hex 32`).
- Editable content lives in `web/data/` (`site.json`, `media.json`); uploads in `web/public/uploads/`.
- **Backup**: copy `data/` and `public/uploads/` (or download the JSON files from Admin → Settings).
- **Updating the code**: `git pull` never touches `data/` or `public/uploads/` (untracked).
- The admin needs the app running as a server (`next start`); a purely static export would not support uploads.

## Source facts

- Old site: WordPress + Elementor/ElementsKit, 11 pages + 12 posts, no meta descriptions.
- School: established 2008, CBSE Affiliation No. 831045, Davangere, Karnataka,
  day school classes I-X, residential classes IV-X, 1:15 teacher-student ratio.
- Contact kept from the old site: +91 73386 04512 / +91 73386 04513,
  gurukula.secretary@gmail.com.

## QA

With the server running on port 3100:

```bash
cd qa
npm install
node check.mjs                 # responsive matrix, axe gate, link crawl, form check,
                               # gallery integrity, screenshot baselines
node check.mjs --save-baseline  # refresh screenshot baselines after intended changes
node audit.mjs                 # axe WCAG 2.2 AA report per route
node verify-nav.mjs            # drawer, dropdowns, keyboard, sticky section sidebar
node verify-media.mjs          # video click-to-play, gallery filters and lightbox
node verify-fixes.mjs          # nav toggles, form feedback, clipboard fallback
node curate-media.mjs          # regenerate web/lib/gallery.ts from mirror/media
node encode-videos.mjs         # re-encode films with ffmpeg (asserts size/duration budgets)
```

All 8 routes pass at 375/768/1024/1440 px with no horizontal overflow, console errors
or broken images, and axe reports 0 WCAG A/AA violations.

## Notes for the next step

- The enquiry forms open the visitor's email app with details pre-filled, addressed
  to the school. To collect submissions server-side, connect a form service or an
  API route (e.g. Formspree, Resend) in `web/components/enquiry-form.tsx`.
- The old site's four videos are in `mirror/media/` if they should be added.
- Replace the placeholder LinkedIn/socials, fees and calendar details with real
  information from the school office.
