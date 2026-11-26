import { useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Building2, CheckCircle2, ChevronDown } from "lucide-react";
import { experience, projects, type Experience as Job, type ExperienceGroup, type Project } from "../../data/profile";
import Section from "../layout/Section";
import { pill } from "../ui/pill";
import { iconFor } from "../ui/projectIcons";
import { openProject } from "../../lib/projectEvents";

/** Bullets shown before "Show more"; the data lists them most important first. */
const VISIBLE_BULLETS = 3;

const Bullet = ({ text }: { text: string }) => (
  <li className="flex gap-3 leading-relaxed text-base-content/85">
    <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" />
    <span>{text}</span>
  </li>
);

/** Inclusive month count, LinkedIn style: "1 yr 5 mos". */
const tenure = (start: string, end?: string) => {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};

// Layout: content column starts after a gutter; nodes sit centred on the rail inside it.
// Phones: gutter 3.5rem, node size-10 (centre 1.25rem). md+: gutter 5rem, node size-12 (centre 1.5rem).
const nodeBase =
  "absolute -left-14 top-0 grid size-10 place-items-center rounded-full ring-4 ring-base-100 md:-left-20 md:size-12";

const slideIn = (reduce: boolean, delay = 0) =>
  reduce
    ? {}
    : {
        initial: { opacity: 0, x: -32 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, amount: 0.25 },
        transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

/** First point on the rail: the role itself, kept to a slim row. */
const RoleRow = ({ job, reduce }: { job: Job; reduce: boolean }) => (
  <motion.li {...slideIn(reduce)} className="relative">
    <span className={`${nodeBase} bg-primary text-primary-content shadow-md`} aria-hidden="true">
      <Building2 className="size-5" />
    </span>
    <div className="flex min-h-10 flex-col gap-2 md:min-h-12 md:flex-row md:items-center md:justify-between md:gap-6">
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-tight tracking-tight md:text-2xl">{job.role}</h3>
        <p className="text-sm text-base-content/70">
          <span className="font-semibold text-base-content">{job.company}</span> · {job.location}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2">
        {!job.end && (
          <span className={`${pill} badge-success gap-1.5`}>
            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
            Current
          </span>
        )}
        <p className="font-mono text-sm text-base-content/70">
          <time>{job.period}</time> · {tenure(job.start, job.end)}
        </p>
      </div>
    </div>
  </motion.li>
);

const ProjectItem = ({
  group,
  index,
  reduce,
}: {
  group: ExperienceGroup & { project?: Project };
  index: number;
  reduce: boolean;
}) => {
  const ref = useRef<HTMLLIElement>(null);
  // Lights up once the item passes ~60% of the viewport, roughly where the rail fill is.
  const reached = useInView(ref, { once: true, margin: "0px 0px -40% 0px" });
  const active = reduce || reached;
  const Icon = iconFor(group.projectId);
  const name = group.project?.name ?? group.title;
  const [expanded, setExpanded] = useState(false);
  const shown = group.bullets.slice(0, VISIBLE_BULLETS);
  const extra = group.bullets.slice(VISIBLE_BULLETS);
  const extraId = `${group.projectId ?? index}-more`;

  return (
    <li ref={ref} className="relative">
      <motion.span
        aria-hidden="true"
        animate={active ? { scale: [0.85, 1.12, 1] } : { scale: 0.85 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`${nodeBase} top-5 transition-colors duration-300 ${
          active
            ? "bg-primary text-primary-content shadow-lg"
            : "border border-base-content/15 bg-base-200 text-base-content/50"
        }`}
      >
        <Icon className="size-5" />
      </motion.span>

      <motion.article {...slideIn(reduce, 0.05)}>
        <div
          className={`card border bg-base-100 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl ${
            active ? "border-primary/30 shadow-md" : "border-base-content/10"
          }`}
        >
          <div className="card-body gap-0 p-5 md:p-7">
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-base-content/60">
                  {String(index + 1).padStart(2, "0")} · Project
                </p>
                <h4 className="mt-1 text-xl font-bold tracking-tight md:text-2xl">{name}</h4>
                {group.project && <p className="mt-0.5 text-base-content/70">{group.project.tagline}</p>}
              </div>
              {group.project && (
                <button
                  type="button"
                  onClick={() => group.project && openProject(group.project.id)}
                  className="btn btn-outline btn-sm shrink-0"
                >
                  Case study
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <ul className="mt-5 space-y-3">
              {shown.map((b) => (
                <Bullet key={b} text={b} />
              ))}
            </ul>

            {extra.length > 0 && (
              <>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.ul
                      id={extraId}
                      key="more"
                      className="space-y-3 overflow-hidden pt-3"
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
                    >
                      {extra.map((b) => (
                        <Bullet key={b} text={b} />
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={extraId}
                  onClick={() => setExpanded((v) => !v)}
                  className="btn btn-ghost btn-sm -ml-3 mt-3 w-fit gap-1.5 text-base-content/70"
                >
                  {expanded ? "Show less" : `Show ${extra.length} more`}
                  <ChevronDown
                    className={`size-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </>
            )}

            {group.project && (
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-base-content/10 pt-4" aria-label={`${name} stack`}>
                {group.project.stack.map((s) => (
                  <li key={s} className={`${pill} badge-outline`}>
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </motion.article>
    </li>
  );
};

const JobTimeline = ({ job }: { job: Job }) => {
  const reduce = !!useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const groups = job.groups.map((g) => ({ ...g, project: projects.find((p) => p.id === g.projectId) }));

  return (
    <ol ref={listRef} className="relative space-y-10 pl-14 md:space-y-12 md:pl-20">
      {/* Rail: grey track plus a primary fill that follows scroll, centred on the nodes. */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-5 top-5 w-0.5 -translate-x-1/2 rounded-full bg-base-content/10 md:left-6 md:top-6"
      />
      <motion.span
        aria-hidden="true"
        style={{ scaleY: reduce ? 1 : fill }}
        className="absolute bottom-0 left-5 top-5 w-0.5 origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-primary to-primary/50 md:left-6 md:top-6"
      />

      <RoleRow job={job} reduce={reduce} />
      {groups.map((g, i) => (
        <ProjectItem key={g.title} group={g} index={i} reduce={reduce} />
      ))}
    </ol>
  );
};

const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I've shipped">
    <div className="space-y-20">
      {experience.map((job) => (
        <JobTimeline key={job.company + job.period} job={job} />
      ))}
    </div>
  </Section>
);

export default Experience;
