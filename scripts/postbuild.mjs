// Runs after `vite build`. Social crawlers (LinkedIn, X, WhatsApp, Slack) don't run JavaScript, so a
// single-page app shows the same preview card for every URL. This script writes a static HTML shell per
// blog page with the right <title>, description, canonical, Open Graph, and JSON-LD, plus rss.xml and
// sitemap.xml. The React app boots from each shell exactly as it does from dist/index.html.
// No dependencies: plain Node.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://abdulahad.me";
const AUTHOR = "Abdul Ahad";
const OG_IMAGE = `${SITE}/A.png`;

const posts = JSON.parse(readFileSync(join(ROOT, "src/content/blog/posts.json"), "utf8")).sort((a, b) =>
  b.date.localeCompare(a.date),
);
const shell = readFileSync(join(DIST, "index.html"), "utf8");

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Replace one tag in the shell; fail the build if index.html no longer has it (instead of silently shipping wrong meta). */
const swap = (html, pattern, replacement, label) => {
  if (!pattern.test(html)) throw new Error(`postbuild: couldn't find ${label} in dist/index.html`);
  return html.replace(pattern, replacement);
};

const meta = (attr, key) => new RegExp(`<meta\\s+${attr}="${key}"[\\s\\S]*?/>`);

const page = ({ title, description, url, type, published, jsonLd }) => {
  let html = shell;
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`, "<title>");
  html = swap(html, meta("name", "description"), `<meta name="description" content="${esc(description)}" />`, "description");
  html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`, "canonical");
  html = swap(html, meta("property", "og:type"), `<meta property="og:type" content="${type}" />`, "og:type");
  html = swap(html, meta("property", "og:url"), `<meta property="og:url" content="${url}" />`, "og:url");
  html = swap(html, meta("property", "og:title"), `<meta property="og:title" content="${esc(title)}" />`, "og:title");
  html = swap(
    html,
    meta("property", "og:description"),
    `<meta property="og:description" content="${esc(description)}" />`,
    "og:description",
  );
  html = swap(html, meta("name", "twitter:title"), `<meta name="twitter:title" content="${esc(title)}" />`, "twitter:title");
  html = swap(
    html,
    meta("name", "twitter:description"),
    `<meta name="twitter:description" content="${esc(description)}" />`,
    "twitter:description",
  );
  const extra = [
    published && `<meta property="article:published_time" content="${published}" />`,
    published && `<meta property="article:author" content="${AUTHOR}" />`,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
  return extra ? html.replace("</head>", `    ${extra}\n  </head>`) : html;
};

const write = (path, content) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
};

// Per-post pages as clean .html files (blog/<slug>.html). Vercel serves them for /blog/<slug> via
// "cleanUrls" in vercel.json, before the SPA rewrite; `vite preview` resolves them the same way.
for (const p of posts) {
  const url = `${SITE}/blog/${p.slug}`;
  write(
    join(DIST, "blog", `${p.slug}.html`),
    page({
      title: `${p.title} | ${AUTHOR}`,
      description: p.summary,
      url,
      type: "article",
      published: p.date,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: p.title,
        description: p.summary,
        datePublished: p.date,
        url,
        mainEntityOfPage: url,
        image: OG_IMAGE,
        keywords: p.tags.join(", "),
        author: { "@type": "Person", name: AUTHOR, url: `${SITE}/` },
      },
    }),
  );
}

// Blog list page
if (posts.length > 0) {
  write(
    join(DIST, "blog.html"),
    page({
      title: `Engineering notes | ${AUTHOR}`,
      description: "Design decisions, trade-offs, and lessons from the systems I build.",
      url: `${SITE}/blog`,
      type: "website",
    }),
  );
}

// RSS 2.0 feed (dev.to and Hashnode can import from it with the canonical URL set)
const rfc822 = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();
const items = posts
  .map(
    (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${esc(p.summary)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`,
  )
  .join("\n");
write(
  join(DIST, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${AUTHOR}: Engineering notes</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Design decisions, trade-offs, and lessons from the systems I build.</description>
    <language>en</language>${posts[0] ? `\n    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>` : ""}
${items}
  </channel>
</rss>
`,
);

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: `${SITE}/`, lastmod: today },
  ...(posts.length ? [{ loc: `${SITE}/blog`, lastmod: posts[0].date }] : []),
  ...posts.map((p) => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: p.date })),
];
write(
  join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n  </url>`).join("\n")}
</urlset>
`,
);

console.log(`postbuild: ${posts.length} post page(s), rss.xml, sitemap.xml`);
