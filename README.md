# Aditya Raj Singh — Portfolio

Personal portfolio website built with **Astro 5 + Tailwind CSS 4**, dark-mode-first, zero client-side
framework JS. Content is merged from both resume variations (`Resume_adi19Aug.pdf` +
`Resume_medianet.pdf`) per the spec in `PORTFOLIO_BUILD_SPEC.md`.

## Commands

| Command           | Action                                    |
| ----------------- | ----------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start dev server at `localhost:4321`      |
| `npm run build`   | Build the production site to `./dist/`    |
| `npm run preview` | Preview the production build locally      |
| `npm run check`   | Type-check `.astro` files with astro check |

## Editing content

**All personal content lives in one file: [`src/data/profile.ts`](src/data/profile.ts)** — name,
tagline, experience bullets, education, skills, timeline milestones, social links, GitHub/LeetCode
handles. Edit it and the whole site updates. No personal content is hardcoded inside components.

**Projects** live in [`src/content/projects/*.md`](src/content/projects) with a typed schema
(`src/content.config.ts`): `title`, `tag`, `summary`, `stack[]`, `website`, `github`, `order`,
`highlights[]`. Add a `.md` file and it appears in the Featured Projects grid automatically.

### Resume link

The Resume buttons point to the Google Drive file specified by the user
(`site.resumeDriveViewer` in `profile.ts`). To serve a PDF from this site instead, drop it in
`public/resume.pdf` and change the links to `/resume.pdf`.

### Re-theme

One accent color drives the whole palette — change `--color-accent-*` in `src/styles/global.css`.

### OG image

`public/og-image.png` (1200×630) was rendered from `scripts/og-image.html`. To regenerate after
edits, open that file in Chrome and screenshot at 1200×630, or use Chrome headless:

```bash
chrome --headless --window-size=1200,630 --screenshot=public/og-image.png scripts/og-image.html
```

## LeetCode stats

Fetched **at build time** from `leetcode-stats-api.herokuapp.com` inside
`src/components/GitHubCalendar.astro` (with an 8s timeout + graceful fallback). Deploys rebuild →
stats refresh. If the API is down, a styled fallback card with a profile link renders instead.

## Deploying

Static output (`output: 'static'`) — works on Vercel, Netlify, Cloudflare Pages, GitHub Pages.

1. Push this folder to a Git repo.
2. Import it in Vercel/Netlify — framework preset **Astro**, build command `npm run build`,
   output directory `dist`.
3. After the domain is final, update `site` in `astro.config.mjs`, `site.url` in
   `src/data/profile.ts`, and `public/robots.txt` so the sitemap/canonical/OG URLs are correct.

## Structure

```
src/
├── components/     # one component per section (+ shared SocialLinks/SectionHeading)
├── content/
│   └── projects/   # typed markdown content collection
├── data/
│   └── profile.ts  # ← single source of truth for all personal content
├── layouts/
│   └── BaseLayout.astro  # SEO, JSON-LD, no-flash theme script, fonts
├── pages/
│   ├── index.astro
│   └── 404.astro
└── styles/
    └── global.css  # Tailwind v4 theme tokens + base styles
```
