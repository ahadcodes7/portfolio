import { useEffect, useState } from "react";
import { OPEN_PROJECT_EVENT } from "../../lib/projectEvents";
import { track } from "../../lib/analytics";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { projects, type Project } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";
import ProjectModal from "../ui/ProjectModal";
import StatusBadge from "../ui/StatusBadge";
import { pill } from "../ui/pill";
import SiteLink from "../layout/SiteLink";
import { findPost } from "../../content/blog/posts";

const ProjectCard = ({ project, onOpen }: { project: Project; onOpen: () => void }) => {
  const featured = project.featured;
  // Only link posts that are actually published.
  const deepDive = project.posts?.map(findPost).find(Boolean);

  return (
    <article
      className={`card group relative h-full border border-base-content/10 bg-base-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg ${
        featured ? "bg-gradient-to-br from-primary/5 to-transparent" : ""
      }`}
    >
      <div className="card-body gap-0 p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge project={project} />
          <span className="text-xs font-medium text-base-content/60">{project.context}</span>
        </div>

        <h3 className={`mt-4 font-bold tracking-tight ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
          {project.name}
        </h3>
        <p className="mt-1 grow-0 text-base-content/70">{project.tagline}</p>

        {featured && (
          <p className="mt-4 grow-0 rounded-r-box border-l-4 border-primary bg-base-200/60 px-4 py-3 text-sm font-medium">
            {project.outcome}
          </p>
        )}

        <ul
          className={`mt-4 grid gap-x-6 gap-y-2 text-sm text-base-content/80 ${featured ? "sm:grid-cols-2" : ""}`}
        >
          {project.highlights.slice(0, featured ? 4 : 3).map((h) => (
            <li key={h} className="flex gap-2.5">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>

        {project.stack.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((s) => (
              <li key={s} className={`${pill} badge-outline`}>
                {s}
              </li>
            ))}
          </ul>
        )}

        <div className="flex-1" aria-hidden="true" />

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-base-content/10 pt-4">
          <p className="text-sm text-base-content/60">
            <span className="font-medium text-base-content/80">Role:</span> {project.role}
          </p>
          <div className="flex shrink-0 items-center gap-1">
            {deepDive && (
              <SiteLink
                href={`/blog/${deepDive.slug}`}
                className="btn btn-sm btn-ghost relative z-10 gap-1"
                aria-label={`Read the deep dive: ${deepDive.title}`}
              >
                <BookOpen className="size-4" aria-hidden="true" />
                Deep dive
              </SiteLink>
            )}
            <button
              type="button"
              onClick={onOpen}
              className="btn btn-sm btn-ghost shrink-0 gap-1 after:absolute after:inset-0 after:rounded-box after:content-['']"
              aria-label={`View case study: ${project.name}`}
            >
              Case study
              <ArrowUpRight
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  const open = (project: Project, from: "projects" | "experience") => {
    setSelected(project);
    track("case-study-open", { project: project.id, from });
  };

  // Other sections (e.g. Experience) can open a case study by project id.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const project = projects.find((p) => p.id === (e as CustomEvent<string>).detail);
      if (project) {
        setSelected(project);
        track("case-study-open", { project: project.id, from: "experience" });
      }
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpen);
  }, []);

  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04} className={p.featured ? "md:col-span-2 lg:col-span-3" : undefined}>
            <ProjectCard project={p} onOpen={() => open(p, "projects")} />
          </Reveal>
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
};

export default Projects;
