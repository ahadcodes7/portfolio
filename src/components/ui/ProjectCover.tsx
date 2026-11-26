import type { Project } from "../../data/profile";
import { iconFor } from "./projectIcons";

// Dot texture drawn in the theme's content colour, so it reads on every theme.
const dots = {
  backgroundImage: "radial-gradient(circle, oklch(var(--bc) / 0.14) 1px, transparent 1px)",
  backgroundSize: "18px 18px",
};

/** Visual header for the case-study modal: theme-tinted gradient, dot texture, and the project icon. */
const ProjectCover = ({ project, className = "" }: { project: Project; className?: string }) => {
  const Icon = iconFor(project.id);
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-primary/20 via-primary/5 to-base-200 ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" style={dots} />
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-primary/20 blur-2xl" />
      <span className="absolute bottom-4 left-5 grid size-12 place-items-center rounded-box bg-base-100 text-primary shadow-md ring-1 ring-base-content/5 md:size-14">
        <Icon className="size-6 md:size-7" />
      </span>
    </div>
  );
};

export default ProjectCover;
