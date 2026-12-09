import { expect, test } from "vitest";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const content = path.resolve(import.meta.dirname, "../../src/content");

async function readFrontmatter(file: string): Promise<string> {
  return readFile(file, "utf8");
}

async function collect(dir: string, filename: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      files.push(path.join(dir, entry.name, filename));
    }
  }
  return files;
}

test("26 public projects and one draft", async () => {
  const files = await collect(path.join(content, "projects"), "en.mdx");
  const bodies = await Promise.all(files.map(readFrontmatter));
  const drafts = bodies.filter((body) => /draft:\s*true/.test(body));
  const publicEntries = bodies.filter((body) => /draft:\s*false/.test(body));
  expect(files.length).toBe(27);
  expect(drafts.length).toBe(1);
  expect(publicEntries.length).toBe(26);
});

test("4 public research papers and one draft", async () => {
  const files = await collect(path.join(content, "research"), "en.md");
  const bodies = await Promise.all(files.map(readFrontmatter));
  expect(bodies.filter((body) => /draft:\s*true/.test(body)).length).toBe(1);
  expect(bodies.filter((body) => /draft:\s*false/.test(body)).length).toBe(4);
});

test("LatinHire remains Current", async () => {
  const file = await readFrontmatter(
    path.join(content, "experience/latinhire/en.md"),
  );
  expect(file).toContain("periodEnd: Current");
});
