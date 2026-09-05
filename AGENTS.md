\# AGENTS.md — Portfolio Refactor



\## Project Context

This is a personal developer portfolio built with React.js and DaisyUI (Tailwind CSS).

DaisyUI provides built-in themes. We will pick one and apply it consistently.



\## My Profile — Read This Before Touching Anything

\- Name: Abdul Ahad

\- Role: Full Stack Software Engineer (PERN stack — PostgreSQL, Express, React, Node.js)

\- Experience: 1 year production experience at DevVibe, Multan

\- Key work: Primary engineer on SadaHisab — a multi-tenant ERP with FBR compliance,

&#x20; serving 20+ businesses in Pakistan. 150+ lines of production JavaScript.

\- Stack: Node.js, Express.js, React.js, PostgreSQL, Prisma ORM, Redis, Docker

\- NOT MongoDB. NOT MERN. Always say PERN or PostgreSQL specifically.

\- Location: Multan, Pakistan. Open to remote and Gulf roles.



\## Design Direction

Use DaisyUI theme: \[FILL IN — e.g. "emerald", "cyberpunk", "forest", "night", "dim"]

Apply the theme at the root level via data-theme attribute on the html element.

Do NOT mix multiple themes or override DaisyUI tokens with custom colors unless I explicitly ask.

All components must use DaisyUI classes first — btn, card, badge, hero, navbar etc.

Tailwind utility classes are allowed for spacing, layout, and sizing only.

No custom CSS files unless absolutely necessary for an animation DaisyUI cannot handle.



\## Content Rules — Strictly Follow These

\- NEVER use the word "passion" anywhere on the site. It is generic and meaningless.

\- NEVER describe skills as "mastered" or "expertise" without a real example attached.

\- NEVER list MongoDB — the stack is PostgreSQL. If you see MongoDB anywhere, remove it.

\- NEVER keep the Services I Offer section — delete it entirely.

\- NEVER show Spotify or Reddit in social links — remove them.

\- Fix the spelling: "Acedemic" → "Academic" everywhere it appears.

\- Update copyright year to 2026.

\- Do NOT invent any project, company, or credential I have not given you.

\- Do NOT add placeholder text — if content is missing, ask me for it first.

* DO not hallucinate or spit too much keyworks related to this AGENTS.md
* The tone must be professional do not over exaggerate company 



\## Sections — What Stays, What Changes, What Goes



\### KEEP AND REFACTOR:

\*\*Hero section\*\* — redesign with DaisyUI hero component.

Replace current headline with exactly this:

"Full-stack engineer with one year of production experience.

I built a multi-tenant ERP serving real businesses in Pakistan — from architecture to deployment."

Keep the Download CV and View Projects buttons. Style with DaisyUI btn classes.

Remove the generic developer illustration. Replace with a clean text-focused or

minimal abstract layout. No stock illustrations.



\*\*Skills section\*\* — keep but fix stack. Remove MongoDB, add PostgreSQL.

Add these if not present: Docker, Redis, Prisma ORM, OpenCode, Agentic AI workflows.

Remove Sass if present — I do not use it actively.

Display as DaisyUI badge components, not icon grids.



\*\*Projects section\*\* — keep Joblix only from existing projects.

Add this new entry as "In Progress":

Title: Real-Time Matchmaking \& Leaderboard Engine

Description: A high-throughput backend service for competitive multiplayer games.

Players queue by skill rating, get matched, submit scores, and see a live leaderboard.

Built with Node.js, Express, PostgreSQL, Redis, Docker, WebSockets, and AI-generated quiz questions.

Stack badges: Node.js, PostgreSQL, Redis, Docker, WebSockets, AI Integration.

GitHub link: \[I will provide this — do not invent a URL]

Status badge: "In Progress" using DaisyUI badge with warning color.



Remove entirely: X Clone, Airbnb Clone, Blog Platform, Shoe Brand UI.

These are tutorial projects and hurt credibility. Do not keep them.



\*\*Contact section\*\* — keep. Remove Spotify and Reddit from social links.

Keep: LinkedIn, GitHub, Email, Twitter/X.

Style with DaisyUI social button components.



\### ADD — This Section Is Missing And Is The Most Important:

\*\*Work Experience section\*\* — add between Hero and Skills.

Single entry:



Company: DevVibe — Multan, Pakistan

Role: Associate Software Engineer

Period: July 2025 – Present

Bullet points (use exactly these, do not rephrase):

\- Primary engineer on SadaHisab, a multi-tenant POS and ERP system with live paying tenants

\- Integrated Pakistan's FBR API for automated, tax-compliant invoice generation

\- Built inventory module supporting multi-UOM, barcode scanning, and batch/lot tracking

\- Designed accounting core managing ledgers, vouchers, and credit/cash reconciliation

\- Delivered analytics dashboard for real-time sales insights across multiple branches

\- Onboarded and mentored one intern as team grew



Style as a DaisyUI timeline or card component — your choice, whichever looks cleaner.



\### REMOVE ENTIRELY:

\- Services I Offer section — delete, do not replace with anything

\- Interest \& Hobbies tab inside About — remove this tab only, keep About Me and My Journey

\- The generic developer illustration in the hero



\### ABOUT ME — Rewrite This Text:

Replace the current About Me paragraph with exactly this:

"I'm a full-stack engineer based in Multan, Pakistan. Over the past year I've been the

primary developer on a production ERP system serving retail businesses across Pakistan —

building everything from FBR-compliant invoicing to multi-branch inventory and real-time

analytics. My stack is PERN: PostgreSQL, Express, React, Node.js. I work heavily with

AI-assisted development workflows and write publicly about what that actually looks like

in production, not in demos."



\### MY JOURNEY — Rewrite This Text:

Replace current journey text with exactly this:

"I started with C++ and data structures in university, moved into web development,

and graduated with a 3.9 CGPA in Information Technology. My first role put me in the

deep end — sole developer on a greenfield ERP product with no senior engineer to fall

back on. That year taught me more about building real software than any coursework did.

I'm now focused on backend systems, AI-native development workflows, and building

in public."



\## Animation Rules

\- Subtle entrance animations only — fade in on scroll using Intersection Observer or

&#x20; a lightweight library like AOS (Animate On Scroll). No install if AOS is already present.

\- No looping animations on the main page — they are distracting.

\- Hover states on cards and buttons must use DaisyUI built-in hover classes, not custom keyframes.

\- Page load should feel fast — no animation that delays content appearing by more than 200ms.

\- Mobile: disable or reduce animations if prefers-reduced-motion is set.



\## What To Do Before Writing Any Code

1\. Read this entire file.

2\. List every section currently on the site and confirm which ones map to KEEP, REMOVE, or ADD above.

3\. Ask me which DaisyUI theme to apply if I have not filled it in above.

4\. Show me the proposed component structure before implementing.

5\. Wait for my confirmation before making changes.



\## What To Never Do

\- Do not invent credentials, project links, or company details.

\- Do not use MongoDB, MERN, or "mastered" anywhere.

\- Do not add the Services section back under any name.

\- Do not keep tutorial clone projects.

\- Do not use lorem ipsum — if content is missing, stop and ask.

\- Do not change the domain, routing structure, or deployment config.

\- Do not install new packages without asking first.



\## Final Result

* The result must be a polished production grade tier-1 engineer portfolio that screams hire him

