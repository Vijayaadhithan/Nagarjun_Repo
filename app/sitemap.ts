import { nav, slugs, articlePaths, local } from "@/lib/content";
import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [...nav, ...slugs, ...articlePaths].flatMap((p) => {
    const en = "https://nakarjun.com" + local(false, p),
      ta = "https://nakarjun.com" + local(true, p);
    return [en, ta].map((url) => ({
      url,
      alternates: { languages: { en, ta } },
    }));
  });
}
