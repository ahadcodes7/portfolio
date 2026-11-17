# AGENTS.md — Portfolio

## Project Context
Personal developer portfolio built with React + TypeScript (Vite) and DaisyUI (Tailwind CSS).
Live domain: **https://abdulahad.me**

All site content lives in `src/data/profile.ts`. Update content there — not in JSX.

## My Profile — Read This Before Touching Anything
- Name: Abdul Ahad
- Role: Software Engineer, full-stack, backend-leaning
- Experience: 1.5 years production experience at DevVibe, Multan (Associate Software Engineer, July 2025 – Present)
- Key work: Primary engineer on Sadahisab — a multi-tenant POS & ERP with FBR/PRA compliance,
  inventory tracking, bookkeeping, and multi-branch support, serving 25 businesses in Pakistan.
- Stack: Node.js, Express, TypeScript, React, PostgreSQL, Prisma ORM, Redis, Docker, Vitest, OCI
- Primarily PERN. State it once as a fact — do not repeat "PERN" as a slogan; it reads junior.
- NOT MongoDB. NOT MERN.
- Location: Multan, Pakistan. Open to remote and Gulf roles.
- Contact email: ahadcodes.dev@gmail.com
- GitHub (site): github.com/ahadcodes7 — primary. Do NOT put the company GitHub (ahad-devvibe) on the site; it belongs on the resume only.

## Design Direction
- DaisyUI themes only, applied via `data-theme` on `<html>`.
- Default theme: **emerald** (light). Quick toggle pairs it with **dim** (dark).
  Extra themes in the palette menu: nord, night, forest, luxury.
- Do NOT override DaisyUI tokens with custom colors unless I explicitly ask.
- DaisyUI classes first — btn, card, badge, navbar, timeline, tabs, modal etc.
- Tailwind utilities for spacing, layout, and sizing.
- No custom CSS files unless absolutely necessary.

## Content Rules — Strictly Follow These
- NEVER use the word "passion" anywhere on the site.
- NEVER describe skills as "mastered" or "expertise" without a real example attached.
- NEVER list MongoDB.
- NEVER add a "Services I Offer" section, under any name.
- NEVER show Spotify, Reddit, Discord, or Facebook in social links. Keep: LinkedIn, GitHub, Email, X.
- Spell it "Academic".
- Copyright year: 2026.
- Do NOT invent any project, company, credential, metric, or link I have not given you.
- Do NOT add placeholder text — if content is missing, ask me first.
- Use "accomplished X, measured by Y" phrasing on a few bullets only — not everywhere, or it reads robotic.
- Tone: professional and concrete. Do not exaggerate the company or my role.

## Sections (current order)
1. **Hero** — headline:
   "Full-stack engineer with 1.5 years of production experience.
   I built a multi-tenant ERP serving real businesses in Pakistan — from architecture to deployment."
   CTAs: View projects, Download CV, Contact. No illustrations.
2. **Experience** — DaisyUI timeline. DevVibe, Associate Software Engineer, July 2025 – Present:
   - Primary engineer on Sadahisab, a multi-tenant POS and ERP system now serving 25 paying businesses
   - Integrated Pakistan's FBR and PRA APIs for automated, tax-compliant invoice generation
   - Built inventory module supporting multi-UOM, barcode scanning, and batch/lot tracking
   - Designed accounting core managing ledgers, vouchers, and credit/cash reconciliation
   - Delivered analytics dashboard for real-time sales insights across multiple branches
   - Built the backend for Held, a mobile app for people with mental disabilities — library, community feed, posts, reactions, and comments
   - Built the EMASS release toolkit for IDE items and their versions, with installers and documentation kept in secured OCI storage per version
   - Onboarded and mentored one intern as team grew
3. **About** — tabs: About Me, My Journey, Academic. No hobbies tab.
4. **Skills** — grouped DaisyUI badges (Backend, Frontend, Database, Cloud/DevOps, AI & Tools). No icon grids, no Sass.
5. **Projects** — case-study cards with a detail modal:
   - **Sadahisab** (featured, private, DevVibe) — multi-tenant POS & ERP; FBR/PRA compliance, inventory, bookkeeping, multi-branch; 25 businesses.
   - **Held** (private, DevVibe) — mobile app for people with mental disabilities: library, community, posting, reactions, comments. My role: backend. Stack: TypeScript, Node.js, PostgreSQL, Vitest, OCI.
   - **EMASS Toolkit** (private, DevVibe) — IDE release toolkit: items and their releases, with installers and documentation in secured OCI storage per version. Stack: React, TypeScript, Node.js, PostgreSQL, Vitest, OCI.
   - **Joblix** — final year project, public repo.
   - Private projects have no public links — never invent repo or demo URLs for them.
   - No tutorial clones (X, Airbnb, Blog, Shoe UI, Photography). No unstarted projects.
6. **Resume** — education (BS IT, MNSUAM, 2021–2025, CGPA 3.9) + Download PDF (`/public/resume.pdf`).
7. **Contact** — email, social buttons, Formspree form.

### About Me text (use exactly)
"I'm a full-stack engineer based in Multan, Pakistan. Over the past year and a half I've been the
primary developer on a production ERP system serving retail businesses across Pakistan —
building everything from FBR-compliant invoicing to multi-branch inventory and real-time
analytics. My stack is PERN: PostgreSQL, Express, React, Node.js. I work heavily with
AI-assisted development workflows and write publicly about what that actually looks like
in production, not in demos."

### My Journey text (use exactly)
"I started with C++ and data structures in university, moved into web development,
and graduated with a 3.9 CGPA in Information Technology. My first role put me in the
deep end — sole developer on a greenfield ERP product with no senior engineer to fall
back on. That year taught me more about building real software than any coursework did.
I'm now focused on backend systems, AI-native development workflows, and building
in public."

## Animation Rules
- Subtle entrance animations only (framer-motion `whileInView`, once).
- No looping animations.
- Hover states via DaisyUI/Tailwind transitions, not custom keyframes.
- No animation may delay content by more than 200ms.
- Respect `prefers-reduced-motion` — disable motion when set.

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
- Do not use lorem ipsum — if content is missing, stop and ask.
- Do not change the domain, routing structure, or deployment config.
- Do not install new packages without asking first.

## Goal
A polished, production-grade engineer portfolio that makes a strong, honest case for hiring me.
