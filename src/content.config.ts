import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const locale = z.enum(["en", "es"]);

const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    id: z.enum(["home", "about", "contact"]),
    locale,
    title: z.string(),
    description: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    authorship: z.string(),
    tags: z.array(z.string()),
    repoUrl: z.url().optional(),
    websiteUrl: z.url().optional(),
    projectUrl: z.url().optional(),
    draft: z.boolean().default(false),
    image: z.string(),
    locale,
    order: z.number(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    date: z.string(),
    lang: z.enum(["English", "Spanish"]),
    url: z.url(),
    draft: z.boolean().default(false),
    locale,
    order: z.number(),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/experience" }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    periodStart: z.string(),
    periodEnd: z.string(),
    location: z.string(),
    locale,
    order: z.number(),
    logo: z.string().optional(),
  }),
});

const education = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/education" }),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    periodStart: z.string(),
    periodEnd: z.string(),
    details: z.array(z.string()),
    locale,
    logo: z.string().optional(),
  }),
});

const skills = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/skills" }),
  schema: z.object({
    category: z.enum([
      "languages",
      "web",
      "database",
      "mobile",
      "devops",
      "other",
    ]),
    title: z.string(),
    level: z.enum(["Good", "Medium", "Basic"]),
    icon: z.string(),
    locale,
    order: z.number(),
  }),
});

export const collections = {
  pages,
  projects,
  research,
  experience,
  education,
  skills,
};
