# Portfolio Website — Build Specification for Coding Agent

> **How to use this file:** This is the full spec for building a personal portfolio website.
> The user will also provide their **resume (PDF/DOCX)** in the same session — treat the resume
> as the single source of truth for all personal content (name, education, work experience,
> skills, project descriptions). Where this spec includes sample content below, it is only a
> fallback/reference pulled from the user's public GitHub profile — **always prefer the resume**
> if the two disagree.

---

## 1. Goal

Build a fast, clean, mobile-responsive personal portfolio website for a software developer,
using **Astro.js**. The site should feel modern and professional, load near-instantly, and have
**zero unnecessary clutter** — no bloated animations, no heavy JS frameworks bundled in, no filler
sections. Every section must earn its place.

Primary use case: a recruiter or hiring manager lands on the site, and within 10 seconds
understands who this person is, what they build, and how to reach them.

---

## 2. Tech Stack (required)

- **Framework:** Astro.js (latest stable, v4/v5) — use Astro's static-first, zero-JS-by-default
  architecture. Ship HTML/CSS by default; only hydrate interactive islands where truly needed
  (e.g. theme toggle, mobile nav menu).
- **Styling:** Tailwind CSS (via `@astrojs/tailwind`) for utility-first, small CSS output. No
  component library bloat (no MUI/Bootstrap).
- **Content:** Astro Content Collections (`src/content/`) for projects and (optionally) any
  blog/notes, so content is structured, typed (via `zod` schema), and easy to edit later.
- **Icons:** `astro-icon` or `lucide-astro` (tree-shaken, no icon-font).
- **Fonts:** Self-hosted variable font (e.g. Inter or Geist) via `@fontsource`, `font-display: swap`,
  subset if possible. Avoid pulling multiple font weights unnecessarily.
- **Deployment target:** Vercel or Netlify (static output, `output: 'static'` in `astro.config.mjs`).
- **Package manager:** pnpm preferred (fallback npm).
- **No unnecessary dependencies.** Before adding any npm package, ask: "does Astro or plain
  CSS/JS already do this?" Prefer zero-dependency solutions.

---

## 3. Design Principles

- **Speed first.** Target Lighthouse scores of 95+ on Performance, Accessibility, Best Practices,
  and SEO (mobile). Ship minimal JS — ideally under ~30KB JS total for the whole site.
- **Dark mode by default**, with a light/dark toggle (persisted via `localStorage`, no flash of
  wrong theme — inline blocking script in `<head>`).
- **Typography-led, minimal color palette.** One accent color, neutral grays, generous whitespace.
  No gradients-for-the-sake-of-gradients, no stock illustrations.
- **Mobile-first responsive layout.** Test at 375px, 768px, 1024px, 1440px. Nav collapses to a
  simple hamburger/menu on mobile; sections stack cleanly; touch targets ≥44px.
- **Subtle motion only.** CSS transitions / Astro `<ClientRouter>` view transitions for page
  navigation are fine; avoid scroll-jacking, parallax, or heavy animation libraries.
- **Accessibility:** semantic HTML, proper heading hierarchy, alt text on all images, visible
  focus states, sufficient color contrast (WCAG AA), `prefers-reduced-motion` respected.

---

## 4. Site Structure (single-page portfolio, sections in this order)

Build as **one scrollable home page** with anchor-linked nav (simplest, fastest, most common for a
portfolio), plus a dedicated `/projects/[slug]` page per project if there's enough content to
justify it (optional — case-by-case, based on what the resume/GitHub gives us).

1. **Nav bar** — sticky, minimal: name/logo on left, anchor links (About, Projects, Experience,
   Skills, Contact) on right, theme toggle, "Resume" button (opens/downloads PDF in new tab).
2. **Hero** — Name, role/title (e.g. "Full Stack Developer"), one-line value proposition pulled
   from the resume summary, primary CTA buttons ("View Projects", "Contact Me" or "Download
   Resume"), and social icon links (GitHub, LinkedIn, LeetCode, Email — see §6).
3. **About** — short bio (2–4 sentences from resume), highlighting current role/study status.
4. **Experience** — timeline/list of work experience from resume: company, role, dates, 3–5 bullet
   points of impact per role.
5. **Education** — degree, institution, years, and any relevant coursework/score (from resume).
6. **Featured Projects** — grid/list of 3–6 best projects. Each card: title, 1–2 sentence
   description, tech-stack tags, links (Live demo / GitHub repo). Pull from resume + GitHub repos.
7. **Skills** — grouped by category (Languages, Frameworks, Databases, Tools/Infra) as clean
   tag/pill lists — not meaningless progress bars.
8. **Coding Activity** — the GitHub contribution calendar + LeetCode stats (see §6). This is a
   dedicated section proving consistency/practice, distinct from "Projects".
9. **Contact / Footer** — social links repeated, email (as `mailto:` and displayed text), and a
   simple footer with copyright + "Built with Astro".

Keep total page weight (HTML+CSS+JS+images, excluding the GitHub calendar's own network calls)
under ~500KB uncompressed if possible.

---

## 5. Content Source: The Resume

1. Parse the uploaded resume to extract: full name, title/role, contact email, location,
   professional summary, work experience (company, title, dates, bullets), education (degree,
   institution, dates, scores if listed), technical skills (grouped), and projects (name,
   description, stack, links).
2. If the resume references GitHub/LeetCode/LinkedIn, cross-check against the links below.
3. Reference data already gathered from the user's public profiles (use as fallback / to fill
   gaps the resume doesn't cover — **resume always wins on conflicts**):

   - **GitHub:** `https://github.com/adityaraazsingh` — profile name "Aditya Raj Singh", bio
     "Curious and crazy!!", 31 repositories. Profile README lists:
     - Role: Full Stack Developer (Java/Spring Boot · Angular · Next.js)
     - Summary: Full stack developer with 1+ year of remote, production-level experience
       building enterprise web applications end to end.
     - Currently pursuing M.Tech at NIT Silchar.
     - Experience: Full Stack Developer Intern, Minemind Technologies (Remote, India),
       Feb 2025 – Apr 2026.
     - Tech stack: Java, JavaScript, HTML, CSS, Spring Boot, Angular, Next.js, Tailwind CSS,
       MongoDB, PostgreSQL, Redis, RabbitMQ, Docker, GitHub, Vercel.
     - Featured projects: TaskFlow (multi-tenant SaaS project/task manager — Redis + RabbitMQ),
       Aether (real-time collab platform — Next.js, Convex), Mighty Mailer (AI bulk email tool —
       Angular, Spring Boot, OpenAI API), MoodReader (emotion detection API — Hugging Face
       model), Online Stopwatch (utility suite), Online Interest Calculator (utility).
     - Achievement: GATE 2025 (Computer Science), Score 427.
   - **LeetCode:** `https://leetcode.com/u/AdityaRajSingh00721/` — ~179 problems solved total
     (Java 108, C++ 69, JavaScript 2 at time of writing — **fetch live numbers at build/runtime,
     don't hardcode**). Strongest tags: Array, Dynamic Programming, Math, Hash Table, Backtracking.

   Use the resume as ground truth for exact wording; use this GitHub data to enrich project
   descriptions and fill any gaps.

---

## 6. Social Links & Coding Activity Widgets

### 6.1 Social links
Display as icon links in the Hero and Footer (GitHub icon, LinkedIn icon, LeetCode icon/badge,
Email icon). Exact URLs:
- GitHub: `https://github.com/adityaraazsingh`
- LeetCode: `https://leetcode.com/u/AdityaRajSingh00721/`
- LinkedIn: pull exact URL from resume (if not present, from GitHub README:
  `https://www.linkedin.com/in/aditya-raj-singh-46b773249/`)
- Email: pull from resume (mailto link) — GitHub README lists
  `adityarajsingh00721@gmail.com` as fallback.

Use `rel="noopener noreferrer"` and `target="_blank"` on all external links. Icons only, with
`aria-label` / `sr-only` text for accessibility — no cluttered button chrome.

### 6.2 GitHub Contribution Calendar
Goal: show a real, live-updating GitHub contribution graph without hurting performance or
requiring a backend/auth token if avoidable.

**Preferred approach (zero-JS, fastest):** embed as a static SVG image, lazy-loaded, e.g.:
```html
<img
  src="https://ghchart.rshah.org/22c55e/adityaraazsingh"
  alt="Aditya Raj Singh's GitHub contribution graph"
  loading="lazy"
  width="800" height="112"
  class="w-full rounded-lg border border-neutral-800"
/>
```
This requires no API key, no client JS, and adapts the accent color via the hex in the URL. Wrap
it in a card with a "View full GitHub profile →" link to `github.com/adityaraazsingh`.

**Alternative (if a richer/live widget is wanted):** use the `github-readme-stats` /
`github-readme-activity-graph` Vercel-hosted image endpoints similarly as `<img>` tags — still
zero client JS. Avoid client-side GitHub GraphQL calls (requires exposing a token) unless the user
explicitly wants a self-hosted stats API.

### 6.3 LeetCode Stats
Goal: show problems-solved count, breakdown, and maybe an acceptance rate — kept live, not
hardcoded, since it changes over time.

**Preferred approach:** at **build time**, fetch stats from a public LeetCode stats API and inject
them into static HTML (keeps the page JS-free and fast). Use an Astro server-side fetch inside the
component's frontmatter (runs at build, not in the browser):

```astro
---
// src/components/LeetCodeStats.astro
const username = "AdityaRajSingh00721";
let stats = null;
try {
  const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
  if (res.ok) stats = await res.json();
} catch (e) {
  // fail gracefully — fall back to a static badge/link below
}
---
{stats ? (
  <div class="grid grid-cols-3 gap-4 text-center">
    <div><p class="text-2xl font-bold">{stats.totalSolved}</p><p class="text-sm opacity-70">Solved</p></div>
    <div><p class="text-2xl font-bold">{stats.easySolved}</p><p class="text-sm opacity-70">Easy</p></div>
    <div><p class="text-2xl font-bold">{stats.mediumSolved}</p><p class="text-sm opacity-70">Medium</p></div>
  </div>
) : (
  <a href={`https://leetcode.com/u/${username}/`} target="_blank" rel="noopener noreferrer">
    View LeetCode profile →
  </a>
)}
```
Notes:
- The `leetcode-stats-api.herokuapp.com` endpoint (or equivalent like `alfa-leetcode-api.onrender.com`,
  `leetcode-stats-card.vercel.app`) may be rate-limited or occasionally down — always wrap in
  try/catch and render a graceful fallback link, never let a failed fetch break the build.
- If build-time fetch isn't reliable, fall back to an embedded static image badge from
  `leetcode-stats-card.vercel.app/?username=AdityaRajSingh00721` (still zero client JS) or simply
  a styled link/button to the profile with hand-entered numbers updated occasionally.
- Do not implement client-side polling or auto-refresh — this is a portfolio, not a dashboard.
  Rebuilding periodically (or on each deploy) is sufficient freshness.

---

## 7. Other Necessary Things to Include

- **Resume download button** — a PDF of the resume placed in `public/resume.pdf`, linked from
  nav and hero (`<a href="/resume.pdf" download>`).
- **SEO basics** — unique `<title>`, meta description, Open Graph + Twitter card tags, a generated
  OG image (can be a simple static image, not AI-generated art), `favicon.svg`.
- **`sitemap.xml` and `robots.txt`** via `@astrojs/sitemap`.
- **Structured data** — JSON-LD `Person` schema in the head (name, jobTitle, url, sameAs: [GitHub,
  LinkedIn, LeetCode]) for better search appearance.
- **404 page** — simple, on-brand, link back home.
- **Analytics (optional, ask the user)** — if wanted, use a lightweight, privacy-friendly option
  (e.g. Vercel Analytics or Plausible) — never Google Tag Manager bloat for a portfolio.
- **Image optimization** — use Astro's built-in `<Image />` component for any raster images
  (project screenshots), served as WebP/AVIF, properly sized `srcset`.
- **`.env` / secrets** — none required for the approach above; if a token-based API is used
  instead, document it in a `.env.example` and never commit real secrets.

---

## 8. Suggested Folder Structure

```
/
├── public/
│   ├── resume.pdf
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Experience.astro
│   │   ├── Education.astro
│   │   ├── ProjectCard.astro
│   │   ├── Skills.astro
│   │   ├── GitHubCalendar.astro
│   │   ├── LeetCodeStats.astro
│   │   ├── SocialLinks.astro
│   │   ├── ThemeToggle.astro
│   │   └── Footer.astro
│   ├── content/
│   │   ├── config.ts
│   │   └── projects/
│   │       ├── taskflow.md
│   │       ├── aether.md
│   │       └── ...
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── projects/[slug].astro   (optional, only if justified)
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## 9. Build Checklist (step-by-step for the agent)

1. Scaffold Astro project (`npm create astro@latest`), add Tailwind, sitemap, icon integrations.
2. Set up `BaseLayout.astro` with SEO head, JSON-LD, dark-mode-safe inline script, font loading.
3. Parse the resume the user provides; fill in a single `src/data/profile.ts` (or content
   collection) with all structured content — name, title, summary, experience[], education[],
   skills{}, projects[], socials{}.
4. Build components section by section per §4, sourcing all text/data from `profile.ts` — no
   hardcoded personal content inside components.
5. Implement `GitHubCalendar.astro` and `LeetCodeStats.astro` per §6, with graceful fallbacks.
6. Implement dark/light theme toggle as a small Astro island (Preact or vanilla JS, not React,
   to keep bundle tiny) — or pure CSS `prefers-color-scheme` + a tiny vanilla script if no
   framework is wanted at all.
7. Responsive pass at all breakpoints; verify nav, hero, project grid, and stats sections reflow
   cleanly on mobile.
8. Run Lighthouse locally; fix any performance/accessibility regressions (oversized images,
   render-blocking resources, missing alt text, low contrast).
9. Add `resume.pdf`, favicon, OG image, `robots.txt`/sitemap.
10. Final content proofread against the resume for accuracy (names, dates, links all correct).
11. Deploy to Vercel/Netlify; verify live GitHub calendar image and LeetCode stats fetch work in
    production (not just localhost).

---

## 10. Explicit Non-Goals (avoid clutter)

- No blog unless the user asks for one later.
- No testimonials/recommendations section (not typical for an early-career dev portfolio) unless
  the resume/user supplies real ones.
- No heavy hero illustrations, 3D backgrounds, particle effects, or auto-playing video.
- No multi-page marketing-site structure — keep it to the single scrollable page described above
  unless the project count genuinely requires per-project detail pages.
- No unnecessary state management libraries, no client-side routing framework — Astro handles
  routing natively.
