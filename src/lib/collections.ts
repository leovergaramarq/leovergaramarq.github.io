import { getCollection } from "astro:content";
import type { ProjectEntry, ResearchEntry } from "./types";

export function slugFromEntryId(id: string): string {
  return id.replace(/\/(en|es)$/, "");
}

export async function loadProjects(): Promise<ProjectEntry[]> {
  const entries = await getCollection("projects");
  return entries.map((entry) => ({
    slug: slugFromEntryId(entry.id),
    locale: entry.data.locale,
    title: entry.data.title,
    description: entry.data.description,
    authorship: entry.data.authorship,
    tags: entry.data.tags,
    repoUrl: entry.data.repoUrl,
    websiteUrl: entry.data.websiteUrl,
    projectUrl: entry.data.projectUrl,
    draft: entry.data.draft,
    image: entry.data.image,
    order: entry.data.order,
  }));
}

export async function loadResearch(): Promise<ResearchEntry[]> {
  const entries = await getCollection("research");
  return entries.map((entry) => ({
    slug: slugFromEntryId(entry.id),
    locale: entry.data.locale,
    title: entry.data.title,
    authors: entry.data.authors,
    date: entry.data.date,
    lang: entry.data.lang,
    url: entry.data.url,
    draft: entry.data.draft,
    order: entry.data.order,
  }));
}

export async function loadPages() {
  const entries = await getCollection("pages");
  return entries.map((entry) => ({
    slug: entry.data.id,
    locale: entry.data.locale,
    title: entry.data.title,
    description: entry.data.description,
    body: entry.body,
  }));
}

export { getCollection };
