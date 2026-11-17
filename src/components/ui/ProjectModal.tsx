import { useEffect, useRef } from "react";
import { X, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "../../data/profile";
import StatusBadge from "./StatusBadge";

/** Cloudinary transform: right-sized, modern format. */
const optimize = (url: string, width = 1200) =>
  url.includes("/upload/") ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`) : url;

interface Props {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="modal modal-bottom sm:modal-middle"
      onClose={onClose}
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className="modal-box max-w-3xl p-0">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-base-content/10 bg-base-100 p-6">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <StatusBadge project={project} />
                <span className="text-sm text-base-content/60">{project.context}</span>
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold tracking-tight">
                {project.name}
              </h3>
              <p className="text-base-content/70">{project.tagline}</p>
            </div>
            <form method="dialog">
              <button className="btn btn-ghost btn-circle btn-sm" aria-label="Close project details">
                <X className="size-5" />
              </button>
            </form>
          </div>

          <div className="space-y-6 p-6">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-base-content/60">Problem</dt>
                <dd className="mt-1 leading-relaxed">{project.problem}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-base-content/60">Outcome</dt>
                <dd className="mt-1 leading-relaxed">{project.outcome}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-base-content/60">My role</dt>
                <dd className="mt-1">{project.role}</dd>
              </div>
            </dl>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-base-content/60">What it does</h4>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-base-content/80">
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            {project.stack.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-base-content/60">Stack</h4>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="badge badge-outline">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.private && (
              <p className="text-sm text-base-content/60">
                Private company project — source code and demo are not public.
              </p>
            )}

            {(project.github || project.live) && (
              <div className="flex flex-wrap gap-3">
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Live site
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                    <FaGithub aria-hidden="true" />
                    Source code
                  </a>
                )}
              </div>
            )}

            {project.images && project.images.length > 0 && (
              <div className="grid gap-4">
                {project.images.map((src, i) => (
                  <img
                    key={src}
                    src={optimize(src)}
                    alt={`${project.name} screenshot ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-auto w-full rounded-lg border border-base-content/10"
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
};

export default ProjectModal;
