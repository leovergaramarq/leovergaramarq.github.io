import { expect, test } from "vitest";
import { site } from "@/lib/site";
import {
  getLocalizedEntry,
  getPublicProjects,
  requireLocalized,
} from "@/lib/content";
import { filterProjectsByTag } from "@/lib/projects";
import type { ProjectEntry } from "@/lib/types";

const projects: ProjectEntry[] = [
  {
    slug: "eyeland",
    locale: "en",
    title: "Eyeland",
    description: "Inclusive English learning.",
    authorship: "Developer",
    tags: ["Full-Stack", "ReactJS"],
    draft: false,
    image: "eyeland.png",
    order: 0,
  },
  {
    slug: "eyeland",
    locale: "es",
    title: "Eyeland ES",
    description: "Aprendizaje inclusivo.",
    authorship: "Developer",
    tags: ["Full-Stack", "ReactJS"],
    draft: false,
    image: "eyeland.png",
    order: 0,
  },
  {
    slug: "paidify",
    locale: "en",
    title: "Paidify",
    description: "Payments.",
    authorship: "Co-author",
    tags: ["Node.js"],
    draft: false,
    image: "paidify.png",
    order: 1,
  },
  {
    slug: "my-portfolio",
    locale: "en",
    title: "My Portfolio",
    description: "This site.",
    authorship: "Author",
    tags: ["HTML"],
    draft: true,
    image: "this.png",
    order: 99,
  },
];

test("public email is the UI address and socials omit twitter", () => {
  expect(site.email).toBe("leovergaramarq@gmail.com");
  const socialIds: string[] = site.socials.map((item) => item.id);
  expect(socialIds).not.toContain("twitter");
  expect(socialIds).not.toContain("x");
});

test("getPublicProjects excludes drafts and prefers requested locale", () => {
  const en = getPublicProjects(projects, "en");
  expect(en.map((p) => p.slug)).toEqual(["eyeland", "paidify"]);
  expect(en.find((p) => p.slug === "eyeland")?.title).toBe("Eyeland");

  const es = getPublicProjects(projects, "es");
  expect(es.map((p) => p.slug)).toEqual(["eyeland", "paidify"]);
  expect(es.find((p) => p.slug === "eyeland")?.title).toBe("Eyeland ES");
  expect(es.find((p) => p.slug === "paidify")?.locale).toBe("en");
});

test("getLocalizedEntry falls back from es to en", () => {
  const paidifyEs = getLocalizedEntry(projects, "paidify", "es");
  expect(paidifyEs?.locale).toBe("en");
  expect(paidifyEs?.title).toBe("Paidify");
});

test("requireLocalized throws when English is missing", () => {
  expect(() => requireLocalized(projects, "missing", "en")).toThrow(
    /Missing required/,
  );
});

test("filterProjectsByTag", () => {
  const published = getPublicProjects(projects, "en");
  expect(filterProjectsByTag(published, "ReactJS").map((p) => p.slug)).toEqual([
    "eyeland",
  ]);
  expect(filterProjectsByTag(published, undefined)).toEqual(published);
  expect(filterProjectsByTag(published, "")).toEqual(published);
  expect(filterProjectsByTag(published, "Unknown")).toEqual([]);
});
