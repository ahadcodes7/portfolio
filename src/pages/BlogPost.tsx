import { Suspense, lazy, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";
import Breadcrumbs from "../components/blog/Breadcrumbs";
import { findPost, formatDate } from "../content/blog/posts";
import { person, projects } from "../data/profile";
import PageShell from "../components/layout/PageShell";
import mdxComponents from "../components/blog/MdxComponents";
import ShareBar from "../components/blog/ShareBar";
import { pill } from "../components/ui/pill";

const BlogPost = () => {
  const { slug } = useParams();
  const post = findPost(slug);
  // One lazy chunk per post, so the home page never downloads post content.
  const Content = useMemo(() => (post ? lazy(post.load) : null), [post]);

  if (!post || !Content) {
    return (
      <PageShell title={`Post not found | ${person.name}`}>
        <h1 className="text-3xl font-bold">Post not found</h1>
        <p className="mt-3 text-base-content/70">This post doesn't exist or has moved.</p>
        <Link to="/blog" className="btn btn-outline mt-6">
          <ArrowLeft className="size-4" aria-hidden="true" />
          All posts
        </Link>
      </PageShell>
    );
  }

  const project = projects.find((p) => p.id === post.project);

  return (
    <PageShell title={`${post.title} | ${person.name}`}>
      <article className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Writing", to: "/blog" }, { label: post.title }]} />

        <header className="border-b border-base-content/10 pb-8">
          <p className="font-mono text-xs text-base-content/60">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-base-content/70">{post.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project && (
              <li>
                <Link to="/#projects" className={`${pill} badge-outline`}>
                  Project: {project.name}
                </Link>
              </li>
            )}
            {post.tags.map((t) => (
              <li key={t} className={`${pill} badge-ghost`}>
                {t}
              </li>
            ))}
          </ul>
        </header>

        <div className="pt-4">
          <Suspense
            fallback={
              <div className="flex justify-center py-20">
                <span className="loading loading-spinner loading-md" aria-label="Loading post" />
              </div>
            }
          >
            <Content components={mdxComponents} />
          </Suspense>
        </div>

        <footer className="mt-14 space-y-8 border-t border-base-content/10 pt-8">
          <ShareBar slug={post.slug} title={post.title} />
          <div className="flex flex-wrap gap-2">
            <Link to="/blog" className="btn btn-ghost btn-sm -ml-3">
              <ArrowLeft className="size-4" aria-hidden="true" />
              More engineering notes
            </Link>
            <Link to="/" state={{ restoreHome: true }} className="btn btn-ghost btn-sm">
              <Home className="size-4" aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </footer>
      </article>
    </PageShell>
  );
};

export default BlogPost;
