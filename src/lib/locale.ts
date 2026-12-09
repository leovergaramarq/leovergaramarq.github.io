import type { Locale } from "./types";

export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return normalized;
  }
  if (normalized === "/") return "/es";
  return `/es${normalized}`;
}

const HASH_MAP: Record<string, string> = {
  about: "/about",
  portfolio: "/projects",
  contact: "/contact",
  home: "/",
};

export function mapLegacyHash(hash: string): string | null {
  if (!hash) return null;
  const key = hash.startsWith("#") ? hash.slice(1) : hash;
  return HASH_MAP[key] ?? null;
}
