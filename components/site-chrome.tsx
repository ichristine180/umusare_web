import Image from "next/image";
import Link from "next/link";
import { content } from "@/lib/content";
import {
  EMAIL, FACEBOOK, INSTAGRAM, PHONE_DISPLAY, SERVICE_SLUGS, WHATSAPP, pathFor, whatsappLink,
  type Lang, type ServiceKey,
} from "@/lib/site";

export function Header({ lang, slug }: { lang: Lang; slug: string }) {
  const { ui, services } = content[lang];
  const other: Lang = lang === "en" ? "rw" : "en";
  return (
    <header className="border-b border-line bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
        {ui.skip}
      </a>
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6">
        <Link href={pathFor(lang)} className="flex min-h-11 items-center gap-2 text-lg font-bold text-ink">
          <Image src="/icon.svg" alt="" width={30} height={30} />
          Umusare
        </Link>
        <nav aria-label={ui.menu} className="order-3 -mx-3 flex w-full flex-wrap md:order-none md:mx-0 md:w-auto">
          {(Object.keys(SERVICE_SLUGS) as ServiceKey[]).map((k) => (
            <Link
              key={k}
              href={pathFor(lang, SERVICE_SLUGS[k])}
              aria-current={slug === SERVICE_SLUGS[k] ? "page" : undefined}
              className="flex min-h-11 items-center px-3 text-sm text-ink hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline"
            >
              {services[k].nav}
            </Link>
          ))}
        </nav>
        {/* A normal link: the two languages use separate root layouts. */}
        <a href={pathFor(other, slug)} lang={other} hrefLang={other} className="flex min-h-11 items-center text-sm font-semibold text-ink underline">
          {ui.otherLang}
        </a>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const { ui, form } = content[lang];
  const links = [
    ["about", ui.about], ["faq", ui.faq], ["contact", ui.contact], ["terms-conditions", ui.terms],
  ] as const;
  const cls = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-8 py-12 md:grid-cols-2">
        <div>
          <p className="font-bold">Umusare, Kigali</p>
          <p className="mt-3 text-sm text-mist">{ui.callUs}</p>
          <div className="flex flex-col items-start">
            <a className={cls} href={whatsappLink(form.greeting)}>WhatsApp</a>
            <a className={cls} href={`tel:+${WHATSAPP}`}>{PHONE_DISPLAY}</a>
            <a className={cls} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
        </div>
        <nav aria-label="Umusare" className="grid grid-cols-2 content-start gap-x-6">
          {links.map(([slug, label]) => (
            <Link key={slug} className={cls} href={pathFor(lang, slug)}>{label}</Link>
          ))}
          <a className={cls} href={FACEBOOK}>Facebook</a>
          <a className={cls} href={INSTAGRAM}>Instagram</a>
        </nav>
      </div>
    </footer>
  );
}
