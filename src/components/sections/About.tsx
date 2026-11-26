import type { ReactNode } from "react";
import { Briefcase, Gamepad2, GraduationCap, MapPin, Target, Tv } from "lucide-react";
import { FaFutbol } from "react-icons/fa6";
import { about, education, experience } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const interestIcons: Record<string, ReactNode> = {
  Football: <FaFutbol className="size-4" />,
  Gaming: <Gamepad2 className="size-4" />,
  Shows: <Tv className="size-4" />,
};

const Label = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-base-content/70">
    <span className="h-px w-6 bg-primary" aria-hidden="true" />
    {children}
  </p>
);

const job = experience[0];
const edu = education[0];

const facts = [
  { icon: MapPin, label: "Based in", value: about.basedIn },
  job && { icon: Briefcase, label: "Currently", value: `${job.role} at ${job.company}` },
  edu && {
    icon: GraduationCap,
    label: "Education",
    value: `${edu.degree}, ${edu.institution}`,
    sub: [edu.period, edu.grade].filter(Boolean).join(" · "),
  },
  { icon: Target, label: "Focus", value: about.focus },
].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; sub?: string }[];

const About = () => (
  <Section id="about" eyebrow="About" title="How I work">
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
      {/* The story */}
      <div className="min-w-0 space-y-10">
        <Reveal>
          <p className="text-xl leading-relaxed text-base-content md:text-2xl md:leading-relaxed">{about.aboutMe}</p>
        </Reveal>
        <Reveal>
          <Label>My journey</Label>
          <p className="text-lg leading-relaxed text-base-content/75">{about.journey}</p>
        </Reveal>
      </div>

      {/* At a glance */}
      <Reveal>
        <aside
          aria-label="At a glance"
          className="border-t border-base-content/10 pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-1"
        >
          <Label>At a glance</Label>
          <dl className="space-y-5">
            {facts.map(({ icon: Icon, label, value, sub }) => (
              <div key={label} className="flex gap-3">
                <span
                  className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-base-200 text-base-content/70"
                  aria-hidden="true"
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-medium uppercase tracking-wider text-base-content/60">{label}</dt>
                  <dd className="mt-0.5 font-medium leading-snug">{value}</dd>
                  {sub && <dd className="text-sm text-base-content/70">{sub}</dd>}
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </Reveal>
    </div>

    {/* Outside work: a light personal note, not a feature */}
    <Reveal className="mt-14 border-t border-base-content/10 pt-8">
      <Label>Outside work</Label>
      <ul className="grid gap-6 sm:grid-cols-3 sm:gap-8">
        {about.interests.map((i) => (
          <li key={i.label}>
            <p className="flex items-center gap-2 font-semibold">
              <span className="text-base-content/70" aria-hidden="true">
                {interestIcons[i.label]}
              </span>
              {i.label}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-base-content/70">{i.detail}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default About;
