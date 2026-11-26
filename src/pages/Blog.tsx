import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { sortedPosts } from "../content/blog/posts";
import { person } from "../data/profile";
import PageShell from "../components/layout/PageShell";
import PostCard from "../components/blog/PostCard";
import Breadcrumbs from "../components/blog/Breadcrumbs";

const Blog = () => {
  const list = sortedPosts();

  return (
    <PageShell title={`Writing | ${person.name}`}>
      <Breadcrumbs items={[{ label: "Writing" }]} />
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-base-content/70">
          <span className="h-px w-6 bg-primary" aria-hidden="true" />
          Writing
        </p>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Engineering notes</h1>
        <p className="mt-4 leading-relaxed text-base-content/70">
          Design decisions, trade-offs, and lessons from the systems I build.
        </p>
      </header>

      {list.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="card border border-dashed border-base-content/20">
          <div className="card-body items-start">
            <p className="text-base-content/70">No posts published yet.</p>
            <Link to="/" state={{ restoreHome: true }} className="btn btn-ghost btn-sm -ml-3">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back home
            </Link>
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default Blog;
