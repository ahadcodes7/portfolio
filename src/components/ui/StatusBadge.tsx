import type { Project, ProjectStatus } from "../../data/profile";
import { pill } from "./pill";

const styles: Record<ProjectStatus, string> = {
  Production: "badge-success",
  Completed: "badge-ghost",
};

/** Status badge for a project. Private projects get no pill; the modal explains why there are no links. */
const StatusBadge = ({ project }: { project: Project }) =>
  project.status ? <span className={`${pill} ${styles[project.status]}`}>{project.status}</span> : null;

export default StatusBadge;
