import { useState } from "react";
import { about, education } from "../../data/profile";
import Section from "../layout/Section";
import Reveal from "../ui/Reveal";

const tabs = [
  { id: "about-me", label: "About Me", content: <p>{about.aboutMe}</p> },
  { id: "journey", label: "My Journey", content: <p>{about.journey}</p> },
  {
    id: "academic",
    label: "Academic",
    content: (
      <ul className="space-y-3">
        {education.map((e) => (
          <li key={e.degree}>
            <p className="font-semibold text-base-content">{e.degree}</p>
            <p>{e.institution}</p>
            <p className="text-sm text-base-content/60">
              {e.period}
              {e.grade && ` · ${e.grade}`}
            </p>
          </li>
        ))}
      </ul>
    ),
  },
];

const About = () => {
  const [active, setActive] = useState(0);

  return (
    <Section id="about" eyebrow="About" title="How I work">
      <Reveal>
        <div className="card border border-base-content/10 bg-base-100">
          <div className="card-body gap-6 p-6 md:p-10">
            <div role="tablist" aria-label="About sections" className="tabs tabs-boxed max-w-full w-fit overflow-x-auto bg-base-200">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  id={`tab-${t.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active === i}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      const next = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
                      setActive(next);
                      document.getElementById(`tab-${tabs[next].id}`)?.focus();
                    }
                  }}
                  className={`tab whitespace-nowrap ${active === i ? "tab-active" : ""}`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div
              id={`panel-${tabs[active].id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tabs[active].id}`}
              className="max-w-3xl text-lg leading-relaxed text-base-content/80"
            >
              {tabs[active].content}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default About;
