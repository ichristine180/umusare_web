import Script from "next/script";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { EMAIL, FACEBOOK, INSTAGRAM, SITE_URL, WHATSAPP, type Lang } from "@/lib/site";
import { JsonLd } from "./json-ld";

const GA_ID = "G-895XJDYKRR";

export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={lang}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": `${SITE_URL}/#business`,
            name: "Umusare",
            url: SITE_URL,
            image: `${SITE_URL}/og.png`,
            telephone: `+${WHATSAPP}`,
            email: EMAIL,
            areaServed: { "@type": "City", name: "Kigali" },
            address: { "@type": "PostalAddress", addressLocality: "Kigali", addressCountry: "RW" },
            sameAs: [FACEBOOK, INSTAGRAM],
          }}
        />
        {children}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-setup" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
