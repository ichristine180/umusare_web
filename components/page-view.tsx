import Image from "next/image";
import Link from "next/link";
import { content, type QA } from "@/lib/content";
import {
  EMAIL, PHONE_DISPLAY, PRICES, SERVICE_SLUGS, SITE_URL, WHATSAPP, pathFor, serviceFromSlug, whatsappLink,
  type InfoSlug, type Lang, type ServiceKey,
} from "@/lib/site";
import { BookingForm } from "./booking-form";
import { JsonLd } from "./json-ld";
import { Footer, Header } from "./site-chrome";

const KEYS = Object.keys(SERVICE_SLUGS) as ServiceKey[];

export function PageView({ lang, slug = "" }: { lang: Lang; slug?: string }) {
  const service = serviceFromSlug(slug);
  return (
    <>
      <Header lang={lang} slug={slug} />
      <main id="main">
        {!slug ? <Home lang={lang} /> : service ? <ServicePage lang={lang} k={service} /> : <InfoPage lang={lang} slug={slug as InfoSlug} />}
      </main>
      <Footer lang={lang} />
    </>
  );
}

function Hero({ lang, title, intro, price, k }: { lang: Lang; title: string; intro: string; price?: string; k: ServiceKey }) {
  const c = content[lang];
  return (
    <section className="bg-ink text-white">
      <div className="wrap grid gap-10 py-10 md:grid-cols-[1fr_minmax(0,26rem)] md:gap-14 md:py-16">
        <div className="flex flex-col">
          <h1 className="max-w-[14ch] text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-mist">{intro}</p>
          {price && <p className="mt-5 text-lg font-semibold text-brand">{price}</p>}
          <a href="#book" className="btn mt-6 self-start md:hidden">{c.ui.book}</a>
          <div className="relative mt-8 aspect-[3/2] w-full overflow-hidden rounded-lg md:mt-10">
            <Image src="/driver.jpeg" alt="" fill priority sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
          </div>
        </div>
        <div className="self-start">
          <BookingForm
            key={k} lang={lang} text={c.form} title={c.services.event.name} isEvent={k === "event"}
            eventHref={pathFor(lang, SERVICE_SLUGS.event)}
          />
        </div>
      </div>
    </section>
  );
}

function ServiceList({ lang, keys }: { lang: Lang; keys: ServiceKey[] }) {
  const c = content[lang];
  return (
    <ul className="mt-6 divide-y divide-line border-y border-line">
      {keys.map((k) => {
        const s = c.services[k];
        return (
          <li key={k} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[14rem_1fr_15rem]">
            <h3 className="text-xl font-bold">
              <Link className="underline decoration-brand decoration-2 underline-offset-4 hover:decoration-4" href={pathFor(lang, SERVICE_SLUGS[k])}>
                {s.name}
              </Link>
            </h3>
            <p className="max-w-[48ch]">{s.short}</p>
            <p><span className="block font-semibold">{s.price}</span><span className="text-sm text-soft">{s.priceNote}</span></p>
          </li>
        );
      })}
    </ul>
  );
}

function Home({ lang }: { lang: Lang }) {
  const { home } = content[lang];
  return (
    <>
      <Hero lang={lang} title={home.h1} intro={home.intro} k="night" />
      <section className="wrap py-14"><h2 className="h2">{home.choose}</h2><ServiceList lang={lang} keys={KEYS} /></section>
      <section className="bg-tint">
        <div className="wrap py-14">
          <h2 className="h2">{home.howTitle}</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {home.how.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden className="text-3xl font-bold text-rust">{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 max-w-[38ch]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap grid gap-8 py-14 md:grid-cols-[18rem_1fr]">
        <h2 className="h2">{home.trustTitle}</h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {home.trust.map((t) => (
            <div key={t.title}><dt className="font-bold">{t.title}</dt><dd className="mt-1 max-w-[42ch]">{t.body}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}

function Questions({ items }: { items: QA[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((x) => (
        <details key={x.q} className="group">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 font-semibold">
            {x.q}<span aria-hidden className="text-2xl font-normal text-rust group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[62ch] pb-5">{x.a}</p>
        </details>
      ))}
    </div>
  );
}

function ServicePage({ lang, k }: { lang: Lang; k: ServiceKey }) {
  const c = content[lang];
  const s = c.services[k];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.h1,
          description: s.metaDescription,
          url: SITE_URL + pathFor(lang, SERVICE_SLUGS[k]),
          areaServed: { "@type": "City", name: "Kigali" },
          provider: { "@id": `${SITE_URL}/#business` },
          ...(k !== "event" && {
            offers: { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: PRICES.firstHour, priceCurrency: "RWF" } },
          }),
        }}
      />
      <Hero lang={lang} title={s.h1} intro={s.intro} price={`${s.price}, ${s.priceNote}`} k={k} />
      <div className="wrap grid gap-12 py-14 md:grid-cols-2">
        <section>
          <h2 className="h2">{s.goodForTitle}</h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 marker:text-rust">{s.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
        </section>
        <section>
          <h2 className="h2">{s.stepsTitle}</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 marker:font-bold marker:text-rust">{s.steps.map((g) => <li key={g}>{g}</li>)}</ol>
        </section>
      </div>
      <section className="bg-tint"><div className="wrap py-14"><h2 className="h2 mb-6">{c.ui.questions}</h2><Questions items={s.faq} /></div></section>
      <section className="wrap py-14"><h2 className="h2">{c.ui.otherServices}</h2><ServiceList lang={lang} keys={KEYS.filter((x) => x !== k)} /></section>
    </>
  );
}

function InfoPage({ lang, slug }: { lang: Lang; slug: InfoSlug }) {
  const c = content[lang];
  const p = c.info[slug];
  return (
    <div className="wrap py-12 md:py-16">
      <h1 className="text-4xl font-bold tracking-tight">{p.h1}</h1>
      <p className="mt-4 max-w-[60ch] text-lg">{p.intro}</p>
      {slug === "faq" && KEYS.map((k) => (
        <section key={k} className="mt-10"><h2 className="h2 mb-4">{c.services[k].name}</h2><Questions items={c.services[k].faq} /></section>
      ))}
      {slug === "contact" && (
        <dl className="mt-8 grid max-w-xl gap-5">
          <div><dt className="font-bold">WhatsApp</dt><dd><a className="link" href={whatsappLink(c.form.greeting)}>{PHONE_DISPLAY}</a></dd></div>
          <div><dt className="font-bold">{lang === "rw" ? "Telefone" : "Phone"}</dt><dd><a className="link" href={`tel:+${WHATSAPP}`}>{PHONE_DISPLAY}</a></dd></div>
          <div><dt className="font-bold">{lang === "rw" ? "Imeyili" : "Email"}</dt><dd><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
        </dl>
      )}
      {p.sections.map((s) => (
        <section key={s.title} className="mt-10 max-w-[65ch]">
          <h2 className="text-xl font-bold">{s.title}</h2>
          {s.body.map((b) => <p key={b} className="mt-3">{b}</p>)}
        </section>
      ))}
      <Link href={`${pathFor(lang)}#book`} className="btn mt-12">{c.ui.book}</Link>
    </div>
  );
}
