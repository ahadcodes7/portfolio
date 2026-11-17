import { skills } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const Skills = () => (
  <Section id="skills" eyebrow="Skills" title="Tools I use in production">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((group, i) => (
        <Reveal key={group.category} delay={i * 0.04}>
          <div className="card h-full border border-base-content/10 bg-base-100 transition-colors hover:border-primary/40">
            <div className="card-body p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-base-content/60">{group.category}</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <li key={s} className="badge badge-lg badge-ghost font-medium">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
