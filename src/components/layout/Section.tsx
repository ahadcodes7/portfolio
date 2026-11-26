import type { ReactNode } from "react";
import Reveal from "../ui/Reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

const Section = ({ id, eyebrow, title, intro, children, className = "" }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`py-20 md:py-28 ${className}`}>
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Reveal className="mb-10 md:mb-14 max-w-2xl">
        <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-base-content/70">
          <span className="h-px w-6 bg-primary" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="text-3xl md:text-4xl font-bold tracking-tight">
          {title}
        </h2>
        {intro && <p className="mt-4 text-base-content/70 leading-relaxed">{intro}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
