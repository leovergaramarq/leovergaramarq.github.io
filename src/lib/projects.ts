import type { ProjectEntry } from "./types";

export function filterProjectsByTag(
  list: ProjectEntry[],
  tag: string | undefined,
): ProjectEntry[] {
  if (tag === undefined || tag === "") return list;
  return list.filter((project) => project.tags.includes(tag));
}

export function uniqueTags(list: ProjectEntry[]): string[] {
  return [...new Set(list.flatMap((project) => project.tags))];
}
