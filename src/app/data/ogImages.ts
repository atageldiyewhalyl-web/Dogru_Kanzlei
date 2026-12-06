// 1200x630 JPG share cards in public/og. Page cards are keyed by canonical path with "/" -> "-";
// post cards by the stable name of the post image (file name without build hash).
export const OG_PAGE_CARDS = new Set<string>(["de-blog", "de-leistungen", "de-leistungen-erbrecht", "de-leistungen-familienrecht", "de-leistungen-forderungsvollstreckung-tuerkei", "de-leistungen-icra-ve-iflas", "de-leistungen-immobilienrecht", "de-leistungen-mavi-kart", "de-leistungen-migrationsrecht", "de-leistungen-rechtsgutachten-tuerkisches-recht", "de-leistungen-strafrecht", "de-leistungen-tanima-ve-tenfiz", "de-leistungen-tuerkei-visum-einreiseverbot", "de-leistungen-vollmacht-apostille", "de-leistungen-wehrdienst-tuerkei-askerlik", "de-ueber-uns", "en-about", "en-blog", "en-services", "en-services-criminal-law", "en-services-debt-enforcement", "en-services-debt-enforcement-turkey", "en-services-family-law", "en-services-inheritance-law", "en-services-mavi-kart", "en-services-migration-law", "en-services-power-of-attorney", "en-services-property-law", "en-services-recognition-enforcement", "en-services-turkey-visa-entry-ban", "en-services-turkish-law-expert-opinion", "en-services-turkish-military-service", "tr-blog", "tr-hakkimizda", "tr-hizmetler", "tr-hizmetler-aile-hukuku", "tr-hizmetler-askerlik-dovizle-askerlik", "tr-hizmetler-ceza-hukuku", "tr-hizmetler-gayrimenkul-hukuku", "tr-hizmetler-goc-hukuku", "tr-hizmetler-icra-ve-iflas", "tr-hizmetler-mavi-kart", "tr-hizmetler-miras-hukuku", "tr-hizmetler-tanima-ve-tenfiz", "tr-hizmetler-turk-hukuku-bilirkisi-mutalaasi", "tr-hizmetler-turkiye-vize-giris-yasagi", "tr-hizmetler-turkiyede-alacak-tahsili", "tr-hizmetler-vekaletname-ve-apostil"]);
export const OG_POST_CARDS = new Set<string>(["blog-criminal-complaint", "blog-criminal-summons", "blog-divorce", "blog-izale-i-suyu", "blog-mavi-kart", "blog-property-division", "blog-real-estate", "blog-sakli-pay", "blog-tanima-tenfiz", "blog-vekaletname", "blog-veraset-ilami", "blue-card-professional", "blue-card-rights-law", "criminal-defense-law", "criminal-defense-turkey", "debt-collection-law", "debt-enforcement-blog-cta", "hasan-dogru-main-hero-1", "inheritance-fraud-law", "joint-custody-law", "the-asset-for-blogs", "video-interview-hasan-dogru-2026-poster"]);

/** "/assets/criminal_defense_law-wki5Ahfo.avif" -> "criminal-defense-law" */
export function ogStableName(url: string): string {
  const file = decodeURIComponent(url.split('?')[0].split('/').pop() || '').replace(/\.[a-z0-9]+$/i, '');
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const full = slug(file);
  if (OG_POST_CARDS.has(full)) return full;
  const m = /^(.*?)-[A-Za-z0-9_-]{8}$/.exec(file);
  return m ? slug(m[1]) : full;
}

/** Share card for a blog post image, or undefined if there is none. */
export function ogPostCard(imageUrl?: string): string | undefined {
  if (!imageUrl) return undefined;
  const name = ogStableName(imageUrl);
  return OG_POST_CARDS.has(name) ? `/og/posts/${name}.jpg` : undefined;
}

/** Share card for a page path: its own card, else the language card. */
export function ogPageCard(path: string, lang: 'de' | 'tr' | 'en'): string {
  const key = path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-');
  return OG_PAGE_CARDS.has(key) ? `/og/pages/${key}.jpg` : `/og/default-${lang}.jpg`;
}
