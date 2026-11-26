# AGENTS.md: Portfolio

## Project Context
Personal developer portfolio built with React + TypeScript (Vite) and DaisyUI (Tailwind CSS).
Live domain: **https://abdulahad.me**

All site content lives in `src/data/profile.ts`. Update content there, not in JSX.

## My Profile: Read This Before Touching Anything
- Name: Abdul Ahad
- Role: Software Engineer, full-stack, end to end (frontend and backend equally). Never position him as backend-only or
  "backend-focused" in copy or layout. Don't use "AI-native" or similar buzzwords; show versatility through real work instead.
  Factual project roles stay as they are (e.g. Held: backend engineer).
- Experience: 1.5 years production experience at DevVibe, Multan (Associate Software Engineer, July 2025 – Present)
- Key work: Primary engineer on Sadahisab, a multi-tenant POS & ERP with FBR/PRA compliance,
  inventory tracking, bookkeeping, and multi-branch support, serving 25 businesses in Pakistan.
- Stack: Node.js, Express, TypeScript, React, PostgreSQL, Prisma ORM, Vitest, OCI
- Only list tools used in production or in a project shown on the site (Docker and Redis are excluded for now).
- Primarily PERN. State it once as a fact; do not repeat "PERN" as a slogan; it reads junior.
- NOT MongoDB. NOT MERN.
- Location: Multan, Pakistan. Multan appears only in the About section (About Me text, "At a glance", university name) and the Experience role row; elsewhere just "Pakistan" (never in the hero).
- Availability (hero badge): "Open to projects and connections".
- Contact email: ahadcodes.dev@gmail.com
- GitHub (site): github.com/ahadcodes7 (primary). Do NOT put the company GitHub (ahad-devvibe) on the site; it belongs on the resume only.

## Design Direction
- DaisyUI themes only, applied via `data-theme` on `<html>`.
- Default theme: **emerald** (light). Quick toggle pairs it with **dim** (dark).
  Extra themes in the palette menu: nord, lofi (light); forest, business (dark). This core set is final; don't add themes without asking.
  (Removed: luxury, because gold body text hurt readability; corporate, winter, night, retro, dracula, which Abdul decided against.)
  Theme lists must match in tailwind.config.js, ThemeToggle.tsx, and the no-flash script in index.html.
- Do NOT override DaisyUI tokens with custom colors unless I explicitly ask.
- DaisyUI classes first: btn, card, badge, navbar, timeline, tabs, modal etc.
- Tailwind utilities for spacing, layout, and sizing.
- No custom CSS files unless absolutely necessary.

## Content Rules: Strictly Follow These
- NEVER use the word "passion" anywhere on the site.
- NEVER describe skills as "mastered" or "expertise" without a real example attached.
- NEVER list MongoDB.
- NEVER add a "Services I Offer" section, under any name.
- NEVER show Spotify, Reddit, Discord, or Facebook in social links. Keep: LinkedIn, GitHub, Email, X.
- Spell it "Academic".
- Copyright year: 2026.
- Do NOT invent any project, company, credential, metric, or link I have not given you.
- Do NOT add placeholder text. If content is missing, ask me first.
- Use "accomplished X, measured by Y" phrasing on a few bullets only, not everywhere, or it reads robotic.
- Never use em dashes in site content. Use commas, periods, colons, or parentheses instead.
- Tone: professional and concrete. Do not exaggerate the company or my role.

## Sections (current order)
1. **Hero**: headline:
   "Full-stack engineer with 1.5 years of production experience.
   I build a multi-tenant ERP serving real businesses, from architecture to deployment." (no "Pakistan" in the hero)
   CTAs: View projects, Download CV, Contact. No illustrations.
   Stats (plain text row, no cards or icons): 1.5 yrs production experience · 3 products built at DevVibe. Only these two.
   The "25 businesses" figure stays out of the hero; it lives in Experience and Projects.
2. **Experience**: scroll-driven timeline with the rail on the LEFT (all sizes) and all content on the right. No tabs, no centre rail, no bulky header card.
   - First rail point: a slim role row (company icon node, role, company · location, "Current" badge, period · time in role calculated from `start`).
   - Then one card per project group (linked via `projectId`): "01 · Project", name, tagline, "Case study" button, bullets, stack.
   - Each card shows its top 3 bullets (data lists them most important first); the rest sit behind "Show N more".
   - Motion: the rail fills with the primary colour as you scroll (framer-motion useScroll + spring), each node lights up and pops once when reached,
     and items slide in from the left, once. Under reduced motion everything is static, fully filled, and lit.
   DevVibe, Associate Software Engineer, July 2025 – Present.
   Grouped by project: Sadahisab, Held, EMASS Toolkit (separate groups). No "Team" group.
   - Primary engineer on Sadahisab, a multi-tenant POS and ERP system now serving 25 paying businesses
   - Integrated Pakistan's FBR and PRA APIs for automated, tax-compliant invoice generation
   - Built inventory module supporting multi-UOM, barcode scanning, and batch/lot tracking
   - Designed accounting core managing ledgers, vouchers, and credit/cash reconciliation
   - Delivered analytics dashboard for real-time sales insights across multiple branches
   - Held (backend):
     - Built the library module with an admin dashboard, letting users and admins publish HTML-powered content libraries
     - Built the community module: users join and leave communities, admins manage members, and members post, react, and comment
     - Implemented cursor-based pagination across feeds and listings
     - Used PostgreSQL full-text search to find the right library posts and sections
   - EMASS Toolkit:
     - Built the end-to-end release portal where the client publishes releases for its hardware, organised by product and IDE
     - Built version-grouped uploads for installers and documentation, with releases stored and managed in OCI Object Storage
     - Integrated an email service and built a worker that sends bulk emails to users for new releases and rollbacks
     - Integrated HubSpot into the portal
     - Added infinite scroll backed by cursor-based pagination
   No architecture diagrams anywhere on the site (removed at Abdul's request, both the home section and the modal version).
3. **About**: editorial layout, NO tabs. Everything visible at once:
   About Me as a lead paragraph, then "My journey"; an "At a glance" fact list beside it
   (based in, current role, education, focus: from `about.basedIn`, `experience[0]`, `education`, `about.focus`);
   then a light "Outside work" strip (`about.interests`: football, gaming, shows). No separate hobbies section.
4. **Skills**: static, self-explanatory grid. One card per category (Backend, Frontend, Database, Cloud/DevOps, AI & Tools), balanced
   on desktop (3 + 2 on a 6-column grid) so no category looks like the main one;
   each with a category icon and the tools as text pills. NO clicking, selection, usage counts, or project links (Abdul found them noisy).
   Feedback is hover only (card lifts, icon tile fills, pill tints) plus a light staggered entrance. No icon grids, no Sass.
   Cloud / DevOps leads with "Oracle Cloud (OCI)", then "OCI Object Storage", Linux, Git.
5. **Projects**: keep the current card design (Abdul likes it; don't redesign without asking): status + context, name, tagline,
   outcome callout on the featured card, 3–4 highlight dots, full stack pills, footer with Role and "Case study". Featured card spans the row.
   Modal: compact case study with a `ProjectCover` header (theme gradient, dot texture, project icon), outcome callout,
   My role + Stack row, The problem, What it does (check tiles), screenshots (open full size), deep dives, footer with links or the private note.
   Section icons all use ONE translucent tint (`bg-primary/10 text-primary`). Never multi-coloured icon tiles (no yellow/red/blue mix).
   - **Sadahisab** (featured, private, DevVibe): multi-tenant POS & ERP; FBR/PRA compliance, inventory, bookkeeping, multi-branch; 25 businesses.
     Stack: Node.js, Express, React, PostgreSQL, Prisma, OCI. Deep dive: `multi-tenancy-sadahisab`.
   - **Held** (private, DevVibe): mobile app for people with mental disabilities: library, community, posting, reactions, comments. My role: backend. Stack: TypeScript, Node.js, PostgreSQL, Vitest, OCI.
   - **EMASS Toolkit** (private, DevVibe): IDE release toolkit: items and their releases, with installers and documentation in secured OCI storage per version. Stack: React, TypeScript, Node.js, PostgreSQL, Vitest, OCI, HubSpot.
   - **Joblix**: final year project, public repo.
   - Private projects have no public links. Never invent repo or demo URLs for them.
   - Private projects show no "Private" pill on cards; the modal note explains why there are no links.
   - Company project screenshots only with DevVibe's permission, taken from demo/seeded data. No real client or user data, internal URLs, keys, or staff details.
   - No tutorial clones (X, Airbnb, Blog, Shoe UI, Photography). No unstarted projects.
6. **Resume**: a slim "Prefer a PDF?" band with Download PDF and View (`/public/resume.pdf`). No education or role here; About covers those.
   "At a glance" is used only in About.
7. **Contact**: a closing dark panel (neutral colours): "Let's talk", email with a Copy button, socials, location ("Pakistan"), and the Formspree form in a light card.
   Form results show as a bottom-corner DaisyUI toast (never inline in the form): success auto-dismisses after 5s, errors after 8s
   (they carry the fallback email), both with a close button. On error the typed message is kept.

### About Me text (use exactly)
"I'm a full-stack software engineer based in Multan, Pakistan. I own features end to end: the PostgreSQL schema, the Node.js and TypeScript APIs, and the React screens on top. I like problems that come with real-world rules attached, such as tax compliance, units of measure, and accounts that have to reconcile. AI tools like Claude Code are part of my daily workflow, and I test what I ship with Vitest. I write about the engineering behind these systems on my blog."
(The last sentence was added when the first post was published. Remove it if the blog ever has no posts.)

### Outside work (use exactly)
- Football: "Real Madrid supporter, and FC matches with friends."
- Gaming: "Competitive games through my teens (peak Ascendant in Valorant), plus story games like RDR2, The Last of Us, and GTA."
- Shows: "Breaking Bad, Game of Thrones, Peaky Blinders, MobLand, Vikings, and more."

### My Journey text (use exactly)
"I started with C++ and data structures at university, moved into web development, and graduated in Information Technology. My first role put me on a greenfield ERP as its primary engineer, so I made architecture decisions early and then supported them in production with real businesses depending on them. Now I'm focused on systems as a whole and on documenting the engineering behind what I build."
(About "At a glance" Focus: "Systems as a whole".)

The CGPA (3.9) appears ONLY in the Education entry ("At a glance"), never in paragraphs or the hero; it shouldn't read as if Abdul is still in academia.

## Writing (blog)
- Posts are `.mdx` files in `src/content/blog/`, registered in `src/content/blog/posts.json` (metadata only; `posts.ts` attaches the
  MDX loaders). No database, no backend: only Abdul publishes, by committing. Full workflow: `docs/PUBLISHING.md`.
- `scripts/postbuild.mjs` (runs in `npm run build`) generates per-post preview pages (`dist/blog/<slug>.html` with title,
  description, canonical, Open Graph, BlogPosting JSON-LD), `dist/blog.html`, `rss.xml`, and `sitemap.xml`. Vercel serves the
  `.html` files for clean URLs (`"cleanUrls": true` in `vercel.json`) before the SPA rewrite, so crawlers get per-post meta.
  Never hand-edit the sitemap or RSS; there is no `public/sitemap.xml`.
- abdulahad.me is the canonical home. Medium (via its Import tool), dev.to and Hashnode (via RSS) get copies that link back.
- LinkedIn drafts live in `docs/linkedin/<slug>.md` (never in `posts.json`, which ships in the JS bundle). Draft only from the post's own content.
- Blog pages start with breadcrumbs (Home › Writing › Post) so there's always a visible way back to the main site;
  posts also end with "More engineering notes" and "Back to home".
- Posts end with a share bar (copy link, LinkedIn, X, native share) that always shares the canonical URL; tracked as `post-share` {slug, network}.
- Routes: `/blog` (list) and `/blog/:slug` (post). The home Writing section and the nav link stay hidden while no posts are registered.
- Copy `_template.mdx` to start a post. Link a post to a project with `posts: ["<slug>"]` in `profile.ts`.
- NEVER invent post content, numbers, or decisions. Agents may write a post ONLY when Abdul asks and supplies the facts;
  use only those facts plus general, well-established trade-offs. No invented metrics, incidents, or real table/client names.
  Code in posts is labelled "Simplified sketch" and is never copied from company code.
- Published posts:
  - `multi-tenancy-sadahisab`: "One database, many businesses: multi-tenancy in Sadahisab" (2026-11-19). Facts from Abdul: shared schema with
    `tenantId` on every table, Prisma-level isolation (client extension), tenant from the auth token via middleware, tenant-first indexes,
    single rollout for migrations/updates.
- Projects stay high level (outcomes, scale). The engineering depth goes in posts.
- Still deferred: a designed per-post preview image (posts currently use `/A.png`).

## Hosting & Analytics
- Hosting: Vercel (static Vite build, `npm run build` → `dist`). `vercel.json`: `cleanUrls` (serves generated blog `.html` pages)
  plus a rewrite of all other non-file paths to `/index.html` so client routes work on refresh.
- Analytics: Umami Cloud (cookieless). `src/lib/analytics.ts` loads the script ONLY in production builds with `VITE_UMAMI_WEBSITE_ID` set
  (Vercel env var), restricted to `abdulahad.me`. Never hard-code the ID.
- Session recordings / heatmaps: Microsoft Clarity, same file. Loads ONLY in production with `VITE_CLARITY_PROJECT_ID` set (Vercel env var)
  and only on `abdulahad.me` / `www.abdulahad.me` (no previews, no localhost). Never hard-code the ID. `track()` and `data-umami-event`
  clicks forward the event NAME only to Clarity (no event data). The contact form and its toast carry `data-clarity-mask="true"`.
- Clarity runs with **Cookies: Off** (Clarity dashboard → Settings → Setup → Advanced settings), so no consent banner is needed.
  If cookies are ever turned on, a consent banner becomes required for EU/UK/Swiss visitors. Don't add a banner otherwise.
- Footer note lists only the tools whose IDs are set: "Anonymous analytics (Umami, Microsoft Clarity). Form contents are never recorded."
  No note when neither ID is set.
- IDs live only in Vercel env vars (Production). Names are documented in `.env.example`; `.env*` files are gitignored and never committed.
- Events: `cv-download` {from, action}, `case-study-open` {project, from}, `contact-submit` {result}, `email-copy`,
  `social-click` {network, from}, `theme-change` {theme, via}, `post-share` {slug, network}. Links use `data-umami-event` attributes; actions call `track()`.
- NEVER send personal data to analytics: no form contents, no email addresses, no names.
- SEO insight comes from Google Search Console (domain property, sitemap submitted), not from Umami.

## Navigation & Scroll
Handled by `ScrollManager` in `src/App.tsx` (history.scrollRestoration is manual):
- Browser Back/forward restores the scroll position of that page.
- Blog "Home" / "Back to home" links pass `state={{ restoreHome: true }}` and return to the visitor's last position on the home page
  (top of the page if they never visited it, e.g. arrived on a post from LinkedIn).
- Links with a hash (`/#projects`, including on first load) jump to that section.
- Any other new page (e.g. opening a post) starts at the top.

## Animation Rules
- Subtle entrance animations only (framer-motion `whileInView`, once).
- No looping animations.
- Hover states via DaisyUI/Tailwind transitions, not custom keyframes.
- No animation may delay content by more than 200ms.
- Respect `prefers-reduced-motion`; disable motion when set.

## Engineering Rules
- Keep `npm run build` and `npm run lint` passing.
- Semantic HTML, alt text, keyboard navigation, sufficient contrast (avoid small `text-primary` text on light themes).
- SEO: canonical, OpenGraph/Twitter tags, JSON-LD, sitemap and robots all use https://abdulahad.me.

## What To Do Before Writing Any Code
1. Read this entire file.
2. Show me the proposed changes / component structure before large refactors.
3. Wait for my confirmation before making big changes.

## What To Never Do
- Do not invent credentials, project links, metrics, or company details.
- Do not use MongoDB, MERN, or "mastered" anywhere.
- Do not add the Services section back under any name.
- Do not keep tutorial clone projects.
- Do not use lorem ipsum. If content is missing, stop and ask.
- Do not change the domain or deployment config. Routes are `/`, `/blog`, and `/blog/:slug`; ask before adding others.
- Do not install new packages without asking first.

## Goal
A polished, production-grade engineer portfolio that makes a strong, honest case for hiring me.
