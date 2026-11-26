import { useEffect, useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  Check,
  ExternalLink,
  Images,
  Layers,
  ListChecks,
  Lock,
  Target,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "../../data/profile";
import StatusBadge from "./StatusBadge";
import ProjectCover from "./ProjectCover";
import { pill } from "./pill";
import SiteLink from "../layout/SiteLink";
import { findPost, type Post } from "../../content/blog/posts";

/** Cloudinary transform: right-sized, modern format. */
const optimize = (url: string, width = 1200) =>
  url.includes("/upload/") ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`) : url;

/** One soft, translucent tint for every icon (theme primary at low opacity), never a rainbow of colours. */
const IconTile = ({ icon: Icon }: { icon: LucideIcon }) => (
  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary" aria-hidden="true">
    <Icon className="size-4" />
  </span>
);

const Heading = ({ icon, children }: { icon: LucideIcon; children: ReactNode }) => (
  <h4 className="mb-3 flex items-center gap-2.5 text-sm font-semibold">
    <IconTile icon={icon} />
    {children}
  </h4>
);

interface Props {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal = ({ project, onClose }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) d.showModal();
    if (!project && d.open) d.close();
  }, [project]);

  const related = (project?.posts ?? []).map(findPost).filter((p): p is Post => Boolean(p));
  const images = project?.images ?? [];

  // Content settles in block by block when the dialog opens (skipped under reduced motion).
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.04, delayChildren: reduce ? 0 : 0.05 } },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: "easeOut" } } };

  return (
    <dialog
      ref={ref}
      className="modal modal-bottom backdrop-blur-sm sm:modal-middle"
      onClose={onClose}
      aria-labelledby="project-modal-title"
    >
      {project && (
        <div className="modal-box group max-h-[92vh] w-full p-0 sm:w-11/12 sm:max-w-3xl">
          {/* Close stays reachable while scrolling */}
          <div className="sticky top-0 z-20 flex h-0 justify-end">
            <form method="dialog">
              <button
                className="btn btn-circle btn-sm m-3 border-base-content/10 bg-base-100/90 shadow-sm backdrop-blur hover:bg-base-100"
                aria-label="Close project details"
              >
                <X className="size-4" />
              </button>
            </form>
          </div>

          <ProjectCover project={project} className="h-32 md:h-36" />

          <motion.div
            key={project.id}
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-7 p-6 md:p-8"
          >
            <motion.header variants={item}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <StatusBadge project={project} />
                <span className="text-sm text-base-content/60">{project.context}</span>
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold tracking-tight md:text-3xl">
                {project.name}
              </h3>
              <p className="mt-1 text-base-content/70">{project.tagline}</p>
            </motion.header>

            <motion.p
              variants={item}
              className="rounded-r-box border-l-4 border-primary bg-primary/5 px-4 py-3 font-medium leading-relaxed"
            >
              {project.outcome}
            </motion.p>

            <motion.dl
              variants={item}
              className="grid gap-5 border-y border-base-content/10 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
            >
              <div>
                <dt className="flex items-center gap-2.5 text-sm font-semibold">
                  <IconTile icon={UserRound} />
                  My role
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-base-content/80">{project.role}</dd>
              </div>
              {project.stack.length > 0 && (
                <div>
                  <dt className="flex items-center gap-2.5 text-sm font-semibold">
                    <IconTile icon={Layers} />
                    Stack
                  </dt>
                  <dd className="mt-2.5">
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((s) => (
                        <li key={s} className={`${pill} badge-outline`}>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
            </motion.dl>

            <motion.section variants={item}>
              <Heading icon={Target}>The problem</Heading>
              <p className="leading-relaxed text-base-content/80">{project.problem}</p>
            </motion.section>

            <motion.section variants={item}>
              <Heading icon={ListChecks}>What it does</Heading>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 rounded-box bg-base-200/60 p-3 text-sm leading-relaxed transition-colors hover:bg-primary/10"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.section>

            {images.length > 0 && (
              <motion.section variants={item}>
                <Heading icon={Images}>Screenshots</Heading>
                <div className="grid gap-3 sm:grid-cols-2">
                  {images.map((src, i) => (
                    <a
                      key={src}
                      href={optimize(src, 1920)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden rounded-box border border-base-content/10"
                      aria-label={`Open ${project.name} screenshot ${i + 1} full size`}
                    >
                      <img
                        src={optimize(src, 800)}
                        alt={`${project.name} screenshot ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={450}
                        className="h-auto w-full transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </a>
                  ))}
                </div>
              </motion.section>
            )}

            {related.length > 0 && (
              <motion.section variants={item}>
                <Heading icon={BookOpen}>Engineering deep dives</Heading>
                <ul className="space-y-1.5">
                  {related.map((p) => (
                    <li key={p.slug}>
                      <SiteLink href={`/blog/${p.slug}`} className="link link-hover font-medium">
                        {p.title}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </motion.section>
            )}

            <motion.footer
              variants={item}
              className="flex flex-wrap items-center justify-between gap-3 border-t border-base-content/10 pt-5"
            >
              {project.private ? (
                <p className="flex items-center gap-2 text-sm text-base-content/60">
                  <Lock className="size-4 shrink-0" aria-hidden="true" />
                  Private company project. Source code and demo are not public.
                </p>
              ) : (
                <span />
              )}
              {(project.github || project.live) && (
                <div className="flex flex-wrap gap-2">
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
            </motion.footer>
          </motion.div>
        </div>
      )}
      <form method="dialog" className="modal-backdrop">
        <button aria-label="Close">close</button>
      </form>
    </dialog>
  );
};

export default ProjectModal;
