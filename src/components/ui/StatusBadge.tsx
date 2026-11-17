import { Lock } from "lucide-react";
import type { Project, ProjectStatus } from "../../data/profile";

const styles: Record<ProjectStatus, string> = {
  Production: "badge-success",
  Completed: "badge-ghost",
};

/** Status + visibility badges for a project. */
const StatusBadge = ({ project }: { project: Project }) => (
  <>
    {project.status && (
      <span className={`badge badge-sm font-medium ${styles[project.status]}`}>{project.status}</span>
    )}
    {project.private && (
      <span className="badge badge-sm badge-outline gap-1 font-medium">
        <Lock className="size-3" aria-hidden="true" />
        Private
      </span>
    )}
  </>
);

export default StatusBadge;
