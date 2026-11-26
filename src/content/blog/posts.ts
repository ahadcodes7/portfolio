// Blog post registry. Post metadata lives in posts.json (also read by scripts/postbuild.mjs to build
// per-post preview cards, rss.xml, and sitemap.xml). Post bodies are the matching <slug>.mdx files.
// There is no database or backend: posts compile into the site at build time.
//
// To publish a post: see docs/PUBLISHING.md. In short:
//   1. Copy _template.mdx to <slug>.mdx and write it.
//   2. Add an entry to posts.json with the same slug.
//   3. Optionally link it from a project via `posts: ["<slug>"]` in src/data/profile.ts.
//
// The Writing section and nav links stay hidden while posts.json is empty.

import type { ElementType } from "react";
import meta from "./posts.json";

export type MdxComponents = Record<string, ElementType>;

export interface PostModule {
  default: ElementType<{ components?: MdxComponents }>;
}

export interface PostMeta {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-12-01" */
  date: string;
  summary: string;
  /** Project id from src/data/profile.ts, if the post is about one. */
  project?: string;
  tags: string[];
  readingMinutes: number;
}
// LinkedIn drafts live in docs/linkedin/<slug>.md, not here: anything in posts.json ships in the JS bundle.

export interface Post extends PostMeta {
  load: () => Promise<PostModule>;
}

// One lazy chunk per post; _template.mdx is excluded.
const modules = import.meta.glob<PostModule>(["./*.mdx", "!./_template.mdx"]);

export const posts: Post[] = (meta as PostMeta[]).map((m) => {
  const load = modules[`./${m.slug}.mdx`];
  if (!load) throw new Error(`posts.json lists "${m.slug}" but ${m.slug}.mdx is missing.`);
  return { ...m, load };
});

export const sortedPosts = () => [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string | undefined) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
