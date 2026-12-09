import { expect, test } from "vitest";
import { buildMetadata } from "@/lib/metadata";

test("buildMetadata omits twitter:site and joins canonical", () => {
  const meta = buildMetadata({
    title: "About | Leonardo Vergara",
    description: "Bio",
    canonicalPath: "/about",
    locale: "en",
  });

  expect(meta.title).toBe("About | Leonardo Vergara");
  expect(meta.description).toBe("Bio");
  expect(meta.canonical).toBe("https://leovergaramarq.github.io/about");
  expect(meta.twitterCard).toBe("summary_large_image");
  expect(meta).not.toHaveProperty("twitterSite");
  expect(meta.hreflang.en).toBe("https://leovergaramarq.github.io/about");
  expect(meta.hreflang.es).toBe("https://leovergaramarq.github.io/es/about");
  expect(meta.hreflang.default).toBe("https://leovergaramarq.github.io/about");
});
