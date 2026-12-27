// Business details in one place. Change prices and contacts here only.
export const SITE_URL = "https://www.umusaree.com";
export const WHATSAPP = "250780289113";
export const PHONE_DISPLAY = "+250 780 289 113";
export const EMAIL = "umusarea@gmail.com";
export const FACEBOOK = "https://www.facebook.com/share/1DQoeLC9Se/?mibextid=wwXIfr";
export const INSTAGRAM = "https://www.instagram.com/umusaree";

// Prices in RWF. The deposit is part of the total, paid before the driver leaves. Events are priced on request.
export const PRICES = { firstHour: 10000, extraHour: 2000, deposit: 5000 } as const;
export const MAX_HOURS = 12;
export const totalFor = (hours: number) => PRICES.firstHour + (hours - 1) * PRICES.extraHour;
export const rwf = (n: number) => `${n.toLocaleString("en-US")} RWF`;

export type Lang = "en" | "rw";
export type ServiceKey = "night" | "day" | "event";

export const SERVICE_SLUGS: Record<ServiceKey, string> = {
  night: "sober-driver-kigali",
  day: "day-driver-kigali",
  event: "event-drivers-kigali",
};
export const INFO_SLUGS = ["about", "faq", "contact", "terms-conditions"] as const;
export type InfoSlug = (typeof INFO_SLUGS)[number];

export const ALL_SLUGS: string[] = [...Object.values(SERVICE_SLUGS), ...INFO_SLUGS];

/** Path of a page in a language. An empty slug is the home page. */
export const pathFor = (lang: Lang, slug = "") =>
  (lang === "rw" ? "/rw" : "") + (slug ? `/${slug}` : "") || "/";

export const serviceFromSlug = (slug: string) =>
  (Object.keys(SERVICE_SLUGS) as ServiceKey[]).find((k) => SERVICE_SLUGS[k] === slug);

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
