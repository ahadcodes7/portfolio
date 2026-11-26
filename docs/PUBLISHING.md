# Publishing a post

abdulahad.me is the **canonical home** of every post. Other platforms get a copy that links back here, so search engines credit the site.

## 1. Write and publish on the site

1. Copy `src/content/blog/_template.mdx` to `src/content/blog/<slug>.mdx` (lowercase-with-dashes) and write it.
   - Real numbers only. No client names, credentials, internal URLs, or customer data.
   - Code is a short, simplified sketch, labelled as such. Never paste company code.
   - No em dashes.
2. Add an entry to `src/content/blog/posts.json` with the same `slug`:
   ```json
   {
     "slug": "my-post",
     "title": "…",
     "date": "2026-12-01",
     "summary": "One or two sentences. Used on cards, preview cards, RSS, and search results.",
     "project": "sadahisab",
     "tags": ["PostgreSQL", "Architecture"],
     "readingMinutes": 6
   }
   ```
   `project` is optional (a project id from `src/data/profile.ts`). Reading time is about words ÷ 200.
3. Optional: add the slug to the project's `posts: [...]` in `src/data/profile.ts` to show a **Deep dive** link on its card and case study.
4. `npm run build` (this also generates the post's preview page, `rss.xml`, and `sitemap.xml`), then commit and push. Vercel deploys.

Don't hand-edit the sitemap or RSS: `scripts/postbuild.mjs` generates both from `posts.json`.

## 2. Check the link preview

Paste the post URL into LinkedIn's **Post Inspector** (https://www.linkedin.com/post-inspector/). It should show the post title and summary. If LinkedIn cached an old preview, the inspector refreshes it.

## 3. LinkedIn (short form)

LinkedIn rewards native posts more than bare links.

1. Write or ask for a draft in `docs/linkedin/<slug>.md`: a hook, 3 to 5 short lines drawn only from the post, then the link. These drafts are never shipped with the site.
2. Paste it as a normal LinkedIn post. Put the link at the end of the post or in the first comment.

## 4. Medium (full copy, canonical back to the site)

1. Go to https://medium.com/p/import and paste the post URL.
2. Medium imports the post and sets its canonical link to abdulahad.me automatically. Check the formatting (tables and code blocks sometimes need a tidy), then publish.

## 5. dev.to / Hashnode (optional, automatic)

Connect the feed once, and every new post arrives as a draft with the canonical URL already set:

- dev.to: Settings → Extensions → "Publishing to DEV Community from RSS" → `https://abdulahad.me/rss.xml`
- Hashnode: blog dashboard → Import → RSS → `https://abdulahad.me/rss.xml`

Review each draft before publishing.
