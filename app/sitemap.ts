import type { MetadataRoute } from "next";
import { ALL_SLUGS, SITE_URL, pathFor } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...ALL_SLUGS].flatMap((slug) => {
    const languages = { en: SITE_URL + pathFor("en", slug), rw: SITE_URL + pathFor("rw", slug) };
    return [languages.en, languages.rw].map((url) => ({ url, alternates: { languages } }));
  });
}
