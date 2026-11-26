import { BriefcaseBusiness, FolderKanban, HeartHandshake, PackageCheck, Store, type LucideIcon } from "lucide-react";

/** One icon per project id, shared by Experience and Skills. */
const projectIcons: Record<string, LucideIcon> = {
  sadahisab: Store,
  held: HeartHandshake,
  emass: PackageCheck,
  joblix: BriefcaseBusiness,
};

export const iconFor = (id?: string): LucideIcon => (id && projectIcons[id]) || FolderKanban;
