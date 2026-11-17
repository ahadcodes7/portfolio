import { Download, GraduationCap, FileText } from "lucide-react";
import { education, experience, person } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const Resume = () => {
  const current = experience[0];

  return (
    <Section id="resume" eyebrow="Resume" title="At a glance">
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <div className="card h-full border border-base-content/10 bg-base-100">
            <div className="card-body p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-base-content/60">
                <GraduationCap className="size-4" aria-hidden="true" />
                Education
              </h3>
              <ul className="mt-2 space-y-4">
                {education.map((e) => (
                  <li key={e.degree} className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <p className="text-lg font-semibold">{e.degree}</p>
                      <p className="text-base-content/70">{e.institution}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-base-content/60">{e.period}</p>
                      {e.grade && <span className="badge badge-primary badge-outline mt-1">{e.grade}</span>}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="divider my-2" />

              <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">Current role</h3>
              <p className="mt-1">
                <span className="font-semibold">{current.role}</span>
                <span className="text-base-content/70">
                  {" "}
                  · {current.company} · {current.period}
                </span>
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="card h-full bg-primary text-primary-content">
            <div className="card-body justify-between p-6 md:p-8">
              <div>
                <FileText className="size-8 opacity-80" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold">Full resume</h3>
                <p className="mt-2 opacity-80">Experience, projects, and education in one PDF.</p>
              </div>
              <a
                href={person.resumeUrl}
                download
                className="btn mt-6 border-none bg-primary-content text-primary hover:bg-primary-content/90"
              >
                <Download className="size-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default Resume;
