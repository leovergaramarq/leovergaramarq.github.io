import { site } from "./site";
import { localePath } from "./locale";
import type { Locale } from "./types";

export type MetadataInput = {
  title: string;
  description: string;
  canonicalPath: string;
  locale: Locale;
  ogImage?: string;
  noindex?: boolean;
};

export type Metadata = {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogLocale: "en_US" | "es_CO";
  twitterCard: "summary_large_image";
  robots: string;
  hreflang: {
    en: string;
    es: string;
    default: string;
  };
};

function absoluteUrl(path: string): string {
  if (path === "/") return site.url;
  return `${site.url}${path}`;
}

function pathForLocale(locale: Locale, canonicalPath: string): string {
  const unprefixed =
    canonicalPath === "/es" || canonicalPath.startsWith("/es/")
      ? canonicalPath === "/es"
        ? "/"
        : canonicalPath.slice(3)
      : canonicalPath;
  return localePath(locale, unprefixed || "/");
}

export function buildMetadata(input: MetadataInput): Metadata {
  const canonical = absoluteUrl(
    input.canonicalPath === "/" ? "/" : input.canonicalPath,
  );

  return {
    title: input.title,
    description: input.description,
    canonical,
    ogImage: absoluteUrl(input.ogImage ?? "/og/default.png"),
    ogLocale: input.locale === "es" ? "es_CO" : "en_US",
    twitterCard: "summary_large_image",
    robots: input.noindex ? "noindex, nofollow" : "index, follow",
    hreflang: {
      en: absoluteUrl(pathForLocale("en", input.canonicalPath)),
      es: absoluteUrl(pathForLocale("es", input.canonicalPath)),
      default: absoluteUrl(pathForLocale("en", input.canonicalPath)),
    },
  };
}
