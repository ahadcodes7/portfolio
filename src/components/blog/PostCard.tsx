import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { formatDate, type Post } from "../../content/blog/posts";
import { projects } from "../../data/profile";
import { pill } from "../ui/pill";

const PostCard = ({ post }: { post: Post }) => {
  const project = projects.find((p) => p.id === post.project);

  return (
    <article className="card group relative h-full border border-base-content/10 bg-base-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg">
      <div className="card-body gap-0 p-6">
        <p className="grow-0 font-mono text-xs text-base-content/60">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
        </p>
        <h3 className="mt-3 text-lg font-semibold leading-snug">
          <Link
            to={`/blog/${post.slug}`}
            className="after:absolute after:inset-0 after:rounded-box after:content-[''] focus-visible:outline-none"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 grow-0 text-sm leading-relaxed text-base-content/70">{post.summary}</p>
        <div className="flex-1" aria-hidden="true" />
        <div className="mt-5 flex items-center justify-between gap-3">
          <ul className="flex flex-wrap gap-2">
            {project && <li className={`${pill} badge-outline`}>{project.name}</li>}
            {post.tags.slice(0, 2).map((t) => (
              <li key={t} className={`${pill} badge-ghost`}>
                {t}
              </li>
            ))}
          </ul>
          <ArrowUpRight
            className="size-4 shrink-0 text-base-content/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
};

export default PostCard;
