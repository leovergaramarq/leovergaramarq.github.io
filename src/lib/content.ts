import type { Locale, LocalizedEntry } from "./types";

export function getLocalizedEntry<T extends LocalizedEntry>(
  entries: T[],
  slug: string,
  locale: Locale,
): T | undefined {
  const exact = entries.find(
    (entry) => entry.slug === slug && entry.locale === locale,
  );
  if (exact) return exact;
  if (locale === "es") {
    return entries.find(
      (entry) => entry.slug === slug && entry.locale === "en",
    );
  }
  return undefined;
}

export function requireLocalized<T extends LocalizedEntry>(
  entries: T[],
  slug: string,
  locale: Locale,
): T {
  const found = getLocalizedEntry(entries, slug, locale);
  if (!found) {
    throw new Error(
      `Missing required "${slug}" content for locale "${locale}" (no English fallback)`,
    );
  }
  return found;
}

function byOrder<T extends LocalizedEntry>(a: T, b: T): number {
  return (a.order ?? 0) - (b.order ?? 0);
}

export function getPublicByLocale<T extends LocalizedEntry>(
  entries: T[],
  locale: Locale,
): T[] {
  const published = entries.filter((entry) => !entry.draft);
  const slugs = [...new Set(published.map((entry) => entry.slug))];
  const selected: T[] = [];

  for (const slug of slugs) {
    const picked = getLocalizedEntry(published, slug, locale);
    if (picked) selected.push(picked);
  }

  return selected.sort(byOrder);
}

export function getPublicProjects<T extends LocalizedEntry>(
  entries: T[],
  locale: Locale,
): T[] {
  return getPublicByLocale(entries, locale);
}
