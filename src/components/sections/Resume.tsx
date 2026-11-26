import { Download, Eye, FileText } from "lucide-react";
import { person } from "../../data/profile";
import Reveal from "../ui/Reveal";

/** Slim download band. Education and current role live in About, so nothing is repeated here. */
const Resume = () => (
  <section id="resume" aria-labelledby="resume-title" className="py-12 md:py-16">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Reveal>
        <div className="flex flex-col gap-6 rounded-box bg-base-200 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div className="flex items-center gap-4">
            <span
              className="grid size-12 shrink-0 place-items-center rounded-box bg-primary text-primary-content"
              aria-hidden="true"
            >
              <FileText className="size-6" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-base-content/70">Resume</p>
              <h2 id="resume-title" className="text-xl font-bold tracking-tight md:text-2xl">
                Prefer a PDF?
              </h2>
              <p className="text-sm text-base-content/70">Experience, projects, and education in one page.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={person.resumeUrl}
              download
              className="btn btn-primary"
              data-umami-event="cv-download"
              data-umami-event-from="resume"
              data-umami-event-action="download"
            >
              <Download className="size-4" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={person.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
              data-umami-event="cv-download"
              data-umami-event-from="resume"
              data-umami-event-action="view"
            >
              <Eye className="size-4" aria-hidden="true" />
              View
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Resume;
