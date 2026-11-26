import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { sortedPosts } from "../../content/blog/posts";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";
import PostCard from "../blog/PostCard";

/** Latest posts on the home page. Renders nothing until a post is published. */
const Writing = () => {
  const latest = sortedPosts().slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <Section
      id="writing"
      eyebrow="Writing"
      title="Engineering notes"
      intro="Deep dives into the design decisions behind the projects above."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {latest.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.04}>
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8">
        <Link to="/blog" className="btn btn-outline">
          All posts
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Reveal>
    </Section>
  );
};

export default Writing;
