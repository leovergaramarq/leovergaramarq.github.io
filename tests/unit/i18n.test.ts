import { expect, test } from "vitest";
import { en } from "@/i18n/en";
import { es } from "@/i18n/es";
import { localePath, mapLegacyHash } from "@/lib/locale";

function leafKeys(value: unknown, prefix = ""): string[] {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, nested]) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return leafKeys(nested, path);
      },
    );
  }
  return [prefix];
}

test("en and es dictionaries expose the same keys", () => {
  expect(leafKeys(es).sort()).toEqual(leafKeys(en).sort());
});

test("localePath prefixes only Spanish", () => {
  expect(localePath("en", "/")).toBe("/");
  expect(localePath("en", "/about")).toBe("/about");
  expect(localePath("es", "/")).toBe("/es");
  expect(localePath("es", "/about")).toBe("/es/about");
  expect(localePath("es", "projects")).toBe("/es/projects");
});

test("mapLegacyHash maps known hashes", () => {
  expect(mapLegacyHash("#about")).toBe("/about");
  expect(mapLegacyHash("about")).toBe("/about");
  expect(mapLegacyHash("#portfolio")).toBe("/projects");
  expect(mapLegacyHash("#contact")).toBe("/contact");
  expect(mapLegacyHash("#home")).toBe("/");
  expect(mapLegacyHash("")).toBe(null);
  expect(mapLegacyHash("#unknown")).toBe(null);
});
