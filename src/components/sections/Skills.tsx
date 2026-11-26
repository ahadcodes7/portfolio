import { motion, useReducedMotion } from "framer-motion";
import { Bot, Cloud, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { skills } from "../../data/profile";
import Section from "../layout/Section";

const categoryIcons: Record<string, LucideIcon> = {
  Backend: Server,
  Frontend: LayoutTemplate,
  Database: Database,
  "Cloud / DevOps": Cloud,
  "AI & Tools": Bot,
};

// Balanced layout on large screens (6-column grid): three cards in the first row, two wider ones in the second,
// so no single category reads as "the main one". Full-stack, not backend-first.
const spanFor = (index: number) => (index < 3 ? "lg:col-span-2" : "lg:col-span-3");

/** Static, scannable skills grid. Feedback comes from hover and a light entrance, not from clicking. */
const Skills = () => {
  const reduce = useReducedMotion();

  return (
    <Section id="skills" eyebrow="Skills" title="Tools I use in production">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skills.map((group, gi) => {
          const Icon = categoryIcons[group.category] ?? Wrench;
          return (
            <motion.div
              key={group.category}
              className={`group ${spanFor(gi)}`}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: Math.min(gi * 0.05, 0.2), ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="card h-full border border-base-content/10 bg-base-100 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                <div className="card-body gap-5 p-6 md:p-7">
                  <div className="flex items-center gap-3">
                    <span
                      className="grid size-11 shrink-0 place-items-center rounded-box bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-content"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-bold tracking-tight">{group.category}</h3>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="cursor-default rounded-full border border-base-content/15 bg-base-200/50 px-3.5 py-1.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;
