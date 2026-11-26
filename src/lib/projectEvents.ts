// Lets any section open a project's case-study modal, which is owned by the Projects section.
export const OPEN_PROJECT_EVENT = "portfolio:open-project";

export const openProject = (id: string) =>
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROJECT_EVENT, { detail: id }));
