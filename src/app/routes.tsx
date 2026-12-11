import { createBrowserRouter, redirect } from "react-router";
import React, { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";

// Task 4: Code Splitting - Lazy load all non-critical pages
const Hizmetler = lazy(() => import("./pages/Hizmetler").then(module => ({ default: module.Hizmetler })));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail").then(module => ({ default: module.ServiceDetail })));
const BlogPage = lazy(() => import("./pages/BlogPage").then(module => ({ default: module.BlogPage })));
const BlogPost = lazy(() => import("./pages/BlogPost").then(module => ({ default: module.BlogPost })));
const Datenschutz = lazy(() => import("./pages/Datenschutz").then(module => ({ default: module.Datenschutz })));
const Impressum = lazy(() => import("./pages/Impressum").then(module => ({ default: module.Impressum })));
const AboutPage = lazy(() => import("./pages/AboutPage").then(module => ({ default: module.AboutPage })));
const NotFound = lazy(() => import("./pages/NotFound").then(module => ({ default: module.NotFound })));
const KarteDE = lazy(() => import("./pages/Karte").then(module => ({ default: module.KarteDE })));
const KarteTR = lazy(() => import("./pages/Karte").then(module => ({ default: module.KarteTR })));

// Helper to wrap lazy components in Suspense
const Loadable = (Component: any) => (props: any) => (
  <Suspense fallback={<div className="min-h-screen bg-[#1C3829]" />}>
    <Component {...props} />
  </Suspense>
);

export const router = createBrowserRouter([
  // Root redirects to German (default language)
  {
    path: "/",
    loader: () => redirect("/de"),
  },

  // === Old URL redirects (preserve SEO from hasandogru.de) ===
  { path: "/familienrecht", loader: () => redirect("/de/leistungen/familienrecht") },
  { path: "/erbrecht", loader: () => redirect("/de/leistungen/erbrecht") },
  { path: "/immobilienrecht", loader: () => redirect("/de/leistungen/immobilienrecht") },
  { path: "/scheidungsverfahren", loader: () => redirect("/de/leistungen") },
  { path: "/schuldrecht", loader: () => redirect("/de/leistungen") },
  { path: "/kontakt", loader: () => redirect("/de/#kontakt") },
  { path: "/meine-vision", loader: () => redirect("/de/#hakkimizda") },
  { path: "/blog", loader: () => redirect("/de/blog") },
  { path: "/blogartikel", loader: () => redirect("/de/blog") },
  { path: "/datenschutz", loader: () => redirect("/de/datenschutz") },
  { path: "/impressum", loader: () => redirect("/de/impressum") },
  { path: "/book-online", loader: () => redirect("/de/#kontakt") },
  { path: "/treffen", loader: () => redirect("/de/#kontakt") },
  { path: "/schlüsselthemen", loader: () => redirect("/de/leistungen") },
  { path: "/en/team-3", loader: () => redirect("/de/ueber-uns") },
  { path: "/team-3", loader: () => redirect("/de/ueber-uns") },
  { path: "/en/general-5", loader: () => redirect("/de") },
  { path: "/kopyası-familienrecht", loader: () => redirect("/de/leistungen/familienrecht") },
  { path: "/contact-5", loader: () => redirect("/de/#kontakt") },
  { path: "/contact-8", loader: () => redirect("/de/#kontakt") },
  { path: "/registration", loader: () => redirect("/de") },
  { path: "/tr/familienrecht", loader: () => redirect("/tr/hizmetler/aile-hukuku") },
  { path: "/tr/immobilienrecht", loader: () => redirect("/tr/hizmetler/gayrimenkul-hukuku") },
  { path: "/tr/schuldrecht", loader: () => redirect("/tr/hizmetler") },
  { path: "/tr/schlüsselthemen", loader: () => redirect("/tr/hizmetler") },
  { path: "/kopyası-internati", loader: () => redirect("/de/leistungen/immobilienrecht") },

  // Phase 2 Redirects
  { path: "/tr/hizmetler/erbrecht", loader: () => redirect("/tr/hizmetler/miras-hukuku") },
  { path: "/tr/hizmetler/familienrecht", loader: () => redirect("/tr/hizmetler/aile-hukuku") },
  { path: "/tr/hizmetler/immobilienrecht", loader: () => redirect("/tr/hizmetler/gayrimenkul-hukuku") },
  { path: "/tr/hizmetler/migrationsrecht", loader: () => redirect("/tr/hizmetler/goc-hukuku") },
  { path: "/tr/hizmetler/sorgerecht", loader: () => redirect("/tr/hizmetler/aile-hukuku", 301) },
  { path: "/de/leistungen/sorgerecht", loader: () => redirect("/de/leistungen/familienrecht", 301) },
  { path: "/tr/hizmetler/velayet", loader: () => redirect("/tr/hizmetler/aile-hukuku", 301) },
  { path: "/en/services/child-custody", loader: () => redirect("/en/services/family-law", 301) },
  { path: "/de/blog/deutschland-gemeinsames-sorgerecht-tuerkei-anerkennung", loader: () => redirect("/de/leistungen/familienrecht", 301) },
  { path: "/tr/blog/almanya-ortak-velayet-turkiye-tenfiz", loader: () => redirect("/tr/hizmetler/aile-hukuku", 301) },
  { path: "/en/blog/joint-custody-germany-turkey-recognition-enforcement", loader: () => redirect("/en/services/family-law", 301) },
  { path: "/de/blog/sorgerecht-anwalt-mannheim", loader: () => redirect("/de/leistungen/familienrecht", 301) },
  { path: "/tr/blog/mannheim-velayet-avukati", loader: () => redirect("/tr/hizmetler/aile-hukuku", 301) },
  { path: "/de/blog/kind-tuerkei-mitnehmen-sorgerecht", loader: () => redirect("/de/leistungen/familienrecht", 301) },
  { path: "/tr/blog/cocukla-turkiyeye-gitmek-velayet", loader: () => redirect("/tr/hizmetler/aile-hukuku", 301) },
  { path: "/tr/hizmetler/strafrecht", loader: () => redirect("/tr/hizmetler/ceza-hukuku") },
  { path: "/tr/hizmetler/vollmacht-apostille", loader: () => redirect("/tr/hizmetler/vekaletname-ve-apostil") },
  { path: "/de/blog/tuerkische-vollmacht-ohne-konsulat", loader: () => redirect("/de/blog/vollmacht-auf-tuerkisch", 301) },
  { path: "/tr/blog/almanyadan-turkiyeye-vekaletname-gonderme", loader: () => redirect("/tr/blog/turkce-vekaletname-nasil-cikarilir", 301) },
  { path: "/en/blog/tuerkische-vollmacht-ohne-konsulat-en", loader: () => redirect("/en/blog/power-of-attorney-in-turkish", 301) },
  { path: "/de/blog/vekaletname-rehberi-almanya", loader: () => redirect("/de/blog/tuerkische-vekaletname-deutschland") },
  { path: "/de/blog/veraset-ilami-nedir", loader: () => redirect("/de/blog/erbrecht-leitfaden-tuerkei") },
  { path: "/de/blog/vorladung-haftbefehl-tuerkel", loader: () => redirect("/de/blog/vorladung-haftbefehl-tuerkei") },
  { path: "/de/blog/blaue-karte-eu-beantragen-tuerkische-fachkraefte", loader: () => redirect("/de/blog") },
  { path: "/tr/blog/turk-muhendis-profesyonel-almanya-mavi-kart-rehberi", loader: () => redirect("/tr/blog") },
  // Phase 3 Redirects (WordPress & Legacy Patterns)
  { path: "/author/*", loader: () => redirect("/de/ueber-uns") },
  { path: "/category/*", loader: () => redirect("/de/blog") },
  { path: "/tag/*", loader: () => redirect("/de/blog") },
  { path: "/blog/page/*", loader: () => redirect("/de/blog") },
  { path: "/about", loader: () => redirect("/de/ueber-uns") },
  { path: "/about/*", loader: () => redirect("/de/ueber-uns") },
  { path: "/contact", loader: () => redirect("/de/#kontakt") },
  { path: "/contact-2", loader: () => redirect("/de/#kontakt") },
  // /en/about, /en/blog now handled by the /en Layout route group — no redirect needed
  { path: "/en/service", loader: () => redirect("/de/leistungen") }, // legacy typo — different from /en/services
  { path: "/en/impressum", loader: () => redirect("/de/impressum") },
  { path: "/en/contact-2", loader: () => redirect("/de/#kontakt") },
  { path: "/tr/contact-2", loader: () => redirect("/tr/#iletisim") },
  { path: "/de/contact-2", loader: () => redirect("/de/#kontakt") },
  { path: "/de/about", loader: () => redirect("/de/ueber-uns") },
  { path: "/de/service", loader: () => redirect("/de/leistungen") },
  { path: "/de/category/*", loader: () => redirect("/de/blog") },
  { path: "/de/tag/*", loader: () => redirect("/de/blog") },

  // Phase 4 Redirects (Cleanup & Outliers)
  { path: "/general-clean", loader: () => redirect("/de") },
  { path: "/tr/blogartikel", loader: () => redirect("/tr/blog") },
  { path: "/tr/arbeitsrecht", loader: () => redirect("/tr/hizmetler") },
  { path: "/de/arbeitsrecht", loader: () => redirect("/de/leistungen") },
  { path: "/arbeitsrecht", loader: () => redirect("/de/leistungen") },

  // Phase 5 Redirects (Specific legacy & 'en' paths)
  { path: "/en/internationales-erbrecht", loader: () => redirect("/de/leistungen/erbrecht") },
  { path: "/en/arbeitsrecht", loader: () => redirect("/de/leistungen") },
  { path: "/en/erbrecht", loader: () => redirect("/de/leistungen/erbrecht") },
  { path: "/tr/book-online", loader: () => redirect("/tr/#iletisim") },
  { path: "/en/grundstucksrecht", loader: () => redirect("/de/leistungen/immobilienrecht") },
  { path: "/kopyası-familienrecht-1", loader: () => redirect("/de/leistungen/familienrecht") },
  { path: "/en/familienrecht", loader: () => redirect("/de/leistungen/familienrecht") },
  { path: "/en/meine-vision", loader: () => redirect("/de/ueber-uns") },
  { path: "/grundstucksrecht", loader: () => redirect("/de/leistungen/immobilienrecht") },
  { path: "/en/kopyası-arbeitsrecht-im-türkischen-r", loader: () => redirect("/de/leistungen") },
  { path: "/en/kopyası-home-1", loader: () => redirect("/de") },
  { path: "/en/erbschein", loader: () => redirect("/de/leistungen/erbrecht") },

  // Phase 6 Redirects (Feeds & Service Categories)
  { path: "/category/service/*", loader: () => redirect("/de/leistungen") },
  { path: "/en/category/service/*", loader: () => redirect("/de/leistungen") },
  { path: "/xmlrpc.php", loader: () => redirect("/de") },
  { path: "/feed", loader: () => redirect("/de/blog") },
  { path: "/comments/feed", loader: () => redirect("/de/blog") },
  { path: "/en/contact", loader: () => redirect("/de/#kontakt") },

  // === English routes ===
  {
    path: "/en",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "services", Component: Loadable(Hizmetler) },
      { path: "services/:id", Component: Loadable(ServiceDetail) },
      { path: "about", Component: Loadable(AboutPage) },
      { path: "blog", Component: Loadable(BlogPage) },
      { path: "blog/:slug", Component: Loadable(BlogPost) },
      // Legal pages redirect to German equivalents
      { path: "privacy", loader: () => redirect("/de/datenschutz") },
      { path: "legal", loader: () => redirect("/de/impressum") },
    ],
  },

  // === Business card QR pages (standalone, no site navigation, noindex) ===
  { path: "/de/karte", Component: Loadable(KarteDE) },
  { path: "/tr/karte", Component: Loadable(KarteTR) },

  // === German routes ===
  {
    path: "/de",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "leistungen", Component: Loadable(Hizmetler) },
      { path: "leistungen/:id", Component: Loadable(ServiceDetail) },
      { path: "blog", Component: Loadable(BlogPage) },
      { path: "blog/:slug", Component: Loadable(BlogPost) },
      { path: "datenschutz", Component: Loadable(Datenschutz) },
      { path: "impressum", Component: Loadable(Impressum) },
      { path: "ueber-uns", Component: Loadable(AboutPage) },
    ],
  },

  // === Turkish routes ===
  {
    path: "/tr",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "hizmetler", Component: Loadable(Hizmetler) },
      { path: "hizmetler/:id", Component: Loadable(ServiceDetail) },
      { path: "blog", Component: Loadable(BlogPage) },
      { path: "blog/:slug", Component: Loadable(BlogPost) },
      { path: "gizlilik-politikasi", Component: Loadable(Datenschutz) },
      { path: "yasal-bilgiler", Component: Loadable(Impressum) },
      { path: "hakkimizda", Component: Loadable(AboutPage) },
    ],
  },

  // 404 catch-all
  {
    path: "*",
    Component: Loadable(NotFound),
  },
]);
