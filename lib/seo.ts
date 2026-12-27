import type { Metadata } from "next";
import { content } from "./content";
import { SITE_URL, pathFor, serviceFromSlug, type InfoSlug, type Lang } from "./site";

export function metadataFor(lang: Lang, slug = ""): Metadata {
  const c = content[lang];
  const service = serviceFromSlug(slug);
  const page = !slug ? c.home : service ? c.services[service] : c.info[slug as InfoSlug];
  const url = pathFor(lang, slug);
  const image = { url: "/og.png", width: 1200, height: 630, alt: content.en.home.h1 };
  return {
    metadataBase: new URL(SITE_URL),
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: url,
      languages: { en: pathFor("en", slug), rw: pathFor("rw", slug), "x-default": pathFor("en", slug) },
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: "Umusare",
      type: "website",
      locale: lang === "rw" ? "rw_RW" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: page.metaTitle, description: page.metaDescription, images: ["/og.png"] },
    icons: { icon: "/icon.svg" },
    verification: {
      // One code per Google account that manages the site in Search Console.
      google: ["ZVP3PoO1QjQdYrlRRf9m566B4Y0LauI67NgQTxMhk1U", "AxzDag5Jjf0J4OukqY6VgOPdOopop3ywZ-9I1fn4JNE"],
      other: { "facebook-domain-verification": "p0peu1m38q3o0fu4aa2u669fnu2aa6" },
    },
  };
}
