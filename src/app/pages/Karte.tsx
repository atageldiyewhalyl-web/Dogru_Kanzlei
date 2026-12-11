import { useEffect } from "react";
import { Link } from "react-router";
import { MapPin, Phone, Mail, UserPlus, Globe, Navigation } from "lucide-react";
import { LanguageProvider } from "../context/LanguageContext";
import { ConsentProvider } from "../context/ConsentContext";
import { CookieBanner } from "../components/CookieBanner";
import { useSEO, SITE_URL } from "../hooks/useSEO";
import { usePrerender } from "../hooks/usePrerender";
import logo from "../../assets/logo.avif";

/*
 * /de/karte and /tr/karte: the page behind the QR codes on Hasan Doğru's business card (Dec 2026).
 * The German card side links to /de/karte, the Turkish side to /tr/karte. Someone holding the card has
 * already met Hasan, so the first action is saving the contact (public/hasan-dogru.vcf), then calling,
 * WhatsApp, e-mail and both offices. Standalone page without the site navigation. noindex.
 * Clicks are tracked as "karte_click" (not phone_click / whatsapp_click, which feed the Ads conversions).
 */

type Lang = "de" | "tr";

const GREEN = "#1C3829";
const GOLD = "#B8963E";
const IVORY = "#F7F5F0";

const WA_NUMBER = "4917661221210";

const OFFICES = {
  mannheim: {
    phone: "+4917661221210",
    phoneDisplay: "+49 176 61221210",
    lines: ["R 1, 16 (4. OG)", "68161 Mannheim"],
    maps: "https://www.google.com/maps/search/?api=1&query=R1+16+68161+Mannheim+Deutschland",
  },
  ankara: {
    phone: "+905332375918",
    phoneDisplay: "+90 533 237 59 18",
    lines: ["Kazım Özalp Mah. Reşit Galip Cad.", "No: 54/8 Çankaya / Ankara"],
    maps: "https://www.google.com/maps/search/?api=1&query=Kaz%C4%B1m+%C3%96zalp+Mah.+Re%C5%9Fit+Galip+Cad.+No%3A54%2F8+%C3%87ankaya+Ankara",
  },
};

const TEXT = {
  de: {
    title: "Av. Hasan Doğru | Kontakt",
    description: "Kontakt speichern, anrufen oder per WhatsApp schreiben: Doğru Kanzlei, Mannheim und Ankara.",
    brand: "KANZLEI",
    greeting: "Schön, dass wir uns kennengelernt haben.",
    role: "Rechtsanwaltskammer Ankara · Nr. 47068",
    scope: "Mitglied der Rechtsanwaltskammer Karlsruhe (§ 207 BRAO)",
    save: "Kontakt speichern",
    call: "Anrufen",
    whatsapp: "WhatsApp schreiben",
    mail: "E-Mail schreiben",
    waText: "Guten Tag Herr Doğru, ich habe Ihre Visitenkarte und möchte Sie kontaktieren.",
    offices: "Unsere Büros",
    mannheim: "Mannheim · Deutschland",
    ankara: "Ankara · Türkei",
    route: "Route",
    website: "Zur Website",
    other: "Türkçe",
  },
  tr: {
    title: "Av. Hasan Doğru | İletişim",
    description: "Kişiyi kaydedin, arayın veya WhatsApp'tan yazın: Doğru Hukuk, Mannheim ve Ankara.",
    brand: "HUKUK",
    greeting: "Tanıştığımıza memnun oldum.",
    role: "Ankara Barosu · Sicil No: 47068",
    scope: "Karlsruhe Avukatlar Odası üyesi (BRAO § 207)",
    save: "Kişiyi kaydet",
    call: "Ara",
    whatsapp: "WhatsApp'tan yaz",
    mail: "E-posta gönder",
    waText: "Merhaba Hasan Bey, kartvizitiniz bende, sizinle iletişime geçmek istiyorum.",
    offices: "Ofislerimiz",
    mannheim: "Mannheim · Almanya",
    ankara: "Ankara · Türkiye",
    route: "Yol tarifi",
    website: "Web sitesine git",
    other: "Deutsch",
  },
} as const;

function track(action: string, lang: Lang) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "karte_click", karte_action: action, karte_lang: lang });
}

function KarteContent({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const callOffice = lang === "de" ? OFFICES.mannheim : OFFICES.ankara;
  usePrerender();

  useSEO({
    title: t.title,
    description: t.description,
    lang,
    canonical: `${SITE_URL}/${lang}/karte`,
    alternateLang: { lang: lang === "de" ? "tr" : "de", href: `${SITE_URL}/${lang === "de" ? "tr" : "de"}/karte` },
    noindex: true,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const btn =
    "flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-full px-5 text-[1.02rem] font-semibold tracking-[0.01em] transition-transform active:scale-[0.99]";

  return (
    <div className="min-h-screen" style={{ background: IVORY, color: "#20201D", fontFamily: "var(--font-sans)" }}>
      {/* top band */}
      <div style={{ background: GREEN }} className="px-5 pb-12 pt-6">
        <div className="mx-auto flex max-w-[480px] items-center justify-between">
          <Link to={`/${lang}`} className="flex items-center gap-2.5" onClick={() => track("logo", lang)}>
            <img src={logo} alt="Doğru" width={36} height={36} className="h-9 w-9" />
            <span style={{ fontFamily: "var(--font-serif)", color: "#F3EFE4", letterSpacing: "0.22em" }} className="text-[0.95rem] font-semibold leading-tight">
              DOĞRU <span style={{ color: GOLD }}>{t.brand}</span>
            </span>
          </Link>
          <Link
            to={`/${lang === "de" ? "tr" : "de"}/karte`}
            className="rounded-full px-3 py-1.5 text-[0.8rem] font-semibold"
            style={{ color: "#F3EFE4", border: "1px solid rgba(243,239,228,0.35)" }}
          >
            {t.other}
          </Link>
        </div>
        <div className="mx-auto max-w-[480px] pt-9">
          <p className="text-[0.92rem]" style={{ color: "rgba(243,239,228,0.75)" }}>{t.greeting}</p>
          <h1 style={{ fontFamily: "var(--font-serif)", color: "#F3EFE4" }} className="mt-1.5 text-[2.6rem] font-medium leading-[1.02]">
            Av. Hasan Doğru
          </h1>
          <p className="mt-2.5 text-[0.95rem] leading-snug" style={{ color: GOLD }}>{t.role}</p>
          <p className="mt-1 text-[0.88rem]" style={{ color: "rgba(243,239,228,0.7)" }}>{t.scope}</p>
        </div>
      </div>

      <main className="mx-auto max-w-[480px] px-5 pb-14">
        <div className="-mt-6 space-y-3">
          <a href="/hasan-dogru.vcf" onClick={() => track("kontakt_speichern", lang)} className={btn} style={{ background: GOLD, color: "#fff", boxShadow: "0 14px 32px rgba(184,150,62,0.28)" }}>
            <UserPlus size={20} aria-hidden /> {t.save}
          </a>
          <a href={`tel:${callOffice.phone}`} onClick={() => track("anruf", lang)} className={btn} style={{ background: GREEN, color: "#F3EFE4" }}>
            <Phone size={19} aria-hidden /> {t.call} · {callOffice.phoneDisplay}
          </a>
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t.waText)}`}
            target="_blank"
            rel="noopener"
            onClick={() => track("whatsapp", lang)}
            className={btn}
            style={{ background: "#25D366", color: "#fff" }}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
              <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37A9.87 9.87 0 0 1 2.16 12C2.16 6.55 6.6 2.11 12.06 2.11c2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.89 9.89m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41" />
            </svg>
            {t.whatsapp}
          </a>
          <a href="mailto:info@hasandogru.de" onClick={() => track("email", lang)} className={btn} style={{ background: "#fff", color: GREEN, border: "1px solid #d4cfc6" }}>
            <Mail size={19} aria-hidden /> {t.mail}
          </a>
        </div>

        <h2 style={{ fontFamily: "var(--font-serif)", color: GREEN }} className="mt-11 text-[1.6rem] font-semibold">{t.offices}</h2>
        <div className="mt-4 divide-y" style={{ borderTop: "1px solid #e2ddd2", borderBottom: "1px solid #e2ddd2", borderColor: "#e2ddd2" }}>
          {([
            ["mannheim", t.mannheim, OFFICES.mannheim],
            ["ankara", t.ankara, OFFICES.ankara],
          ] as const).map(([key, label, o]) => (
            <div key={key} className="py-5" style={{ borderColor: "#e2ddd2" }}>
              <p className="text-[0.78rem] font-bold uppercase tracking-[0.16em]" style={{ color: GOLD }}>{label}</p>
              <p className="mt-2 flex items-start gap-2.5 text-[1rem] leading-snug">
                <MapPin size={17} className="mt-0.5 flex-none" color={GOLD} aria-hidden />
                <span>{o.lines[0]}<br />{o.lines[1]}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 pl-[27px] text-[0.95rem] font-semibold" style={{ color: GREEN }}>
                <a href={`tel:${o.phone}`} onClick={() => track(`anruf_${key}`, lang)} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                  <Phone size={15} aria-hidden /> {o.phoneDisplay}
                </a>
                <a href={o.maps} target="_blank" rel="noopener" onClick={() => track(`route_${key}`, lang)} className="inline-flex items-center gap-1.5 underline underline-offset-4">
                  <Navigation size={15} aria-hidden /> {t.route}
                </a>
              </div>
            </div>
          ))}
        </div>

        <Link to={`/${lang}`} onClick={() => track("website", lang)} className="mt-8 inline-flex items-center gap-2 text-[0.98rem] font-semibold underline underline-offset-4" style={{ color: GREEN }}>
          <Globe size={17} aria-hidden /> {t.website} · hasandogru.de
        </Link>
      </main>
    </div>
  );
}

export function Karte({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider language={lang}>
      <ConsentProvider>
        <KarteContent lang={lang} />
        <CookieBanner />
      </ConsentProvider>
    </LanguageProvider>
  );
}

export const KarteDE = () => <Karte lang="de" />;
export const KarteTR = () => <Karte lang="tr" />;
