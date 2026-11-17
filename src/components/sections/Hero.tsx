import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { person, projects } from "../../data/profile";

const stats = [
  { value: "1.5 yrs", label: "Production experience" },
  { value: "25", label: "Businesses on Sadahisab" },
  { value: `${projects.filter((p) => p.context === "DevVibe").length}`, label: "Products built at DevVibe" },
];

const Hero = () => {
  const reduce = useReducedMotion();
  const item = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: Math.min(i * 0.05, 0.2), ease: "easeOut" },
        };

  return (
    <section id="home" aria-label="Introduction" className="relative -mt-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-dots absolute inset-0" />
        <div className="bg-radial-fade absolute inset-0" />
      </div>

      <div className="mx-auto flex min-h-[min(92vh,52rem)] max-w-6xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6">
        <motion.div {...item(0)} className="mb-6 flex flex-wrap items-center gap-2">
          <span className="badge badge-outline gap-1.5 py-3">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            {person.availability}
          </span>
          <span className="badge badge-ghost gap-1 py-3">
            <MapPin className="size-3" aria-hidden="true" />
            {person.location}
          </span>
        </motion.div>

        <motion.p {...item(1)} className="mb-4 font-mono text-sm text-base-content/70">
          {person.name} — {person.role}
        </motion.p>

        <motion.h1
          {...item(2)}
          className="max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
        >
          {person.headline}
        </motion.h1>

        <motion.p {...item(3)} className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/70 md:text-xl">
          {person.subheadline}
        </motion.p>

        <motion.div {...item(4)} className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">
            View projects
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a href={person.resumeUrl} download className="btn btn-outline">
            <Download className="size-4" aria-hidden="true" />
            Download CV
          </a>
          <a href="#contact" className="btn btn-ghost">
            <Mail className="size-4" aria-hidden="true" />
            Contact
          </a>
        </motion.div>

        <motion.dl
          {...item(5)}
          className="mt-16 grid max-w-2xl grid-cols-3 gap-4 border-t border-base-content/10 pt-8"
        >
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs text-base-content/60 md:text-sm">{s.label}</dt>
              <dd className="text-2xl font-bold tracking-tight md:text-3xl">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};

export default Hero;
