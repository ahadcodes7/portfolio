import type { ComponentPropsWithoutRef } from "react";
import type { MdxComponents } from "../../content/blog/posts";

// Maps Markdown elements to DaisyUI/Tailwind styles, so no typography plugin is needed.
const mdxComponents: MdxComponents = {
  h2: (p: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mt-12 mb-4 scroll-mt-20 text-2xl font-bold tracking-tight" {...p} />
  ),
  h3: (p: ComponentPropsWithoutRef<"h3">) => <h3 className="mt-8 mb-3 text-xl font-semibold" {...p} />,
  p: (p: ComponentPropsWithoutRef<"p">) => <p className="my-5 leading-relaxed text-base-content/85" {...p} />,
  a: (p: ComponentPropsWithoutRef<"a">) => (
    <a
      target={p.href?.startsWith("http") ? "_blank" : undefined}
      rel={p.href?.startsWith("http") ? "noopener noreferrer" : undefined}
      {...p}
      className="link font-medium decoration-primary decoration-2 underline-offset-2"
    />
  ),
  ul: (p: ComponentPropsWithoutRef<"ul">) => <ul className="my-5 list-disc space-y-2 pl-6" {...p} />,
  ol: (p: ComponentPropsWithoutRef<"ol">) => <ol className="my-5 list-decimal space-y-2 pl-6" {...p} />,
  li: (p: ComponentPropsWithoutRef<"li">) => <li className="leading-relaxed text-base-content/85" {...p} />,
  blockquote: (p: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="my-6 border-l-4 border-primary bg-base-200/60 px-5 py-3 italic" {...p} />
  ),
  hr: () => <div className="divider my-10" />,
  code: (p: ComponentPropsWithoutRef<"code">) =>
    // Fenced blocks arrive with a language-* class from the highlighter; style only inline code here.
    p.className ? (
      <code {...p} />
    ) : (
      <code className="rounded bg-base-200 px-1.5 py-0.5 font-mono text-[0.9em]" {...p} />
    ),
  // The highlighter sets its own className (language-*), so merge rather than overwrite.
  pre: ({ className, ...p }: ComponentPropsWithoutRef<"pre">) => (
    <pre
      {...p}
      className={`my-6 overflow-x-auto rounded-box border border-base-content/10 bg-neutral p-4 font-mono text-sm leading-relaxed text-neutral-content ${className ?? ""}`}
    />
  ),
  table: (p: ComponentPropsWithoutRef<"table">) => (
    <div className="my-6 overflow-x-auto rounded-box border border-base-content/10">
      <table className="table table-zebra" {...p} />
    </div>
  ),
  img: (p: ComponentPropsWithoutRef<"img">) => (
    <img loading="lazy" decoding="async" className="my-6 rounded-box border border-base-content/10" {...p} />
  ),
};

export default mdxComponents;
