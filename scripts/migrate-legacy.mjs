import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  education,
  experience,
  skills as skillsByCategory,
} from "../../task/repos/leovergaramarq.github.io/js/contents/about.contents.js";
import {
  projects,
  research,
} from "../../task/repos/leovergaramarq.github.io/js/contents/portfolio.contents.js";

const root = path.resolve(import.meta.dirname, "..");
const contentRoot = path.join(root, "src/content");

function yamlString(value) {
  const text = String(value);
  if (
    text.includes(":") ||
    text.includes("#") ||
    text.includes("'") ||
    text.includes('"') ||
    text.includes("\n") ||
    text.startsWith(" ")
  ) {
    return JSON.stringify(text);
  }
  return text;
}

function yamlValue(value, indent) {
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return value
      .map(
        (item) =>
          `\n${indent}- ${typeof item === "string" ? yamlString(item) : item}`,
      )
      .join("");
  }
  if (value === undefined || value === null) return "";
  if (typeof value === "boolean" || typeof value === "number")
    return String(value);
  return yamlString(value);
}

function toYaml(data) {
  return Object.entries(data)
    .filter(
      ([, value]) => value !== undefined && value !== null && value !== "",
    )
    .map(([key, value]) => {
      const rendered = yamlValue(value, "  ");
      if (rendered.startsWith("\n")) return `${key}:${rendered}`;
      return `${key}: ${rendered}`;
    })
    .join("\n");
}

function fixTypos(text) {
  return text
    .replaceAll("Machine leaning", "Machine learning")
    .replaceAll("Disord", "Discord")
    .replaceAll("TailwindJS", "Tailwind CSS")
    .replaceAll("Javascript", "JavaScript");
}

function imageName(img) {
  return img.split("/").pop() ?? img;
}

function projectSlug(project) {
  const file = imageName(project.img).replace(/\.png$/, "");
  if (file === "this") return "my-portfolio";
  return file;
}

function researchSlug(item, index) {
  const map = [
    "eyeland-ieee",
    "eyeland-accessible-software",
    "covid-19-recovery-ml",
    "maximum-independent-set",
    "collision-detection",
  ];
  return map[index] ?? `research-${index}`;
}

const categoryMap = {
  "skills-lang": "languages",
  "skills-web": "web",
  "skills-db": "database",
  "skills-mob": "mobile",
  "skills-devops": "devops",
  "skills-other": "other",
};

async function writeEntry(rel, frontmatter, body = "") {
  const file = path.join(contentRoot, rel);
  await mkdir(path.dirname(file), { recursive: true });
  const content = `---\n${toYaml(frontmatter)}\n---\n${body ? `\n${body.trim()}\n` : ""}`;
  await writeFile(file, content);
}

async function main() {
  for (const [index, project] of projects.entries()) {
    const slug = projectSlug(project);
    const description = fixTypos(project.description);
    await writeEntry(
      `projects/${slug}/en.mdx`,
      {
        title: project.title,
        description,
        authorship: project.authorship,
        tags: project.tags.map((tag) => fixTypos(tag)),
        repoUrl: project.repoUrl || undefined,
        websiteUrl: project.websiteUrl || undefined,
        projectUrl: project.projectUrl || undefined,
        draft: Boolean(project.hide),
        image: imageName(project.img),
        locale: "en",
        order: index,
      },
      description,
    );
  }

  for (const [index, item] of research.entries()) {
    await writeEntry(`research/${researchSlug(item, index)}/en.md`, {
      title: item.title,
      authors: item.authors,
      date: item.date,
      lang: item.lang,
      url: item.url,
      draft: Boolean(item.hide),
      locale: "en",
      order: index,
    });
  }

  for (const [index, item] of experience.entries()) {
    const slug = item.company
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    await writeEntry(
      `experience/${slug}/en.md`,
      {
        title: item.title,
        company: item.company,
        periodStart: item.period[0],
        periodEnd: item.period[1],
        location: item.location,
        locale: "en",
        order: index,
        logo: imageName(item.img),
      },
      item.description,
    );
  }

  for (const item of education) {
    await writeEntry("education/uninorte/en.md", {
      degree: item.degree,
      institution: item.on,
      periodStart: item.period[0],
      periodEnd: item.period[1],
      details: item.details,
      locale: "en",
      logo: imageName(item.img),
    });
  }

  let skillOrder = 0;
  for (const [key, list] of Object.entries(skillsByCategory)) {
    const category = categoryMap[key];
    for (const skill of list) {
      const slug = skill.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      await writeEntry(`skills/${slug}/en.md`, {
        category,
        title: fixTypos(skill.title),
        level: skill.level,
        icon: imageName(skill.icon),
        locale: "en",
        order: skillOrder,
      });
      skillOrder += 1;
    }
  }
}

await main();
