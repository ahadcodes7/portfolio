import { Briefcase } from "lucide-react";
import { experience } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I've shipped">
    <ul className="timeline timeline-vertical timeline-compact timeline-snap-icon">
      {experience.map((job, idx) => (
        <li key={job.company + job.period}>
          {idx > 0 && <hr className="bg-base-content/10" />}
          <div className="timeline-middle">
            <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-content">
              <Briefcase className="size-4" aria-hidden="true" />
            </span>
          </div>
          <Reveal className="timeline-end mb-10 min-w-0 md:ml-2">
            <article className="card border border-base-content/10 bg-base-100 transition-shadow hover:shadow-lg">
              <div className="card-body p-6 md:p-8">
                <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <div>
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-base-content/70">
                      <span className="font-medium text-base-content">{job.company}</span> · {job.location}
                    </p>
                  </div>
                  <time className="font-mono text-sm text-base-content/60">{job.period}</time>
                </header>

                <div className="mt-4 grid gap-6">
                  {job.groups.map((g) => (
                    <div key={g.title}>
                      <h4 className="mb-2 text-sm font-semibold uppercase tracking-wider text-base-content/70">{g.title}</h4>
                      <ul className="space-y-2 text-base-content/80">
                        {g.bullets.map((b) => (
                          <li key={b} className="flex gap-3 leading-relaxed">
                            <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-base-content/40" aria-hidden="true" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
          {idx < experience.length - 1 && <hr className="bg-base-content/10" />}
        </li>
      ))}
    </ul>
  </Section>
);

export default Experience;
