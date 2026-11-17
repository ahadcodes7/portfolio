import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";
import ProjectModal from "../ui/ProjectModal";
import StatusBadge from "../ui/StatusBadge";

const ProjectCard = ({ project, onOpen }: { project: Project; onOpen: () => void }) => (
  <article
    className={`card group h-full border border-base-content/10 bg-base-100 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg ${
      project.featured ? "bg-gradient-to-br from-primary/5 to-transparent" : ""
    }`}
  >
    <div className="card-body p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge project={project} />
        <span className="text-xs text-base-content/60">{project.context}</span>
      </div>

      <h3 className={`mt-2 font-bold tracking-tight ${project.featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
        {project.name}
      </h3>
      <p className="text-base-content/70">{project.tagline}</p>

      {project.featured && (
        <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-sm text-base-content/80 sm:grid-cols-2">
          {project.highlights.slice(0, 4).map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {h}
            </li>
          ))}
        </ul>
      )}

      <p className="mt-2 text-sm text-base-content/60">
        <span className="font-medium text-base-content/80">Role:</span> {project.role}
      </p>

      <div className="card-actions mt-auto items-end justify-between pt-4">
        {project.stack.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, project.featured ? 8 : 4).map((s) => (
              <li key={s} className="badge badge-sm badge-ghost">
                {s}
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}
        <button
          type="button"
          onClick={onOpen}
          className="btn btn-sm btn-ghost gap-1"
          aria-label={`View case study: ${project.name}`}
        >
          Case study
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04} className={p.featured ? "md:col-span-2 lg:col-span-3" : undefined}>
            <ProjectCard project={p} onOpen={() => setSelected(p)} />
          </Reveal>
        ))}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
};

export default Projects;
