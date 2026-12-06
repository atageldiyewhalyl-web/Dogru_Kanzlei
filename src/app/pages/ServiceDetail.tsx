import { useState } from "react";
import { useParams, Link } from "react-router";
import { services } from "../data/services";
import { blogPosts } from "../data/blogPosts";
import { serviceRelatedPosts } from "../data/serviceRelatedPosts";
import { ArrowLeft, ArrowRight, Banknote, CheckCircle2, ChevronDown, FileCheck2, Gavel, Globe2, Phone, Scale, Star, UsersRound } from "lucide-react";
import { OFFICE_PHONE, OFFICE_PHONE_DISPLAY, trackPhoneClick } from "../utils/phone";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { useSEO, SITE_URL } from "../hooks/useSEO";
import { SchemaOrg } from "../components/SchemaOrg";
import { FAQItem } from "../components/FAQItem";
import { usePrerender } from "../hooks/usePrerender";
import { openWhatsAppLeadCapture } from "../components/WhatsAppLeadCapture";
import aileHukukuHeroVideo from "../../assets/aile-hukuku-hero.webm";
import mirasHukukuHero from "../../assets/miras-hukuku-hero.avif";
import criminalHero from "../../assets/ceza-hero.avif";
import vekaletnameHero from "../../assets/vekaletname-hero.avif";
import forderungsvollstreckungHero from "../../assets/forderungsvollstreckung-hero.png";
import servicesBackground from "../../assets/background-for-services.avif";
import hasanMainHero from "../../assets/Hasan dogru main hero 1.webp";
import hasanOfficeHero from "../../assets/Hero full screen.png";


const renderFormattedContent = (text: string) => {
  const paragraphs = text.split('\n\n');
  return paragraphs.map((para, i) => {
    const lines = para.split('\n');
    return (
      <div key={i} className={i < paragraphs.length - 1 ? "mb-8 flex flex-col" : "flex flex-col"}>
        {lines.map((line, j) => {
          const trimmed = line.trim();
          if (!trimmed) return null;

          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={j} className="font-serif text-[24px] md:text-[28px] text-[#1C3829] mt-8 mb-4 border-b border-[#8B6E2A]/20 pb-3 self-start">
                {trimmed.replace(/^##\s*/, '')}
              </h3>
            );
          }

          // Headers
          const isHeaderLine = 
            trimmed.includes('Sizin için neler') ||
            trimmed.includes('Was wir für Sie') ||
            trimmed.includes('What we do for you') ||
            trimmed.includes('Warum Doğru') ||
            trimmed.includes('Why Doğru') ||
            trimmed.includes('Neden Doğru');

          if (isHeaderLine) {
            return (
              <h3 key={j} className="font-serif text-[24px] md:text-[28px] text-[#1C3829] mt-8 mb-4 border-b border-[#8B6E2A]/20 pb-3 self-start">
                {trimmed}
              </h3>
            );
          }

          // Bold list items: lines starting with '-' or '•'
          if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('-') || trimmed.startsWith('•')) {
            const content = trimmed.replace(/^[-•]\s*/, '');
            return (
              <div key={j} className="font-sans font-bold text-[17px] md:text-[19px] text-[#1C3829] mt-6 mb-2 flex items-start gap-3">
                <span className="text-[#8B6E2A] shrink-0 mt-0.5">—</span>
                <span>{content}</span>
              </div>
            );
          }

          // Default text
          return (
            <p key={j} className={`font-light text-[#3a3a3a] leading-[1.8] ${j > 0 ? "mt-2" : ""}`}>
              {trimmed}
            </p>
          );
        })}
      </div>
    );
  });
};

// Links each service page down into the matching article cluster. Before this
// the internal linking only ran blog -> service, never service -> blog.
function RelatedArticles({ serviceId }: { serviceId: string }) {
  const { language, paths } = useLanguage();
  const slugs = serviceRelatedPosts[serviceId];
  if (!slugs?.length) return null;

  const posts = slugs
    .map((slug) => blogPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))
    // Not every post exists in every language. A missing slug would produce a
    // bare "/de/blog/" link, and on /en an untranslated post resolves to the
    // blog index — both are dead ends, so drop them instead of rendering them.
    .filter((post) => {
      const slug = language === 'de' ? post.slugDE : language === 'tr' ? post.slugTR : post.slugEN;
      if (!slug?.trim()) return false;
      const content = language === 'de' ? post.contentDE : language === 'tr' ? post.contentTR : post.contentEN;
      return Boolean(content?.trim());
    });

  if (!posts.length) return null;

  const heading =
    language === 'de' ? 'Weiterführende Beiträge'
      : language === 'tr' ? 'İlgili yazılar'
        : 'Related articles';
  const eyebrow =
    language === 'de' ? 'Aus dem Blog'
      : language === 'tr' ? 'Blogdan'
        : 'From the blog';

  return (
    <section className="mb-20 border-t border-[#1C3829]/10 pt-10">
      <div className="flex flex-col md:flex-row md:items-start gap-8">
        <div className="md:w-[260px] flex-shrink-0">
          <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B6E2A] block mb-3">
            {eyebrow}
          </span>
          <h2 className="font-serif text-2xl text-[#1C3829] leading-tight">{heading}</h2>
        </div>
        <ul className="flex-1 flex flex-col gap-3 list-none p-0 m-0">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                to={paths.blogPost(post.slug)}
                className="group flex items-start gap-3 border border-[#1C3829]/10 bg-white/50 px-4 py-3 rounded-sm transition-colors hover:border-[#8B6E2A]/40"
              >
                <ArrowRight
                  size={15}
                  className="text-[#8B6E2A] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                />
                <span className="font-sans text-[14px] leading-6 text-[#1C3829]/80 group-hover:text-[#1C3829]">
                  {language === 'de' ? post.titleDE : language === 'tr' ? post.titleTR : post.titleEN}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CourtRecognizedExpertisePanel({ language }: { language: string }) {
  const eyebrow = language === 'de'
    ? 'Gerichtlich anerkannte Expertise'
    : language === 'tr'
      ? 'Mahkeme tarafından tanınan uzmanlık'
      : 'Court-recognized expertise';
  const title = language === 'de'
    ? 'Sachverständiger für türkisches Recht'
    : language === 'tr'
      ? 'Türk hukuku alanında bilirkişi'
      : 'Expert witness for Turkish law';
  const body = language === 'de'
    ? 'Deutsche Gerichte ziehen mich als Sachverständigen für Fragen des türkischen Rechts heran. Diese Anerkennung durch das Amtsgericht Mannheim ist ein unabhängiger Nachweis meiner Fachkenntnis — kein Selbstlob.'
    : language === 'tr'
      ? 'Alman mahkemeleri, Türk hukuku konularında beni bilirkişi olarak görevlendiriyor. Amtsgericht Mannheim tarafından tanınan bu konum, uzmanlığımın bağımsız bir göstergesidir; kişisel bir övgü değildir.'
      : 'German courts consult me as an expert witness on questions of Turkish law. Recognition by the Mannheim Local Court is independent evidence of my expertise, not self-praise.';

  return (
    <section className="mb-20 overflow-hidden rounded-sm border border-[#1C3829]/10 bg-white shadow-sm">
      <div className="h-1.5 bg-[#8B6E2A]" />
      <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-[220px_1fr] md:p-10 lg:p-12">
        <div>
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B6E2A]">
            {eyebrow}
          </span>
          <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-[#1C3829]/70">
            <span>Ankara Barosu</span>
            <span className="text-[#8B6E2A]">·</span>
            <span>§ 207 BRAO</span>
            <span className="text-[#8B6E2A]">·</span>
            <span>Amtsgericht Mannheim</span>
          </div>
        </div>
        <div>
          <h2 className="font-serif text-3xl leading-tight text-[#1C3829] md:text-4xl">
            {title}
          </h2>
          <p className="mt-5 max-w-3xl font-sans text-[15px] leading-relaxed text-[#4a4a4a] md:text-[16px]">
            {body}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServiceDetail() {
  const { id } = useParams();
  const { language, t, paths } = useLanguage();
  
  // Find service by localized slug (DE, TR, or EN)
  const service = services.find((s) => s.slugDE === id || s.slugTR === id || (s as any).slugEN === id);

  // Signal ready to prerenderer only if service is found
  usePrerender(!!service);

  const servicesSegment = language === 'de' ? 'leistungen' : language === 'tr' ? 'hizmetler' : 'services';

  useSEO({
    title: service
      ? language === 'de'
        ? service.seoTitleDE || `${service.title} | Avukat Hasan Doğru`
        : language === 'tr'
          ? service.seoTitleTR || `${service.titleTR} | Avukat Hasan Doğru`
          : (service as any).seoTitleEN || `${(service as any).titleEN ?? service.title} | Avukat Hasan Doğru`
      : 'Page not found',
    description: service
      ? language === 'de'
        ? service.seoDescriptionDE || service.descriptionDE
        : language === 'tr'
          ? service.seoDescriptionTR || service.description
          : (service as any).seoDescriptionEN || (service as any).descriptionEN || service.descriptionDE
      : '',
    lang: language,
    canonical: service
      ? `${SITE_URL}/${language}/${servicesSegment}/${language === 'de' ? service.slugDE : language === 'tr' ? service.slugTR : ((service as any).slugEN || service.slugDE)}`
      : undefined,
    alternateLangs: service ? [
      { lang: 'de', href: `${SITE_URL}/de/leistungen/${service.slugDE}` },
      { lang: 'de-DE', href: `${SITE_URL}/de/leistungen/${service.slugDE}` },
      { lang: 'de-CH', href: `${SITE_URL}/de/leistungen/${service.slugDE}` },
      { lang: 'de-AT', href: `${SITE_URL}/de/leistungen/${service.slugDE}` },
      { lang: 'tr', href: `${SITE_URL}/tr/hizmetler/${service.slugTR}` },
      { lang: 'en', href: `${SITE_URL}/en/services/${(service as any).slugEN || service.slugDE}` },
    ] : undefined,
    xDefault: service ? `${SITE_URL}/de/leistungen/${service.slugDE}` : undefined,
  });

  if (!service) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-[#F7F5F0]">
        <h2 className="font-serif text-3xl text-[#1C3829] mb-4">
          {language === 'de' ? 'Leistung nicht gefunden' : language === 'tr' ? 'Hizmet Bulunamadı' : 'Service Not Found'}
        </h2>
        <Link to={paths.home} className="text-[#B8963E] font-bold flex items-center gap-2">
          <ArrowLeft size={16} /> {language === 'de' ? 'Zur Startseite' : language === 'tr' ? 'Ana Sayfaya Dön' : 'Back to Home'}
        </Link>
      </div>
    );
  }

  const currentIndex = services.findIndex((s) => s.id === service.id);
  const nextService = services[(currentIndex + 1) % services.length];
  const prevService = services[(currentIndex - 1 + services.length) % services.length];

  const Icon = service.icon;
  const svc = service as any;
  const title = language === 'de' ? service.title : language === 'tr' ? service.titleTR : svc.titleEN ?? service.title;
  const altTitle = language === 'de' ? service.titleTR : language === 'tr' ? service.title : service.titleTR;
  const description = language === 'de' ? service.descriptionDE : language === 'tr' ? service.description : svc.descriptionEN ?? service.descriptionDE;
  const detail = language === 'de' ? service.detailDE : language === 'tr' ? service.detail : svc.detailEN ?? service.detailDE;
  const content = language === 'de' ? (service.contentDE || service.content) : language === 'tr' ? service.content : (svc.contentEN || service.contentDE || service.content);
  const isFamilyLawServicePage = service.id === 'familienrecht';
  const isTanimaLandingPage = service.id === 'tanima-ve-tenfiz';
  const isVollmachtLandingPage = service.id === 'vollmacht-apostille';
  const isErbrechtLandingPage = service.id === 'erbrecht';
  const isStrafrechtLandingPage = service.id === 'strafrecht';
  const isForderungsvollstreckungLandingPage = service.id === 'forderungsvollstreckung-tuerkei';
  const isVisaEntryLandingPage = service.id === 'visum-einreise-tuerkei';
  const isFamilyLawLandingPage = (language === 'de' || language === 'tr' || language === 'en') && (isFamilyLawServicePage || isTanimaLandingPage || isVollmachtLandingPage || isErbrechtLandingPage || isStrafrechtLandingPage || isForderungsvollstreckungLandingPage || isVisaEntryLandingPage);
  const isTurkishFamilyLawPage = language === 'tr' && isFamilyLawLandingPage;
  const isEnglishFamilyLawPage = language === 'en' && isFamilyLawLandingPage;
  const familyLawText = (de: string, tr: string, en: string) => (
    isTurkishFamilyLawPage ? tr : isEnglishFamilyLawPage ? en : de
  );
  const heroTitle = isFamilyLawLandingPage
      ? isVisaEntryLandingPage
      ? familyLawText(
        'Einreiseverbot oder Visum für die Türkei abgelehnt?',
        'Türkiye vizeniz reddedildi veya giriş yasağınız mı var?',
        'Turkish visa refused or entry ban imposed?'
      )
      : isStrafrechtLandingPage
      ? familyLawText(
        'Türkisches Strafrecht Anwalt Deutschland',
        "Türkiye'den Mahkeme Celbi mi Aldınız? Almanya'dan Savunuyoruz.",
        'Criminal defence in Turkish law from Germany'
      )
      : isErbrechtLandingPage
      ? familyLawText(
        'Erbrecht Türkei Anwalt Deutschland',
        "Türkiye'deki Mirasınızı Almanya'dan Yönetiyoruz",
        'Turkish inheritance lawyer for estates in Turkey'
      )
      : isVollmachtLandingPage
      ? familyLawText(
        'Vollmacht für die Türkei: Konsulat, Notar oder Apostille?',
        'Vekaletname Almanya: Konsolosluk, Noter, Apostil ve Ücretler',
        'Power of attorney for Turkey from Germany'
      )
      : isTanimaLandingPage
      ? familyLawText(
        'Tanıma Tenfiz Anwalt Deutschland',
        'Almanya’daki boşanmanız Türkiye’de hâlâ geçerli değil mi?',
        'Need your German divorce recognised in Turkey?'
      )
      : isForderungsvollstreckungLandingPage
      ? familyLawText(
        'Forderungen in der Türkei vollstrecken',
        'Türkiye’de alacağınızı Almanya’dan tahsil ediyoruz',
        'Enforce debts and judgments in Turkey'
      )
      : familyLawText(
      'Scheidung oder Familienstreit mit Türkeibezug? Wir lösen das ohne Reise.',
      'Türkiye bağlantılı bir aile uyuşmazlığınız mı var? Seyahate gerek kalmadan çözüyoruz.',
      'Divorce or family dispute with a Turkey connection? We resolve it without travel.'
    )
    : title;
  const heroSubtitle = isFamilyLawLandingPage
    ? isVisaEntryLandingPage
      ? familyLawText(
        'Für Deutsche und Drittstaatsangehörige mit Wohnsitz in Deutschland: Wir klären den Grund, beantragen die Aufhebung und klagen, wenn nötig, vor dem türkischen Verwaltungsgericht – per Vollmacht, ohne Reise.',
        'Almanya’da yaşayan Alman vatandaşları ve üçüncü ülke vatandaşları için: sebebi tespit ediyor, kaldırma başvurusunu yapıyor ve gerekirse Türkiye’de idare mahkemesinde dava açıyoruz — vekâletle, seyahate gerek kalmadan.',
        'For German citizens and third-country nationals living in Germany: we establish the reason, apply to have it lifted and, where necessary, sue before the Turkish administrative court — by power of attorney, without travel.'
      )
      : isStrafrechtLandingPage
      ? familyLawText(
        'Vorladung, Haftbefehl oder Interpol Red Notice aus der Türkei? Wir prüfen Ihren Status und vertreten Sie im türkischen Strafverfahren ohne Reise.',
        'Türkiye’den mahkeme celbi, tutuklama müzekkeresi veya Interpol arama bülteni mi var? Almanya’dan durumunuzu kontrol ediyor ve Türk ceza sürecini yönetiyoruz.',
        'Summons, arrest warrant or Interpol Red Notice from Turkey? We check your status and represent you in Turkish criminal proceedings without travel.'
      )
      : isErbrechtLandingPage
      ? familyLawText(
        'Immobilien, Bankkonten oder Grundstücke in der Türkei geerbt? Wir regeln den Nachlass vollständig ohne Reise. Die Erbausschlagung-Frist beträgt 3 Monate.',
        'Türkiye’de miras mı kaldı? Veraset ilamı, tapu devri, reddi miras ve saklı pay süreçlerini Almanya’dan yönetiyoruz. Reddi miras süresi 3 aydır.',
        'Inherited property, land or bank accounts in Turkey? We manage the Turkish inheritance process without travel. The inheritance rejection deadline is 3 months.'
      )
      : isVollmachtLandingPage
      ? familyLawText(
        'Vollmacht auf Türkisch, türkisches Konsulat, deutscher Notar oder Apostille? Wir prüfen, welcher Weg für Immobilien, Erbschaft, Bank, Gericht oder Behörden in der Türkei akzeptiert wird, und bereiten die nächsten Schritte done-for-you vor.',
        'Türkiye için tapu, miras, banka, mahkeme veya resmi kurum vekaletnamesi mi gerekiyor? Konsolosluk mu Alman noteri mi, apostil gerekir mi, hangi belgeler ve ücret kalemleri çıkar, sizin için netleştirip süreci WhatsApp üzerinden başlatıyoruz.',
        'General powers of attorney, notarised powers and apostilles for Turkish authorities — prepared correctly without unnecessary travel.'
      )
      : isTanimaLandingPage
      ? familyLawText(
        'Ihre Ehe gilt in der Türkei noch als bestehend? Wir führen das Tanıma-Verfahren vollständig durch — ohne Reise.',
        'Türkiye’de hâlâ evli mi görünüyorsunuz? Tanıma ve Tenfiz sürecini seyahate gerek kalmadan sizin için yürütüyoruz.',
        'Still considered married in Turkey? We handle the full Tanıma & Tenfiz procedure without travel.'
      )
      : isForderungsvollstreckungLandingPage
      ? familyLawText(
        'Schuldner mit Vermögen in der Türkei? Wir prüfen Titel, Vermögen, Tenfiz, İhtiyati Haciz und den richtigen Vollstreckungsweg — direkt aus Mannheim und Ankara.',
        'Borçlunun Türkiye’de mal varlığı mı var? Başlığı, mal varlığını, tenfiz yolunu, ihtiyati haczi ve icra stratejisini Mannheim ve Ankara’dan değerlendiriyoruz.',
        'Debtor with assets in Turkey? We assess the title, assets, tenfiz route, preliminary attachment and enforcement strategy from Mannheim and Ankara.'
      )
      : familyLawText(
      'Deutsch-türkische Scheidung, Unterhalt und Tanıma & Tenfiz direkt aus Mannheim und Ankara betreut.',
      'Almanya-Türkiye hattında boşanma, nafaka ve Tanıma & Tenfiz süreçlerini Mannheim ve Ankara’dan yönetiyoruz.',
      'German-Turkish divorce, maintenance and Tanıma & Tenfiz handled directly from Mannheim and Ankara.'
    )
    : null;
  const familyLawConversionCards = [
    {
      title: familyLawText('Scheidung in der Türkei', 'Türkiye’de boşanma davası', 'Divorce in Turkey'),
      text: familyLawText(
        'Wir leiten das türkische Scheidungsverfahren aus Deutschland ein und vertreten Sie per Vollmacht vor türkischen Gerichten.',
        'Türkiye’de boşanma davasını Almanya’dan başlatıyor, vekaletname ile Türk mahkemeleri nezdinde temsil sağlıyoruz.',
        'We initiate Turkish divorce proceedings from Germany and represent you before Turkish courts by power of attorney.'
      ),
      icon: Gavel
    },
    {
      title: familyLawText('Scheidungsanerkennung / Tanıma & Tenfiz', 'Almanya boşanma kararının tanınması / Tanıma & Tenfiz', 'Recognition of divorce / Tanıma & Tenfiz'),
      text: familyLawText(
        'Wir klären, ob Ihre deutsche Scheidung in der Türkei anerkannt oder vollstreckbar gemacht werden muss.',
        'Almanya’daki boşanma kararınızın Türkiye’de tanınması veya tenfiz edilmesi gerekip gerekmediğini netleştiriyoruz.',
        'We clarify whether your German divorce must be recognised or made enforceable in Turkey.'
      ),
      icon: FileCheck2
    },
    {
      title: familyLawText('Unterhalt', 'Nafaka', 'Maintenance'),
      text: familyLawText(
        'Wir beraten zu Nafaka, Kindesunterhalt und nachehelichem Unterhalt nach türkischem Recht und zur Durchsetzung in der Türkei.',
        'Tedbir nafakası, iştirak nafakası ve yoksulluk nafakası konularında Türk hukukuna göre değerlendirme ve takip sağlıyoruz.',
        'We advise on Turkish maintenance, child support and post-divorce maintenance, including enforcement in Turkey.'
      ),
      icon: Banknote
    },
    {
      title: familyLawText('Vermögensaufteilung', 'Mal paylaşımı', 'Division of assets'),
      text: familyLawText(
        'Wir prüfen Immobilien, Konten und Vermögen in der Türkei und begleiten die güterrechtliche Auseinandersetzung.',
        'Türkiye’deki taşınmaz, banka hesabı ve malvarlığı değerleri için mal rejimi ve paylaşım sürecini değerlendiriyoruz.',
        'We assess real estate, bank accounts and assets in Turkey and guide the Turkish property-regime process.'
      ),
      icon: Scale
    },
    {
      title: familyLawText('Ohne Reise in die Türkei', 'Türkiye’ye gitmeden süreç yönetimi', 'No travel to Turkey'),
      text: familyLawText(
        'Viele Schritte können über Vollmacht, Konsulat und unsere Standorte in Mannheim und Ankara vollständig aus der Ferne laufen.',
        'Birçok işlem vekaletname, konsolosluk ve Mannheim-Ankara koordinasyonu ile Türkiye’ye gitmeden yürütülebilir.',
        'Many steps can be handled remotely through power of attorney, consular documents and Mannheim-Ankara coordination.'
      ),
      icon: Globe2
    }
  ];
  const familyLawOutcomes = [
    familyLawText('Deutsche Scheidung in der Türkei anerkennen', 'Almanya’daki boşanmanın Türkiye’de tanınması', 'Recognise a German divorce in Turkey'),
    familyLawText('Unterhalt in der Türkei durchsetzen', 'Türkiye’de nafaka takibi', 'Enforce maintenance in Turkey'),
    familyLawText('Verfahren ohne Reise vorbereiten', 'Türkiye’ye gitmeden dava hazırlığı', 'Prepare proceedings without travelling')
  ];
  const familyLawProcessSteps = [
    {
      step: '01',
      title: familyLawText('Fall schildern', 'Dosyanızı anlatın', 'Describe your case'),
      text: familyLawText(
        'Sie senden uns kurz per WhatsApp, worum es geht: Scheidung, Unterhalt oder Anerkennung in der Türkei.',
        'WhatsApp üzerinden kısaca konuyu yazın: boşanma, nafaka veya Türkiye’de tanıma-tenfiz.',
        'Send us a short WhatsApp message about the issue: divorce, maintenance or recognition in Turkey.'
      )
    },
    {
      step: '02',
      title: familyLawText('Unterlagen prüfen', 'Belgeleri inceleyelim', 'Review the documents'),
      text: familyLawText(
        'Wir prüfen Beschlüsse, Vollmachten, Apostillen oder vorhandene Dokumente und sagen Ihnen, welcher Weg sinnvoll ist.',
        'Karar, kesinleşme şerhi, apostil, vekaletname veya mevcut belgelerinizi inceleyerek doğru yolu belirliyoruz.',
        'We review court orders, powers of attorney, apostilles or existing documents and identify the right path.'
      )
    },
    {
      step: '03',
      title: familyLawText('Vertretung in der Türkei starten', 'Türkiye sürecini başlatalım', 'Start representation in Turkey'),
      text: familyLawText(
        'Wenn eine Beauftragung sinnvoll ist, bereiten wir die nächsten Schritte vor und koordinieren das Verfahren mit der Türkei.',
        'Vekalet ve belgeler hazır olduğunda Türkiye’deki dava veya başvuru sürecini Mannheim ve Ankara’dan koordine ediyoruz.',
        'Once the documents are ready, we coordinate the Turkish court or application process from Mannheim and Ankara.'
      )
    }
  ];
  const familyLawProofPoints = [
    {
      label: '01',
      title: familyLawText('Digitaler Zugang zu türkischen Gerichten', 'Türk mahkemelerine dijital erişim', 'Digital access to Turkish courts'),
      text: familyLawText(
        'Als im UYAP-System registrierter Avukat kann Hasan Doğru türkische Verfahren digital verfolgen, Dokumente einsehen und Schritte aus Deutschland koordinieren.',
        'UYAP sistemine kayıtlı Avukat Hasan Doğru, Türkiye’deki dosyaları dijital olarak takip edebilir ve süreci Almanya’dan koordine edebilir.',
        'As a lawyer registered in the UYAP system, Hasan Doğru can follow Turkish proceedings digitally, review documents and coordinate steps from Germany.'
      )
    },
    {
      label: '02',
      title: familyLawText('Ankara Barosu & RAK Karlsruhe', 'Çifte baro kaydı', 'Dual bar registration'),
      text: familyLawText(
        'Mit Ankara Barosu und Anwaltskammer Karlsruhe (§207 BRAO) vertreten wir Mandanten direkt im türkischen Recht, ohne Kooperationspartner oder Mittelsmann.',
        'Ankara Barosu üyeliği ve Karlsruhe Barosu §207 BRAO kaydı sayesinde Türk hukuku süreçlerini aracısız yürütüyoruz.',
        'With Ankara Bar membership and Karlsruhe Bar registration under §207 BRAO, we handle Turkish-law matters directly.'
      )
    },
    {
      label: '03',
      title: familyLawText('70+ Bewertungen · 5,0 Sterne', '70+ yorum · 5,0 yıldız', '70+ reviews · 5.0 stars'),
      text: familyLawText(
        'Über 70 Mandantenbewertungen mit Bestnote zeigen, dass persönliche, transparente und ergebnisorientierte Betreuung für uns kein Werbesatz ist.',
        '70’ten fazla müvekkil yorumu ve 5,0 yıldız, kişisel ve sonuç odaklı çalışma biçimimizin güçlü bir göstergesidir.',
        'More than 70 client reviews with a 5.0 rating show our focus on personal, transparent and results-oriented support.'
      )
    },
    {
      label: '04',
      title: familyLawText('Deutschlandweit erreichbar', 'Almanya genelinde ulaşılabilir', 'Available throughout Germany'),
      text: familyLawText(
        'Ob Berlin, Hamburg, Köln, München oder Mannheim: Viele familienrechtliche Türkei-Verfahren lassen sich per WhatsApp, Telefon, Video und Vollmacht vorbereiten.',
        'Berlin, Hamburg, Köln, Münih veya Mannheim fark etmez: Birçok aile hukuku süreci WhatsApp, telefon, video ve vekaletname ile hazırlanabilir.',
        'Whether you are in Berlin, Hamburg, Cologne, Munich or Mannheim, many Turkey-related family-law matters can be prepared by WhatsApp, phone, video and power of attorney.'
      )
    },
    {
      label: '05',
      title: familyLawText('Büro in Ankara', 'Ankara’da ofis', 'Office in Ankara'),
      text: familyLawText(
        'Neben dem Standort in Deutschland gibt es ein echtes Büro in Ankara. Das schafft direkten Zugang zu türkischen Gerichten, Notaren und Behörden, wenn schnelles Handeln zählt.',
        'Almanya’daki ofisin yanında Ankara’da gerçek bir ofis bulunması, mahkeme, noter ve resmi kurum süreçlerinde doğrudan hareket imkanı sağlar.',
        'Alongside the German office, the Ankara office provides direct access to Turkish courts, notaries and authorities when speed matters.'
      )
    }
  ];
  const familyLawTestimonials = [
    {
      name: 'Hatice Kul',
      area: 'Tanıma & Tenfiz',
      text: familyLawText(
        'Ich möchte mich herzlich bei Herrn Doğru für seine hervorragende Unterstützung in meiner Tanıma ve Tenfiz davası bedanken. Von Anfang an habe ich mich bei ihm sehr gut aufgehoben gefühlt.',
        'Tanıma ve tenfiz davamda Sayın Doğru’nun desteği için içtenlikle teşekkür ederim. En başından itibaren kendimi güvende hissettim.',
        'I sincerely thank Mr Doğru for his excellent support in my Tanıma ve Tenfiz case. From the very beginning, I felt in safe hands.'
      )
    },
    {
      name: 'İnci Şen',
      area: familyLawText('Verfahren in der Türkei', 'Türkiye’de dava süreci', 'Proceedings in Turkey'),
      text: familyLawText(
        'Top Kanzlei, sehr zu empfehlen! Kompetenter, sachlich versierter und empathischer Avukat, der mich bei zwei Verfahren in der Türkei äußerst erfolgreich unterstützt hat.',
        'Harika bir hukuk bürosu, kesinlikle tavsiye ederim. Türkiye’deki iki davamda beni son derece başarılı şekilde destekledi.',
        'Excellent law office, highly recommended. He supported me very successfully in two proceedings in Turkey.'
      )
    },
    {
      name: 'Tuğçe Garip',
      area: familyLawText('Deutschland-Türkei Bezug', 'Almanya-Türkiye bağlantısı', 'Germany-Turkey matter'),
      text: familyLawText(
        'Herr Hasan hat den Prozess aufmerksam verfolgt und mit seinem Wissen und seiner Erfahrung sehr detaillierte Informationen über die Verfahren meines Falls sowohl in der Türkei als auch in Deutschland gegeben.',
        'Hasan Bey süreci dikkatle takip etti ve davamın hem Türkiye hem Almanya tarafı hakkında çok detaylı bilgi verdi.',
        'Hasan followed the process attentively and gave very detailed information about both the Turkish and German sides of my case.'
      )
    }
  ];
  const tanimaConversionCards = [
    {
      title: familyLawText('Deutsche Scheidung anerkennen', 'Alman boşanmasını tanıtmak', 'Recognise a German divorce'),
      text: familyLawText(
        'Wir führen das Tanıma-Verfahren, damit Ihre deutsche Scheidung in der Türkei rechtlich wirksam wird.',
        'Almanya’daki boşanma kararınızın Türkiye’de hukuken geçerli sayılması için Tanıma sürecini yürütüyoruz.',
        'We conduct the Tanıma procedure so your German divorce becomes legally effective in Turkey.'
      ),
      icon: FileCheck2
    },
    {
      title: familyLawText('Tenfiz bei Unterhalt & Vermögen', 'Nafaka ve mal paylaşımı için Tenfiz', 'Tenfiz for maintenance and assets'),
      text: familyLawText(
        'Wenn Unterhalt oder Vermögen vollstreckt werden müssen, prüfen und führen wir das Tenfiz-Verfahren.',
        'Nafaka veya mal paylaşımı hükümleri uygulanacaksa Tenfiz gerekip gerekmediğini değerlendiriyoruz.',
        'If maintenance or asset provisions must be enforced, we assess and conduct the Tenfiz procedure.'
      ),
      icon: Scale
    },
    {
      title: familyLawText('Unterlagen vollständig vorbereiten', 'Belgeleri eksiksiz hazırlamak', 'Prepare the documents'),
      text: familyLawText(
        'Scheidungsbeschluss, Rechtskraftvermerk, Apostille, Übersetzung und Vollmacht werden strukturiert geprüft.',
        'Boşanma kararı, kesinleşme şerhi, apostil, tercüme ve vekaletname eksiksiz şekilde kontrol edilir.',
        'We check the divorce decision, finality note, apostille, translation and power of attorney in a structured way.'
      ),
      icon: Gavel
    },
    {
      title: familyLawText('Keine Reise in die Türkei', 'Türkiye’ye gitmeden süreç', 'No travel to Turkey'),
      text: familyLawText(
        'Mit geeigneter Vollmacht vertreten wir Sie vor türkischen Gerichten und koordinieren die Folgeschritte.',
        'Uygun vekaletname ile Türk mahkemelerinde sizi temsil ediyor ve sonraki adımları koordine ediyoruz.',
        'With a suitable power of attorney, we represent you before Turkish courts and coordinate the follow-up steps.'
      ),
      icon: Globe2
    },
    {
      title: familyLawText('Personenstand aktualisieren', 'Nüfus kaydını güncellemek', 'Update marital status'),
      text: familyLawText(
        'Nach Anerkennung unterstützen wir die Schritte, damit Ihr Personenstand in türkischen Registern aktualisiert wird.',
        'Tanıma kararı sonrası Türkiye’deki nüfus kaydınızın güncellenmesi için gerekli adımları takip ediyoruz.',
        'After recognition, we support the steps needed to update your marital status in Turkish registers.'
      ),
      icon: UsersRound
    },
    {
      title: familyLawText('Kosten & Dauer realistisch klären', 'Süre ve maliyeti netleştirmek', 'Clarify timing and costs'),
      text: familyLawText(
        'Sie erhalten früh eine realistische Einschätzung zu Dokumenten, Dauer, Kosten und möglichen Risiken.',
        'Belgeler, süre, masraflar ve olası riskler konusunda baştan gerçekçi bir değerlendirme sunuyoruz.',
        'You receive an early, realistic assessment of documents, timing, costs and possible risks.'
      ),
      icon: Banknote
    }
  ];
  const tanimaOutcomes = [
    familyLawText('Meine Scheidung gilt nicht in der Türkei', 'Almanya’da boşandım, Türkiye’de geçerli mi?', 'My German divorce is not valid in Turkey'),
    familyLawText('Scheidung Türkei anerkennen', 'Alman boşanmasını Türkiye’de tanıtmak', 'Recognise a German divorce in Turkey'),
    familyLawText('Tanıma oder Tenfiz: welchen Weg brauche ich?', 'Tanıma mı Tenfiz mi gerekiyor?', 'Tanıma or Tenfiz: which route do I need?'),
    familyLawText('Ohne Reise den Personenstand klären', 'Seyahate gerek kalmadan nüfus kaydını düzeltmek', 'Fix marital status without travelling')
  ];
  const tanimaProcessSteps = [
    {
      step: '01',
      title: familyLawText('Fall und Urteil senden', 'Kararınızı gönderin', 'Send the decision'),
      text: familyLawText(
        'Sie schicken uns den Scheidungsbeschluss oder vorhandene Unterlagen per WhatsApp zur ersten Einordnung.',
        'Boşanma kararınızı veya mevcut belgelerinizi WhatsApp üzerinden ilk değerlendirme için gönderirsiniz.',
        'Send us your divorce decision or existing documents on WhatsApp for an initial assessment.'
      )
    },
    {
      step: '02',
      title: familyLawText('Dokumente prüfen', 'Belgeleri inceleyelim', 'Review documents'),
      text: familyLawText(
        'Wir prüfen Rechtskraft, Apostille, Übersetzung, Vollmacht und ob Tanıma oder Tenfiz erforderlich ist.',
        'Kesinleşme, apostil, tercüme, vekaletname ve Tanıma mı Tenfiz mi gerektiğini kontrol ederiz.',
        'We check finality, apostille, translation, power of attorney and whether Tanıma or Tenfiz is required.'
      )
    },
    {
      step: '03',
      title: familyLawText('Verfahren in der Türkei starten', 'Türkiye’de süreci başlatalım', 'Start the Turkish procedure'),
      text: familyLawText(
        'Nach Beauftragung reichen wir den Antrag ein, vertreten Sie vor Gericht und koordinieren die Registeränderung.',
        'Vekalet sonrası başvuruyu yapar, mahkemede sizi temsil eder ve nüfus kaydı adımlarını koordine ederiz.',
        'After instruction, we file the application, represent you in court and coordinate the registry update.'
      )
    }
  ];
  const tanimaProofPoints = [
    {
      label: '01',
      title: familyLawText('Anerkennung ist kein neues Scheidungsverfahren', 'Tanıma yeni bir boşanma davası değildir', 'Recognition is not a new divorce'),
      text: familyLawText(
        'Das Ziel ist nicht die erneute Scheidung, sondern die rechtliche Wirksamkeit des deutschen Urteils in der Türkei.',
        'Amaç yeniden boşanmak değil, Almanya kararının Türkiye’de hukuken geçerli hale gelmesidir.',
        'The goal is not to divorce again, but to make the German decision legally effective in Turkey.'
      )
    },
    {
      label: '02',
      title: familyLawText('Dokumentfehler kosten Monate', 'Belge hataları aylar kaybettirebilir', 'Document errors cost months'),
      text: familyLawText(
        'Fehlende Apostillen, unklare Rechtskraftvermerke oder falsche Übersetzungen verzögern Tanıma-Verfahren häufig.',
        'Eksik apostil, belirsiz kesinleşme şerhi veya hatalı tercüme Tanıma sürecini sıkça geciktirir.',
        'Missing apostilles, unclear proof of finality or incorrect translations often delay recognition proceedings.'
      )
    },
    {
      label: '03',
      title: familyLawText('Direkte Türkei-Kompetenz', 'Doğrudan Türkiye uzmanlığı', 'Direct Turkey expertise'),
      text: familyLawText(
        'Ankara Barosu, §207 BRAO und Ankara-Standort ermöglichen kurze Wege zu türkischen Gerichten und Behörden.',
        'Ankara Barosu, §207 BRAO kaydı ve Ankara ofisi Türk mahkemeleri ve makamlarıyla doğrudan çalışma sağlar.',
        'Ankara Bar membership, §207 BRAO registration and the Ankara office allow direct coordination with Turkish courts and authorities.'
      )
    },
    {
      label: '04',
      title: familyLawText('Deutschlandweit ohne Reise betreut', 'Almanya genelinde seyahatsiz destek', 'Nationwide support without travel'),
      text: familyLawText(
        'Mandanten aus ganz Deutschland können die Vorbereitung per WhatsApp, Telefon, Video und Vollmacht durchführen.',
        'Almanya genelindeki müvekkiller hazırlığı WhatsApp, telefon, video ve vekaletname ile yapabilir.',
        'Clients throughout Germany can prepare the matter by WhatsApp, phone, video and power of attorney.'
      )
    },
    {
      label: '05',
      title: familyLawText('70+ Bewertungen · 5,0 Sterne', '70+ yorum · 5,0 yıldız', '70+ reviews · 5.0 stars'),
      text: familyLawText(
        'Die Bewertungen zeigen: klare Kommunikation, transparente Schritte und verlässliche Begleitung zählen.',
        'Yorumlar; net iletişim, şeffaf adımlar ve güvenilir takibin ne kadar önemli olduğunu gösterir.',
        'The reviews reflect clear communication, transparent steps and reliable guidance.'
      )
    }
  ];
  const vollmachtConversionCards = [
    {
      title: familyLawText('Vollmacht auf Türkisch vorbereiten', 'Türkiye için vekaletname Almanya', 'Power of attorney from Germany for Turkey'),
      text: familyLawText(
        'Wir prüfen nicht nur die Übersetzung, sondern den türkischen Wortlaut, die Befugnisse und die Akzeptanz bei türkischen Behörden.',
        'Tapu, miras, banka, mahkeme veya resmi kurum için Türkiye’de kabul edilecek vekaletname yolunu belirliyoruz.',
        'We check which power of attorney Turkish authorities will accept for property, inheritance, banking, court or consular matters.'
      ),
      icon: FileCheck2,
      keywords: [
        familyLawText('Vollmacht Türkei Deutschland', 'vekaletname almanya', 'Turkey power of attorney Germany'),
        familyLawText('Vollmacht für türkische Behörden', 'Türkiye için vekaletname', 'power of attorney for Turkish authorities')
      ]
    },
    {
      title: familyLawText('Türkisches Konsulat oder deutscher Notar?', 'Konsolosluk mu Alman noteri mi?', 'Consulate or German notary?'),
      text: familyLawText(
        'Wir vergleichen Konsulatstermin und deutsche notarielle Vollmacht mit Apostille, Übersetzung, Terminlage und Kosten.',
        'Konsolosluk vekaletnamesi ile Alman noter vekaletnamesini apostil, tercüme, randevu ve ücret açısından karşılaştırıyoruz.',
        'We compare the consular route and German notarial route with apostille, translation, appointment availability and costs.'
      ),
      icon: Gavel,
      keywords: [
        familyLawText('Notarielle Vollmacht Türkei', 'almanya noter vekaletname', 'notarial power of attorney Turkey'),
        familyLawText('Konsulat Vollmacht Türkei', 'konsolosluk vekaletname', 'consular power of attorney Turkey')
      ]
    },
    {
      title: familyLawText('Apostille Türkei Dokumente', 'Apostil Almanya Türkiye', 'Apostille for Turkey documents'),
      text: familyLawText(
        'Apostille Türkei: Wir klären, wann Apostille nötig ist, welche Stelle zuständig ist und welche beglaubigte Übersetzung folgt.',
        'Apostil Almanya Türkiye işlemlerinde apostilin gerekip gerekmediğini, yetkili makamı ve tercüme adımını netleştiriyoruz.',
        'We identify the competent authority and prepare documents for use in Turkey.'
      ),
      icon: Globe2,
      keywords: [
        familyLawText('Apostille Deutschland Türkei', 'almanyada apostil nereden alınır', 'apostille Germany Turkey'),
        familyLawText('Apostille für Vollmacht', 'vekaletname apostil', 'apostille for power of attorney')
      ]
    },
    {
      title: familyLawText('Vollmacht für Immobilien Türkei', 'Tapu vekaletname Almanya', 'Property power of attorney Turkey'),
      text: familyLawText(
        'Für Kauf, Verkauf, Tapu-Übertragung, Grundbuchauskunft oder Immobilienverwaltung in der Türkei.',
        'Türkiye’de tapu devri, satış, alım, tapu bilgisi veya gayrimenkul yönetimi için özel vekaletname hazırlığı.',
        'For purchase, sale, land registry transfer or management of property in Turkey.'
      ),
      icon: Scale,
      keywords: [
        familyLawText('Immobilienvollmacht Türkei', 'tapu vekaletname almanya', 'property power of attorney Turkey'),
        familyLawText('Tapu Vollmacht Deutschland', 'tapu işlemleri vekaletname', 'land registry power of attorney Germany')
      ]
    },
    {
      title: familyLawText('Vollmacht für Erbschaft Türkei', 'Miras vekaletname Almanya', 'Inheritance power of attorney Turkey'),
      text: familyLawText(
        'Für Veraset İlamı, Nachlassabwicklung, Grundbuchübertragung und Bankangelegenheiten nach einem Todesfall.',
        'Veraset ilamı, miras işlemleri, tapu devri ve vefat sonrası banka işlemleri için vekaletname.',
        'For probate, estate handling, land registry transfers and banking matters after a death.'
      ),
      icon: UsersRound,
      keywords: [
        familyLawText('Erbschaftsvollmacht Türkei', 'miras vekaletname almanya', 'inheritance power of attorney Turkey'),
        familyLawText('Veraset İlamı Vollmacht', 'veraset ilamı vekaletname', 'probate power of attorney')
      ]
    },
    {
      title: familyLawText('Kosten und Unterlagen vorab klären', 'Vekaletname ücreti ve gerekli belgeler', 'Clarify costs and documents upfront'),
      text: familyLawText(
        'Wir erklären, welche Kostenblöcke und Unterlagen entstehen können: Konsulat, Notar, Apostille, Übersetzung und anwaltliche Vorbereitung.',
        'Noter, konsolosluk, apostil, tercüme ve hukuki hazırlık için hangi ücret kalemlerinin oluşacağını baştan açıklıyoruz.',
        'We explain the cost blocks: notary, consulate, apostille, translation and legal preparation.'
      ),
      icon: Banknote,
      keywords: [
        familyLawText('Vollmacht Türkei Kosten', 'vekalet ücreti almanya', 'Turkey power of attorney costs'),
        familyLawText('Vollmacht Unterlagen', 'vekalet için ne lazım', 'power of attorney documents')
      ]
    }
  ];
  const vollmachtOutcomes = [
    familyLawText('Vollmacht auf Türkisch vorbereiten', 'Vekaletname Almanya nasıl çıkarılır', 'Power of attorney for Turkey from Germany'),
    familyLawText('Türkisches Konsulat oder deutscher Notar', 'Konsolosluk mu Alman noteri mi', 'Clarify consulate or German notary'),
    familyLawText('Apostille Türkei und Übersetzung prüfen', 'Apostil gerekir mi', 'Check apostille and translation'),
    familyLawText('Kosten und Unterlagen vorab kennen', 'Vekaletname ücreti ve gerekli belgeler', 'Know costs and documents upfront')
  ];
  const vollmachtProcessSteps = [
    {
      step: '01',
      title: familyLawText('WhatsApp-Check starten', 'WhatsApp’tan işlem amacını gönderin', 'Start the WhatsApp check'),
      text: familyLawText(
        'Sie schildern kurz, ob es um Tapu, Erbschaft, Bank, Gericht, Apostille, Konsulat oder einen anderen Zweck geht.',
        'Tapu, miras, banka, mahkeme, apostil, konsolosluk veya başka bir işlem olup olmadığını kısaca yazarsınız.',
        'Tell us whether it concerns property, inheritance, banking, court, apostille, consular use or another purpose.'
      )
    },
    {
      step: '02',
      title: familyLawText('Route, Wortlaut und Dokumente festlegen', 'Yol, metin ve belge listesini netleştirelim', 'Set route, wording and documents'),
      text: familyLawText(
        'Wir prüfen Konsulat oder deutschen Notar, notwendige Befugnisse, Apostille, Übersetzung, Fotos und Unterlagen.',
        'Konsolosluk veya Alman noteri yolunu, gerekli yetkileri, apostili, tercümeyi, fotoğraf ve belgeleri kontrol ederiz.',
        'We check consulate or German notary, required powers, apostille, translation, photos and documents.'
      )
    },
    {
      step: '03',
      title: familyLawText('Done-for-you vorbereiten lassen', 'Süreci sizin için hazır hale getirelim', 'Make the process done-for-you'),
      text: familyLawText(
        'Wir koordinieren die nächsten Schritte, damit die Vollmacht in der Türkei praktisch verwendet werden kann.',
        'Vekaletnamenin Türkiye’de kullanılabilmesi için sonraki adımları koordine eder, hata riskini azaltırız.',
        'We coordinate the next steps so the power of attorney can be used practically in Turkey.'
      )
    }
  ];
  const vollmachtProofPoints = [
    {
      label: '01',
      title: familyLawText('Türkei-spezifische Formulierungen', 'Türkiye’de kabul edilecek yetki metni', 'Turkey-specific wording'),
      text: familyLawText(
        'Eine allgemeine deutsche Vollmacht reicht oft nicht. Türkische Behörden verlangen konkrete Befugnisse.',
        'Genel bir Alman vekaletnamesi çoğu zaman yetmez. Türk makamları tapu, miras, banka veya mahkeme yetkilerini açıkça görmek ister.',
        'A generic German power of attorney is often not enough. Turkish authorities require specific powers.'
      )
    },
    {
      label: '02',
      title: familyLawText('Konsulat oder Notar richtig wählen', 'Konsolosluk mu noter mi hatasını önleme', 'Choose consulate or notary correctly'),
      text: familyLawText(
        'Wir filtern DIY-Fehler: falscher Weg, falsche Stelle, fehlende Apostille, fehlende Übersetzung oder unpassende Beglaubigung.',
        'Yanlış yol, yanlış makam, eksik apostil, eksik tercüme veya uygun olmayan tasdik gibi hataların önüne geçiyoruz.',
        'We help avoid DIY errors: wrong route, wrong authority, missing apostille, missing translation or unsuitable certification.'
      )
    },
    {
      label: '03',
      title: familyLawText('Immobilien & Erbschaft im Blick', 'Tapu ve miras odaklı hazırlık', 'Property and inheritance focus'),
      text: familyLawText(
        'Gerade bei Tapu, Erbschaft und Banken muss die Vollmacht den späteren Zweck präzise abdecken.',
        'Özellikle tapu, miras ve banka işlemlerinde vekaletname sonraki amacı net şekilde kapsamalıdır.',
        'For land registry, inheritance and banking matters, the power of attorney must precisely cover the intended use.'
      )
    },
    {
      label: '04',
      title: familyLawText('Kosten und Unterlagen transparent', 'Ücret ve belge listesi net', 'Transparent costs and documents'),
      text: familyLawText(
        'Wir erklären vorab, welche Unterlagen und Kostenblöcke bei Notar, Konsulat, Apostille und Übersetzung entstehen können.',
        'Noter, konsolosluk, apostil ve tercüme için hangi belgeler ve ücret kalemleri çıkabileceğini baştan açıklarız.',
        'We explain upfront which documents and cost blocks may arise for notary, consulate, apostille and translation.'
      )
    },
    {
      label: '05',
      title: familyLawText('70+ Bewertungen · 5,0 Sterne', '70+ yorum · 5,0 yıldız', '70+ reviews · 5.0 stars'),
      text: familyLawText(
        'Klare Vorbereitung spart Zeit, Rückfragen und Ablehnungen bei türkischen Behörden.',
        'Doğru hazırlık Türk makamlarında zaman kaybını, ek soruları ve ret riskini azaltır.',
        'Clear preparation saves time, follow-up questions and rejection risk with Turkish authorities.'
      )
    }
  ];
  const vollmachtSearchIntentBlocks = [
    {
      title: familyLawText('Türkisches Konsulat oder deutscher Notar?', 'Konsolosluk mu Alman noteri mi?', 'Consulate or German notary?'),
      text: familyLawText(
        'Konsulatstermin und deutsche notarielle Vollmacht führen nicht über dieselben Schritte. Wir prüfen Terminlage, Anerkennung, Apostille, Übersetzung und Zweck der Vollmacht.',
        'Konsolosluk vekaletnamesi ile Alman noterinde düzenlenen vekaletname aynı süreç değildir. Randevu, kabul şartı, apostil, tercüme ve işlem amacına göre doğru yolu seçiyoruz.',
        'The consular route and German notarial route do not follow the same steps. We check appointments, acceptance, apostille, translation and purpose.'
      )
    },
    {
      title: familyLawText('Welche Unterlagen brauche ich?', 'Vekaletname için hangi belgeler gerekir?', 'Which documents do I need?'),
      text: familyLawText(
        'Ausweis, Daten der bevollmächtigten Person, Zweck, Aktenzeichen, Tapu-Daten, Fotos oder Vorlagen der türkischen Behörde können nötig sein.',
        'Kimlik, vekil bilgileri, işlem amacı, dosya numarası, tapu bilgileri, fotoğraf veya kurumun istediği metin işlem türüne göre gerekebilir.',
        'ID, representative details, purpose, file number, land-registry data, photos or authority templates may be required depending on the matter.'
      )
    },
    {
      title: familyLawText('Wann ist Apostille nötig?', 'Apostil gerekir mi?', 'When is apostille needed?'),
      text: familyLawText(
        'Bei deutschen Notar- oder Behördendokumenten ist für die Türkei häufig Apostille plus Übersetzung nötig. Bei Konsularvollmachten kann die Bewertung anders sein.',
        'Alman noteri veya Alman makamı belgesi Türkiye’de kullanılacaksa çoğu zaman apostil ve tercüme gerekir. Konsolosluk vekaletnamesinde durum farklı olabilir.',
        'German notarial or authority documents often need apostille plus translation for Turkey. Consular powers of attorney may be different.'
      )
    },
    {
      title: familyLawText('Was kostet die Vollmacht?', 'Vekaletname ücreti nasıl oluşur?', 'What does the power of attorney cost?'),
      text: familyLawText(
        'Kosten hängen von Notar oder Konsulat, Apostille, Übersetzung, Umfang des Textes und anwaltlicher Vorbereitung ab.',
        'Ücret; noter veya konsolosluk yolu, apostil, tercüme, metnin kapsamı ve hukuki hazırlık adımlarına göre oluşur.',
        'Costs depend on notary or consulate route, apostille, translation, scope of wording and legal preparation.'
      )
    },
    {
      title: familyLawText('Für welche Städte und Konsulate?', 'Stuttgart, Karlsruhe, Frankfurt ve diğer şehirler', 'Which cities?'),
      text: familyLawText(
        'Wir unterstützen Mandanten deutschlandweit, etwa Hamburg, Köln, Düsseldorf, Nürnberg, Essen, Frankfurt, Stuttgart, Karlsruhe, Berlin, München und Mannheim.',
        'Stuttgart, Karlsruhe, Frankfurt, Köln, Düsseldorf, Nürnberg, Berlin, Münih, Mannheim ve Almanya genelindeki müvekkillerle çalışıyoruz.',
        'We support clients throughout Germany, including Stuttgart, Karlsruhe, Frankfurt, Cologne, Düsseldorf, Nuremberg, Berlin, Munich and Mannheim.'
      )
    },
    {
      title: familyLawText('Für welche Vorgänge?', 'Tapu, miras, banka ve mahkeme işlemleri', 'Which matters?'),
      text: familyLawText(
        'Immobilien, Erbschaft, Bankkonten, Gerichtsverfahren, Scheidung, Behördenvorgänge und Unternehmensangelegenheiten erfordern unterschiedliche Befugnisse.',
        'Tapu, miras, banka hesabı, dava, boşanma, resmi kurum veya şirket işlemleri farklı yetkiler gerektirebilir.',
        'Property, inheritance, bank accounts, court cases, divorce, authority matters and company issues may require different powers.'
      )
    }
  ];
  const erbrechtConversionCards = [
    {
      title: familyLawText('Erbschaft Türkei beantragen', 'Türkiye’de miras işlemlerini başlatmak', 'Start inheritance proceedings in Turkey'),
      text: familyLawText(
        'Wir beantragen Veraset İlamı, klären Erbquoten und bereiten die nächsten Schritte für den Nachlass in der Türkei vor.',
        'Veraset ilamı, miras payları ve Türkiye’deki miras sürecinin sonraki adımlarını hazırlıyoruz.',
        'We apply for the Turkish certificate of inheritance, clarify shares and prepare the next steps for the estate in Turkey.'
      ),
      icon: FileCheck2
    },
    {
      title: familyLawText('Erbschein Türkei beantragen', 'Veraset ilamı Almanya’dan almak', 'Obtain Turkish certificate of inheritance'),
      text: familyLawText(
        'Der türkische Erbschein ist Grundlage für Bankkonten, Immobilien, Grundstücke und viele Behördenvorgänge.',
        'Veraset ilamı banka, tapu, arsa ve resmi kurum işlemlerinin temel belgesidir.',
        'The Turkish certificate of inheritance is the basis for bank accounts, property, land and many authority steps.'
      ),
      icon: Gavel
    },
    {
      title: familyLawText('Erbausschlagung Türkei Frist', 'Reddi miras Almanya', 'Inheritance rejection deadline'),
      text: familyLawText(
        'Die Frist zur Erbausschlagung in der Türkei beträgt regelmäßig 3 Monate. Wer sie verpasst, kann für Schulden haften.',
        'Türkiye’de reddi miras süresi genellikle 3 aydır. Süre kaçarsa borçlardan sorumluluk doğabilir.',
        'The deadline to reject an inheritance in Turkey is generally 3 months. Missing it can create liability for debts.'
      ),
      icon: Banknote
    },
    {
      title: familyLawText('Erbschaftssteuer Türkei', 'Veraset vergisi Almanya', 'Inheritance tax in Turkey'),
      text: familyLawText(
        'Wir klären Veraset ve İntikal Vergisi, Fristen und Pflichten für Erben mit Wohnsitz in Deutschland.',
        'Almanya’da yaşayan mirasçılar için veraset ve intikal vergisi, süreler ve yükümlülükleri netleştiriyoruz.',
        'We clarify Turkish inheritance tax, deadlines and obligations for heirs living in Germany.'
      ),
      icon: Scale
    },
    {
      title: familyLawText('Pflichtteil Türkei', 'Saklı pay Almanya', 'Compulsory share in Turkey'),
      text: familyLawText(
        'Bei verletztem Pflichtteil prüfen wir Ansprüche nach türkischem Erbrecht und mögliche Tenkis-Dava-Schritte.',
        'Saklı pay ihlali varsa Türk miras hukukuna göre haklarınızı ve tenkis davası yolunu değerlendiriyoruz.',
        'If compulsory share rights are infringed, we assess claims under Turkish inheritance law and reduction actions.'
      ),
      icon: UsersRound
    },
    {
      title: familyLawText('Doppelstaatsbürgerschaft Erbrecht Türkei', 'Çifte vatandaşlık miras Türkiye', 'Dual citizenship inheritance Turkey'),
      text: familyLawText(
        'Wir prüfen, welches Recht gilt und welche Schritte bei Erbfällen zwischen Deutschland und der Türkei erforderlich sind.',
        'Almanya-Türkiye miraslarında hangi hukukun uygulanacağını ve hangi adımların gerektiğini değerlendiriyoruz.',
        'We assess applicable law and required steps in inheritance matters between Germany and Turkey.'
      ),
      icon: Globe2
    }
  ];
  const erbrechtOutcomes = [
    familyLawText('Erbrecht Türkei Anwalt einschalten', 'Miras avukatı Almanya', 'Turkish inheritance lawyer Germany'),
    familyLawText('Erbschein Türkei beantragen', 'Veraset ilamı Almanya', 'Obtain certificate of inheritance in Turkey'),
    familyLawText('Erbausschlagung Türkei Frist beachten', 'Reddi miras Almanya 3 aylık süre', 'Observe the 3-month inheritance rejection deadline'),
    familyLawText('Pflichtteil und Erbschaftssteuer Türkei klären', 'Saklı pay ve veraset vergisi Türkiye', 'Clarify compulsory share and inheritance tax in Turkey')
  ];
  const erbrechtProcessSteps = [
    {
      step: '01',
      title: familyLawText('Nachlass schildern', 'Mirası anlatın', 'Describe the estate'),
      text: familyLawText(
        'Sie senden uns kurz, ob es um Immobilie, Bankkonto, Grundstück, Schulden, Testament oder Erbausschlagung geht.',
        'Tapu, banka hesabı, arsa, borç, vasiyetname veya reddi miras konusu olup olmadığını kısaca anlatırsınız.',
        'Tell us whether the matter concerns property, bank accounts, land, debts, a will or inheritance rejection.'
      )
    },
    {
      step: '02',
      title: familyLawText('Fristen und Unterlagen prüfen', 'Süreleri ve belgeleri inceleyelim', 'Check deadlines and documents'),
      text: familyLawText(
        'Wir prüfen Veraset İlamı, Vollmacht, Sterbeurkunde, Erbquoten und die 3-Monats-Frist zur Erbausschlagung.',
        'Veraset ilamı, vekaletname, ölüm belgesi, miras payları ve 3 aylık reddi miras süresini kontrol ederiz.',
        'We check the certificate of inheritance, power of attorney, death certificate, shares and the 3-month rejection deadline.'
      )
    },
    {
      step: '03',
      title: familyLawText('Türkei-Verfahren starten', 'Türkiye sürecini başlatalım', 'Start the Turkish process'),
      text: familyLawText(
        'Wir beantragen die notwendigen Schritte in der Türkei und koordinieren Erbschein, Tapu, Steuer und Gerichte.',
        'Türkiye’de gerekli başvuruları yapar; veraset ilamı, tapu, vergi ve mahkeme süreçlerini koordine ederiz.',
        'We file the necessary steps in Turkey and coordinate certificate, land registry, tax and court matters.'
      )
    }
  ];
  const erbrechtProofPoints = [
    {
      label: '01',
      title: familyLawText('3-Monats-Frist als Risiko', '3 aylık süre kritik', '3-month deadline risk'),
      text: familyLawText(
        'Bei Erbausschlagung in der Türkei ist Zeit entscheidend. Wer zu spät reagiert, kann rechtlich als Erbe gelten.',
        'Türkiye’de reddi mirasta zaman kritiktir. Geç kalan kişi hukuken mirasçı sayılabilir.',
        'In Turkish inheritance rejection, timing is critical. Acting too late can mean being treated as heir.'
      )
    },
    {
      label: '02',
      title: familyLawText('Türkisches Erbrecht statt deutsches Bauchgefühl', 'Alman mantığı değil Türk miras hukuku', 'Turkish law, not German assumptions'),
      text: familyLawText(
        'Erbquoten, Pflichtteil, Tapu und Steuer funktionieren in der Türkei anders als viele Erben in Deutschland erwarten.',
        'Miras payı, saklı pay, tapu ve vergi Türkiye’de Almanya’daki beklentilerden farklı işler.',
        'Shares, compulsory rights, land registry and tax work differently in Turkey than many heirs in Germany expect.'
      )
    },
    {
      label: '03',
      title: familyLawText('Direkter Zugang in der Türkei', 'Türkiye’de doğrudan takip', 'Direct access in Turkey'),
      text: familyLawText(
        'Ankara Barosu, §207 BRAO und Standort Ankara helfen bei Gerichten, Notaren, Tapu und Behörden.',
        'Ankara Barosu, §207 BRAO kaydı ve Ankara ofisi mahkeme, noter, tapu ve resmi kurumlarda doğrudan takip sağlar.',
        'Ankara Bar membership, §207 BRAO registration and the Ankara office support court, notary, land registry and authority steps.'
      )
    },
    {
      label: '04',
      title: familyLawText('Ohne Reise aus Deutschland', 'Almanya’dan seyahatsiz işlem', 'No travel from Germany'),
      text: familyLawText(
        'Viele Erbschaftsschritte können per Vollmacht, WhatsApp, Telefon und Video vorbereitet werden.',
        'Birçok miras işlemi vekaletname, WhatsApp, telefon ve video ile hazırlanabilir.',
        'Many inheritance steps can be prepared by power of attorney, WhatsApp, phone and video.'
      )
    },
    {
      label: '05',
      title: familyLawText('70+ Bewertungen · 5,0 Sterne', '70+ yorum · 5,0 yıldız', '70+ reviews · 5.0 stars'),
      text: familyLawText(
        'Gerade in Erbfällen zählt transparente Kommunikation, weil Fristen, Familie und Vermögen zusammenkommen.',
        'Miras dosyalarında süreler, aile ve malvarlığı birlikte olduğu için şeffaf iletişim çok önemlidir.',
        'In inheritance matters, transparent communication matters because deadlines, family and assets all meet.'
      )
    }
  ];
  const strafrechtConversionCards = [
    {
      title: familyLawText('Aktenstatus, Haftbefehl und Red Notice', 'Ceza dosyası, yakalama kararı ve kırmızı bülten', 'Case status, arrest warrant and Red Notice'),
      text: familyLawText(
        'Vor einer Reise oder Aussage klären wir Ermittlungsstand, Vorladung, Haftbefehl, Reiseverbot, Interpol-Risiko und nächste Schritte.',
        'Türkiye’de soruşturma, mahkeme celbi, yakalama kararı, tutuklama riski veya kırmızı bülten ihtimali varsa önce dosya statüsünü ve seyahat riskini netleştiriyoruz.',
        'Before travel or a statement, we clarify investigation status, summons, arrest warrant, travel ban, Interpol risk and next steps.'
      ),
      icon: Gavel,
      keywords: [
        familyLawText('Ermittlungsverfahren Türkei Deutschland', 'Türkiye ceza soruşturması Almanya', 'Turkish criminal investigation Germany'),
        familyLawText('Haftbefehl Türkei Deutschland', 'Türkiye yakalama kararı Almanya', 'Turkish arrest warrant Germany'),
        familyLawText('Interpol Red Notice Anwalt', 'Kırmızı bülten avukat Almanya', 'Red Notice lawyer Germany'),
        familyLawText('Inhaftierung Türkei Deutschland', 'Türkiye tutuklu Almanya ceza avukatı', 'Detained in Turkey lawyer Germany')
      ]
    },
    {
      title: familyLawText('Beleidigung und Social Media', 'Hakaret ve sosyal medya suçlamaları', 'Insult and social media allegations'),
      text: familyLawText(
        'Wir prüfen WhatsApp-Nachrichten, Kommentare, Screenshots, Strafantrag, Uzlaşma-Fristen und ob eine Verteidigung aus Deutschland vorbereitet werden kann.',
        'WhatsApp mesajı, sosyal medya paylaşımı, yorum ve ekran görüntülerinde şikayet, uzlaşma süresi, delil durumu ve Almanya’dan savunma hazırlığını inceliyoruz.',
        'We review WhatsApp messages, posts, comments, screenshots, complaint deadlines, settlement options and defence preparation from Germany.'
      ),
      icon: Globe2,
      keywords: [
        familyLawText('Beleidigung Türkei Deutschland', 'Türkiye hakaret davası Almanya', 'Turkish insult case Germany'),
        familyLawText('Social Media Beleidigung Türkei', 'Sosyal medyada hakaret Türkiye avukat Almanya', 'Social-media insult Turkey lawyer Germany')
      ]
    },
    {
      title: familyLawText('Betrug, Urkunden und Vermögensdelikte', 'Dolandırıcılık, sahtecilik ve malvarlığı suçları', 'Fraud, documents and property offences'),
      text: familyLawText(
        'Bei Zahlungsstreit, Betrugsvorwurf, Unterschrift, Vollmacht, Diebstahl oder Raub prüfen wir Beweise, Aktenstand und Verteidigungsansatz.',
        'Ödeme uyuşmazlığı, dolandırıcılık iddiası, imza-belge sorunu, hırsızlık veya yağma dosyalarında delilleri, dosya aşamasını ve savunma yaklaşımını değerlendiriyoruz.',
        'For payment disputes, fraud allegations, signature or document issues, theft or robbery, we review evidence, file status and defence strategy.'
      ),
      icon: Banknote,
      keywords: [
        familyLawText('Betrugsverfahren Türkei Deutschland', 'Türkiye dolandırıcılık davası avukat Almanya', 'Fraud case Turkey lawyer Germany'),
        familyLawText('Urkundenfälschung Türkei', 'Türkiye sahtecilik suçu avukat Almanya', 'Forgery offence Turkey lawyer Germany'),
        familyLawText('Diebstahl Türkei Deutschland', 'Türkiye hırsızlık davası avukat Almanya', 'Theft case Turkey lawyer Germany'),
        familyLawText('Raub Türkei Deutschland', 'Yağma suçu Türkiye avukat Almanya', 'Robbery offence Turkey lawyer Germany')
      ]
    },
    {
      title: familyLawText('Drogen, Drohung und sensible Vorwürfe', 'Tehdit, uyuşturucu ve hassas ceza dosyaları', 'Drugs, threats and sensitive allegations'),
      text: familyLawText(
        'Bei TCK 188/191, Drohung sowie Sexualstrafvorwürfen zählen schnelle Akteneinsicht, sorgfältige Aussageplanung und ein diskreter Umgang.',
        'TCK 188/191, tehdit, cinsel taciz veya cinsel saldırı iddialarında hızlı dosya incelemesi, doğru ifade stratejisi ve gizlilik çok önemlidir.',
        'For TCK 188/191, threat and sexual-offence allegations, fast file review, careful statement planning and discretion are critical.'
      ),
      icon: Scale,
      keywords: [
        familyLawText('Drogenstrafrecht Türkei Deutschland', 'Türkiye uyuşturucu davası avukat Almanya', 'Drug case Turkey lawyer Germany'),
        familyLawText('Drohung Türkei Deutschland', 'Türkiye tehdit suçu avukat Almanya', 'Threat offence Turkey lawyer Germany'),
        familyLawText('Sexuelle Belästigung Türkei', 'Cinsel taciz davası Türkiye Almanya avukat', 'Sexual harassment Turkey lawyer Germany'),
        familyLawText('Sexualstrafrecht Türkei', 'Cinsel saldırı suçu Türkiye Almanya avukat', 'Sexual assault Turkey lawyer Germany')
      ]
    },
    {
      title: familyLawText('Vertretung aus Deutschland per Vollmacht', 'Almanya’dan vekaletname ile savunma hazırlığı', 'Representation from Germany by power of attorney'),
      text: familyLawText(
        'Wir klären Vollmacht, Akteneinsicht, UYAP-Status, Kommunikation mit Angehörigen und welche Schritte ohne Türkei-Reise vorbereitet werden können.',
        'Vekaletname, dosya incelemesi, UYAP durumu, yakınlarla iletişim ve Türkiye’ye gitmeden hazırlanabilecek adımları netleştiriyoruz.',
        'We clarify power of attorney, file access, UYAP status, family communication and which steps can be prepared without travelling to Turkey.'
      ),
      icon: UsersRound,
      keywords: [
        familyLawText('Strafverfahren Türkei ohne Reise', 'Türkiye ceza davası uzaktan temsil', 'Turkish criminal case remote representation'),
        familyLawText('Vollmacht Strafverfahren Türkei', 'Türkiye ceza davası vekalet Almanya', 'Turkish criminal case power of attorney Germany')
      ]
    }
  ];
  const strafrechtOutcomes = [
    familyLawText('Hakaret und Social Media prüfen', 'Türkiye hakaret ve sosyal medya dosyasını incelemek', 'Review insult and social-media cases'),
    familyLawText('Uyuşturucu, Betrug und schwere Vorwürfe einordnen', 'Uyuşturucu, dolandırıcılık ve ağır suçlamaları değerlendirmek', 'Assess drug, fraud and serious allegations'),
    familyLawText('Vorladung aus der Türkei prüfen', 'Türkiye’den gelen mahkeme celbini incelemek', 'Review a summons from Turkey'),
    familyLawText('Haftbefehl Türkei klären', 'Tutuklama müzekkeresi riskini netleştirmek', 'Clarify an arrest warrant in Turkey'),
    familyLawText('Interpol Red Notice prüfen lassen', 'Interpol arama bültenini kontrol ettirmek', 'Review an Interpol Red Notice'),
    familyLawText('Auslieferung Türkei Deutschland koordinieren', 'Almanya-Türkiye iade sürecini koordine etmek', 'Coordinate extradition between Turkey and Germany'),
    familyLawText('Vollmacht und Fernvertretung vorbereiten', 'Vekaletname ve uzaktan temsili hazırlamak', 'Prepare power of attorney and remote representation')
  ];
  const strafrechtProcessSteps = [
    {
      step: '01',
      title: familyLawText('Status schildern', 'Durumu anlatın', 'Describe the status'),
      text: familyLawText(
        'Sie senden uns per WhatsApp, ob es um Vorladung, Haftbefehl, Interpol, Auslieferung oder Militärdienst geht.',
        'WhatsApp üzerinden konunun mahkeme celbi, tutuklama, Interpol, iade veya askerlik olup olmadığını anlatırsınız.',
        'Send us a WhatsApp message saying whether the matter concerns a summons, arrest warrant, Interpol, extradition or military service.'
      )
    },
    {
      step: '02',
      title: familyLawText('Risiken prüfen', 'Riskleri kontrol edelim', 'Check the risks'),
      text: familyLawText(
        'Wir prüfen Aktenstand, Reise- und Festnahmerisiken und erklären, welche Schritte vor einer Türkei-Reise sinnvoll sind.',
        'Dosya durumunu, seyahat ve gözaltı risklerini inceler, Türkiye’ye gitmeden önce hangi adımların gerekli olduğunu açıklarız.',
        'We check file status, travel and detention risks and explain which steps make sense before travelling to Turkey.'
      )
    },
    {
      step: '03',
      title: familyLawText('Verteidigung starten', 'Savunmayı başlatalım', 'Start the defence'),
      text: familyLawText(
        'Wenn eine Vertretung sinnvoll ist, koordinieren wir die türkische Verteidigung mit Vollmacht, Ankara und den zuständigen Stellen.',
        'Temsil gerekiyorsa vekaletname, Ankara ofisi ve yetkili makamlarla Türk ceza savunmasını koordine ederiz.',
        'If representation is appropriate, we coordinate the Turkish defence by power of attorney, Ankara office and competent authorities.'
      )
    }
  ];
  const strafrechtProofPoints = [
    {
      label: '01',
      title: familyLawText('Türkisches Strafrecht aus der Praxis', 'Türk ceza hukuku uygulamasından bilgi', 'Turkish criminal law in practice'),
      text: familyLawText(
        'Hasan Doğru ist Ankara Barosu Mitglied und kennt türkische Strafverfahren, Behördenwege und Gerichtsabläufe aus praktischer Arbeit.',
        'Avukat Hasan Doğru Ankara Barosu üyesidir ve Türk ceza yargısını, kurum yollarını ve mahkeme süreçlerini uygulamadan bilir.',
        'Hasan Doğru is a member of the Ankara Bar and knows Turkish criminal proceedings, authority channels and court practice from real work.'
      )
    },
    {
      label: '02',
      title: familyLawText('Status prüfen, bevor Sie reisen', 'Seyahatten önce statü kontrolü', 'Check status before travel'),
      text: familyLawText(
        'Bei Vorladung, Haftbefehl oder Militärdienstfragen kann eine ungeprüfte Reise zur Festnahme am Flughafen führen.',
        'Mahkeme celbi, tutuklama müzekkeresi veya askerlik konularında kontrolsüz seyahat havalimanında gözaltı riski doğurabilir.',
        'With summonses, arrest warrants or military-service issues, travelling without a status check can lead to detention at the airport.'
      )
    },
    {
      label: '03',
      title: familyLawText('Interpol und Auslieferung im Blick', 'Interpol ve iade süreçleri', 'Interpol and extradition focus'),
      text: familyLawText(
        'Bei Red Notice, Auslieferungsersuchen oder internationaler Fahndung zählt eine koordinierte Strategie zwischen Deutschland und der Türkei.',
        'Kırmızı bülten, iade talebi veya uluslararası arama varsa Almanya ve Türkiye arasında koordine strateji gerekir.',
        'For Red Notices, extradition requests or international alerts, a coordinated Germany-Turkey strategy matters.'
      )
    },
    {
      label: '04',
      title: familyLawText('Ohne Reise vorbereiten', 'Seyahatsiz hazırlık', 'Prepare without travel'),
      text: familyLawText(
        'Viele Schritte lassen sich per WhatsApp, Telefon, Video, Vollmacht und direkter Ankara-Koordination vorbereiten.',
        'Birçok adım WhatsApp, telefon, video, vekaletname ve Ankara koordinasyonu ile hazırlanabilir.',
        'Many steps can be prepared by WhatsApp, phone, video, power of attorney and direct Ankara coordination.'
      )
    },
    {
      label: '05',
      title: familyLawText('70+ Bewertungen · 5,0 Sterne', '70+ yorum · 5,0 yıldız', '70+ reviews · 5.0 stars'),
      text: familyLawText(
        'Gerade bei Strafrecht zählt ruhige, klare Kommunikation, weil Angst, Fristen und Reiserisiken zusammenkommen.',
        'Ceza dosyalarında korku, süreler ve seyahat riskleri birleştiği için sakin ve net iletişim çok önemlidir.',
        'In criminal-law matters, calm and clear communication matters because anxiety, deadlines and travel risks come together.'
      )
    }
  ];
  const forderungsvollstreckungConversionCards = [
    {
      title: familyLawText('Titelprüfung und Tenfiz', 'Başlık incelemesi ve tenfiz', 'Title review and tenfiz'),
      text: familyLawText(
        'Wir prüfen, ob Ihr deutscher Titel in der Türkei anerkennungsfähig ist und welcher Weg wirtschaftlich sinnvoll ist.',
        'Alman kararınızın Türkiye’de tenfize elverişli olup olmadığını ve hangi yolun ekonomik olduğunu inceliyoruz.',
        'We assess whether your foreign judgment can be recognised in Turkey and which route is commercially sensible.'
      ),
      icon: FileCheck2,
      keywords: [
        familyLawText('Deutsches Urteil Türkei', 'Alman mahkeme kararı tenfiz', 'foreign judgment Turkey'),
        familyLawText('Tenfiz Geldforderung', 'alacak için tenfiz', 'tenfiz debt claim')
      ]
    },
    {
      title: familyLawText('Vermögen in der Türkei finden', 'Türkiye’de mal varlığı araştırması', 'Trace assets in Turkey'),
      text: familyLawText(
        'Vor teuren Schritten klären wir Immobilien, Gesellschaftsbeteiligungen, Fahrzeuge und mögliche Kontenpfändung.',
        'Masraf oluşmadan önce tapu, şirket ortaklığı, araç ve banka haczi ihtimallerini netleştiriyoruz.',
        'Before costly steps, we clarify property, shareholdings, vehicles and possible bank attachment.'
      ),
      icon: Banknote,
      keywords: [
        familyLawText('Tapu Recherche', 'tapu araştırması', 'land registry search'),
        familyLawText('Vermögensermittlung Türkei', 'mal varlığı araştırması', 'asset tracing Turkey')
      ]
    },
    {
      title: familyLawText('İhtiyati Haciz sichern', 'İhtiyati haciz ile güvence', 'Secure preliminary attachment'),
      text: familyLawText(
        'Wenn Vermögensverschiebung droht, prüfen wir eine vorläufige Pfändung und Grundbuchsperre in der Türkei.',
        'Mal kaçırma riski varsa ihtiyati haciz ve tapu şerhi imkanlarını değerlendiriyoruz.',
        'If asset dissipation is likely, we assess preliminary attachment and land-registry restrictions.'
      ),
      icon: Scale,
      keywords: [
        familyLawText('Vorläufige Pfändung Türkei', 'ihtiyati haciz', 'preliminary attachment Turkey'),
        familyLawText('Grundbuchsperre Tapu', 'tapu şerhi', 'land-registry restriction')
      ]
    },
    {
      title: familyLawText('Vollstreckungsbescheid richtig einordnen', 'Alman ödeme emrini doğru değerlendirme', 'Handle default payment orders'),
      text: familyLawText(
        'Ein deutscher Vollstreckungsbescheid ist meist nicht tenfizfähig. Wir prüfen ilamsız icra takibi oder Klage in der Türkei.',
        'Alman ödeme emri çoğu zaman tenfiz edilemez. İlamsız icra takibi veya Türkiye’de dava yolunu inceliyoruz.',
        'A default payment order is usually not recognisable. We assess enforcement without title or litigation in Turkey.'
      ),
      icon: Gavel,
      keywords: [
        familyLawText('Vollstreckungsbescheid Türkei', 'Alman ödeme emri Türkiye', 'default payment order Turkey'),
        familyLawText('İlamsız icra takibi', 'ilamsız icra takibi', 'enforcement without title')
      ]
    },
    {
      title: familyLawText('Institutionelle Gläubiger betreuen', 'Kurumsal alacaklı takibi', 'Support institutional creditors'),
      text: familyLawText(
        'Für Insolvenzverwalter, Inkassounternehmen, Unterhaltsvorschusskassen und öffentliche Stellen bereiten wir den Ablauf aktenfähig vor.',
        'İflas idareleri, tahsilat şirketleri ve kamu kurumları için dosyaya uygun, raporlanabilir süreç yürütüyoruz.',
        'For insolvency administrators, agencies and public bodies, we run a file-ready, reportable process.'
      ),
      icon: UsersRound,
      keywords: [
        familyLawText('Inkasso Türkei Anwalt', 'kurumsal alacak tahsili', 'collection Turkey lawyer'),
        familyLawText('Unterhaltstitel Türkei', 'nafaka ilamı tenfiz', 'maintenance orders Turkey')
      ]
    },
    {
      title: familyLawText('Ohne Korrespondenzkanzlei', 'Muhabir avukatsız doğrudan takip', 'No correspondent-lawyer layer'),
      text: familyLawText(
        'Als Ankara Barosu Mitglied führen wir türkische Gerichts- und Vollstreckungsschritte direkt, mit deutscher Kommunikation.',
        'Ankara Barosu üyeliğiyle Türk mahkemeleri ve icra dairelerinde süreci doğrudan takip ediyoruz.',
        'As Ankara Bar members, we handle Turkish court and enforcement steps directly with German-language coordination.'
      ),
      icon: Globe2,
      keywords: [
        familyLawText('Mannheim und Ankara', 'Mannheim ve Ankara', 'Mannheim and Ankara'),
        familyLawText('UYAP Zugriff', 'UYAP takibi', 'UYAP access')
      ]
    }
  ];
  const forderungsvollstreckungOutcomes = [
    familyLawText('Deutsches Urteil in der Türkei vollstrecken', 'Alman kararını Türkiye’de icra etmek', 'Enforce a foreign judgment in Turkey'),
    familyLawText('Vollstreckungsbescheid Türkei prüfen', 'Alman ödeme emrini değerlendirmek', 'Assess a default payment order'),
    familyLawText('Vermögensermittlung vor Klage', 'Dava öncesi mal varlığı araştırması', 'Trace assets before litigation'),
    familyLawText('İhtiyati Haciz gegen Vermögensverschiebung', 'Mal kaçırmaya karşı ihtiyati haciz', 'Preliminary attachment against asset transfers')
  ];
  const forderungsvollstreckungProcessSteps = [
    {
      step: '01',
      title: familyLawText('Titel und Forderung senden', 'Başlık ve alacağı gönderin', 'Send the title and claim'),
      text: familyLawText(
        'Sie senden Urteil, Vollstreckungsbescheid, Kostenbeschluss oder Unterlagen mit kurzer Sachverhaltsdarstellung.',
        'Karar, ödeme emri, masraf kararı veya alacak belgelerinizi kısa olay özetiyle gönderirsiniz.',
        'Send the judgment, order, cost decision or claim documents with a short fact summary.'
      )
    },
    {
      step: '02',
      title: familyLawText('Tenfizfähigkeit und Vermögen prüfen', 'Tenfiz ve mal varlığını kontrol edelim', 'Check tenfiz and assets'),
      text: familyLawText(
        'Wir prüfen Rechtskraft, Apostille, Übersetzung, Zustellung, Vermögensspuren und Sicherungsmöglichkeiten.',
        'Kesinleşme, apostil, tercüme, tebligat, mal varlığı izleri ve güvence imkanlarını inceleriz.',
        'We review finality, apostille, translation, service, asset leads and protection options.'
      )
    },
    {
      step: '03',
      title: familyLawText('Sicherung und Vollstreckung starten', 'Güvence ve icrayı başlatalım', 'Start security and enforcement'),
      text: familyLawText(
        'Nach Beauftragung koordinieren wir Vollmacht, İhtiyati Haciz, Tenfiz oder den passenden Vollstreckungsweg in der Türkei.',
        'Vekalet sonrası ihtiyati haciz, tenfiz veya uygun icra yolunu Türkiye’de koordine ederiz.',
        'After instruction, we coordinate power of attorney, preliminary attachment, tenfiz or the right enforcement route.'
      )
    }
  ];
  const forderungsvollstreckungProofPoints = [
    {
      label: '01',
      title: familyLawText('Vollstreckungsbescheid ist die Falle', 'Alman ödeme emri en pahalı hata olabilir', 'Default payment orders are the trap'),
      text: familyLawText(
        'Viele Inkassotitel aus Deutschland sind in der Türkei nicht direkt anerkennungsfähig. Diese Vorprüfung spart Monate und Kosten.',
        'Almanya’daki birçok tahsilat başlığı Türkiye’de doğrudan tenfiz edilemez. İlk inceleme aylar ve masraf kazandırır.',
        'Many collection titles from abroad are not directly recognisable in Turkey. Early review saves months and cost.'
      )
    },
    {
      label: '02',
      title: familyLawText('Erst Vermögen, dann Verfahren', 'Önce mal varlığı, sonra dava', 'Assets first, procedure second'),
      text: familyLawText(
        'Eine Vollstreckung lohnt sich nur, wenn Vermögen auffindbar ist. Tapu, Register und Bankzugriff werden strategisch geplant.',
        'Tahsil ancak mal varlığı bulunursa anlamlıdır. Tapu, sicil ve banka haczi stratejik olarak planlanır.',
        'Enforcement only makes sense where assets can be found. Property, registry and bank steps are planned strategically.'
      )
    },
    {
      label: '03',
      title: familyLawText('Sicherung vor Zustellung', 'Tebligattan önce güvence', 'Security before service'),
      text: familyLawText(
        'Bei Vermögensverschiebungsrisiko kann İhtiyati Haciz entscheidend sein, bevor der Schuldner reagieren kann.',
        'Mal kaçırma riski varsa borçlu tepki vermeden önce ihtiyati haciz belirleyici olabilir.',
        'Where assets may be transferred, preliminary attachment can be decisive before the debtor reacts.'
      )
    },
    {
      label: '04',
      title: familyLawText('Direkt in türkischen Verfahren', 'Türk icra sürecinde doğrudan takip', 'Direct Turkish procedure handling'),
      text: familyLawText(
        'Ankara Barosu, §207 BRAO und UYAP-Zugang ermöglichen direkte Prozessführung mit Berichtswesen aus Deutschland.',
        'Ankara Barosu, §207 BRAO ve UYAP takibi Almanya’dan raporlanabilir doğrudan süreç sağlar.',
        'Ankara Bar membership, §207 BRAO and UYAP access allow direct handling with clear reporting from Germany.'
      )
    },
    {
      label: '05',
      title: familyLawText('Für Gläubiger und öffentliche Stellen', 'Alacaklılar ve kamu kurumları için', 'For creditors and public bodies'),
      text: familyLawText(
        'Die Seite ist auf Forderungen, Titel, Rückgriff und Aktenführung ausgerichtet, nicht auf allgemeine Privatberatung.',
        'Bu hizmet alacak, ilam, rücu ve dosya takibi için yapılandırılmıştır; genel danışmanlık sayfası değildir.',
        'This service is designed for claims, judgments, recourse and file management, not generic private advice.'
      )
    }
  ];
  const visaEntryConversionCards = [
    {
      title: familyLawText('Visumantrag richtig vorbereiten','Vize başvurusunu doğru hazırlama','Prepare the visa application properly'),
      text: familyLawText(
        'Wir stellen die Unterlagen für das türkische Konsulat zusammen und prüfen sie gegen die Ablehnungsgründe des Art. 15 YUKK, bevor der Antrag gestellt wird.',
        'Konsolosluk başvurusu için belgeleri hazırlıyor ve başvurudan önce YUKK m. 15’teki ret sebepleri yönünden kontrol ediyoruz.',
        'We assemble the documents for the Turkish consulate and check them against the refusal grounds in Art. 15 of Law No. 6458 before filing.'
      ),
      icon: FileCheck2,
      keywords: [
        familyLawText('Türkei Visum beantragen','Türkiye vizesi başvurusu','Turkey visa application'),
        familyLawText('Art. 11 YUKK','YUKK m. 11','Law No. 6458 Art. 11')
      ]
    },
    {
      title: familyLawText('Visumablehnung angreifen','Vize reddine karşı yol','Challenge a visa refusal'),
      text: familyLawText(
        'Wir prüfen den Ablehnungs- oder Annullierungsbescheid (Art. 15–17 YUKK) und entscheiden mit Ihnen: neuer Antrag oder Anfechtungsklage.',
        'Ret veya iptal işlemini (YUKK m. 15–17) inceliyor, yeniden başvuru mu iptal davası mı uygun birlikte belirliyoruz.',
        'We review the refusal or cancellation decision (Arts. 15–17) and decide with you between a fresh application and an annulment action.'
      ),
      icon: Scale,
      keywords: [
        familyLawText('Türkei Visum abgelehnt','Türkiye vizesi reddedildi','Turkish visa refused'),
        familyLawText('Visum annulliert','vize iptali','visa cancelled')
      ]
    },
    {
      title: familyLawText('Einreiseverbot aufheben lassen','Giriş yasağının kaldırılması','Have an entry ban lifted'),
      text: familyLawText(
        'Wir klären Grund, Dauer und Sperrvermerk und beantragen die Aufhebung oder eine befristete Einreiseerlaubnis nach Art. 9 Abs. 6 YUKK.',
        'Yasağın sebebini, süresini ve tahdit kodunu tespit ediyor; YUKK m. 9/6 uyarınca kaldırma veya süreli giriş izni başvurusu yapıyoruz.',
        'We establish the reason, duration and restriction code, and apply for the ban to be lifted or for time-limited entry under Art. 9(6).'
      ),
      icon: Gavel,
      keywords: [
        familyLawText('Einreiseverbot Türkei aufheben','Türkiye giriş yasağı kaldırma','lift Turkey entry ban'),
        familyLawText('Tahdit Kodu','tahdit kodu kaldırma','tahdit code')
      ]
    },
    {
      title: familyLawText('Klage vor dem Verwaltungsgericht','İdare mahkemesinde iptal davası','Action before the administrative court'),
      text: familyLawText(
        'Anfechtungsklage innerhalb von 60 Tagen ab Zustellung, verbunden mit dem Antrag auf Aussetzung der Vollziehung (Art. 7, 27 İYUK).',
        'Tebliğden itibaren 60 gün içinde iptal davası ve yürütmenin durdurulması talebi (İYUK m. 7, 27).',
        'Annulment action within 60 days of notification, combined with a request to suspend enforcement (Arts. 7, 27 of Law No. 2577).'
      ),
      icon: Scale,
      keywords: [
        familyLawText('Anfechtungsklage Türkei','iptal davası','annulment action Turkey'),
        familyLawText('Aussetzung der Vollziehung','yürütmenin durdurulması','suspension of enforcement')
      ]
    },
    {
      title: familyLawText('Zurückweisung und Abschiebung','Geri çevirme ve sınır dışı','Refusal of entry and deportation'),
      text: familyLawText(
        'Bei Zurückweisung an der Grenze (Art. 7 YUKK) oder einer Abschiebungsentscheidung zählt jeder Tag: Die Klagefrist beträgt hier nur 7 Tage (Art. 53 Abs. 3).',
        'Sınırda geri çevrilme (YUKK m. 7) veya sınır dışı kararında her gün önemlidir: dava süresi yalnızca 7 gündür (m. 53/3).',
        'After refusal of entry at the border (Art. 7) or a deportation decision, every day counts: the time limit is only 7 days (Art. 53(3)).'
      ),
      icon: Globe2,
      keywords: [
        familyLawText('an der Grenze zurückgewiesen','sınırdan geri çevrilme','refused entry Turkey'),
        familyLawText('Abschiebung Türkei Klage','deport kararına itiraz','deportation appeal Turkey')
      ]
    },
    {
      title: familyLawText('Aufenthalts- und Arbeitserlaubnis','İkamet ve çalışma izni','Residence and work permits'),
      text: familyLawText(
        'Bei Ablehnung oder Widerruf einer türkischen Aufenthalts- oder Arbeitserlaubnis führen wir das Verwaltungs- und Gerichtsverfahren.',
        'İkamet veya çalışma izninin reddi ya da iptalinde idari başvuru ve yargı sürecini yürütüyoruz.',
        'Where a Turkish residence or work permit is refused or cancelled, we conduct the administrative and court proceedings.'
      ),
      icon: UsersRound,
      keywords: [
        familyLawText('İkamet İzni abgelehnt','ikamet izni reddi','residence permit refused Turkey'),
        familyLawText('Arbeitserlaubnis Türkei','çalışma izni','work permit Turkey')
      ]
    }
  ];
  const visaEntryOutcomes = [
    familyLawText('Einreiseverbot Türkei aufheben lassen','Giriş yasağını kaldırmak','Lift a Turkish entry ban'),
    familyLawText('Visumablehnung prüfen und anfechten','Vize reddini incelemek ve dava etmek','Review and challenge a visa refusal'),
    familyLawText('Tahdit Kodu klären, bevor Sie reisen','Seyahatten önce tahdit kodunu öğrenmek','Check the restriction code before you travel'),
    familyLawText('Fristen von 7 und 60 Tagen einhalten','7 ve 60 günlük süreleri kaçırmamak','Meet the 7-day and 60-day deadlines')
  ];
  const visaEntryProcessSteps = [
    {
      step: '01',
      title: familyLawText('Bescheid oder Vorfall schildern','İşlemi veya olayı anlatın','Tell us what happened'),
      text: familyLawText(
        'Sie senden uns den Bescheid, die Mitteilung von der Grenze oder eine kurze Schilderung – mit Datum der Zustellung.',
        'Ret yazısını, sınırdaki tebliği veya kısa bir olay özetini tebliğ tarihiyle birlikte gönderirsiniz.',
        'Send us the decision, the notice from the border or a short account — with the date of notification.'
      )
    },
    {
      step: '02',
      title: familyLawText('Grund, Sperrvermerk und Frist klären','Sebep, tahdit kodu ve süreyi tespit','Establish reason, code and deadline'),
      text: familyLawText(
        'Wir klären über die türkischen Behörden, welche Maßnahme vorliegt, worauf sie gestützt ist und welche Frist läuft.',
        'Türk makamları nezdinde hangi işlemin bulunduğunu, dayanağını ve işleyen süreyi tespit ederiz.',
        'We establish through the Turkish authorities which measure exists, what it is based on and which deadline is running.'
      )
    },
    {
      step: '03',
      title: familyLawText('Antrag stellen oder Klage erheben','Başvuru veya dava','File the application or the action'),
      text: familyLawText(
        'Nach Vollmachtserteilung beantragen wir die Aufhebung oder erheben Anfechtungsklage vor dem zuständigen Verwaltungsgericht.',
        'Vekâletname sonrası kaldırma başvurusunu yapar veya yetkili idare mahkemesinde iptal davasını açarız.',
        'Once the power of attorney is in place, we apply for the measure to be lifted or bring an annulment action before the competent administrative court.'
      )
    }
  ];
  const visaEntryProofPoints = [
    {
      label: '01',
      title: familyLawText('Visumfrei heißt nicht einreiseberechtigt','Vize muafiyeti giriş hakkı demek değildir','Visa-free does not mean entitled to enter'),
      text: familyLawText(
        'Auch visumfreie Reisende können nach Art. 7 YUKK zurückgewiesen werden. Ein Visum gibt nach Art. 11 Abs. 3 keinen unbedingten Anspruch auf Einreise.',
        'Vizeden muaf yolcular da YUKK m. 7 uyarınca geri çevrilebilir. Vize, m. 11/3 uyarınca girişe mutlak hak sağlamaz.',
        'Visa-exempt travellers can also be turned back under Art. 7. Under Art. 11(3) a visa confers no absolute right of entry.'
      )
    },
    {
      label: '02',
      title: familyLawText('Die Fristen sind kurz','Süreler kısadır','The deadlines are short'),
      text: familyLawText(
        '60 Tage für die Anfechtungsklage, nur 7 Tage gegen eine Abschiebungsentscheidung. Wer wartet, verliert in der Regel den Rechtsweg.',
        'İptal davası için 60 gün, sınır dışı kararına karşı yalnızca 7 gün. Bekleyen, kural olarak dava hakkını kaybeder.',
        '60 days for an annulment action, only 7 days against a deportation decision. Waiting generally means losing the remedy.'
      )
    },
    {
      label: '03',
      title: familyLawText('Der Sperrvermerk entscheidet den Weg','Yolu tahdit kodu belirler','The restriction code determines the route'),
      text: familyLawText(
        'Ein Vermerk wegen Überziehung wird anders behandelt als einer wegen öffentlicher Sicherheit. Deshalb steht die Klärung des Grundes am Anfang.',
        'Süre ihlalinden kaynaklanan kayıt ile kamu güvenliği gerekçeli kayıt farklı ele alınır. Bu nedenle ilk adım sebebin tespitidir.',
        'A record for an overstay is handled differently from one based on public security. That is why establishing the reason comes first.'
      )
    },
    {
      label: '04',
      title: familyLawText('Zwei Wege: Antrag und Klage','İki yol: başvuru ve dava','Two routes: application and court action'),
      text: familyLawText(
        'Art. 9 Abs. 6 YUKK erlaubt die Aufhebung oder eine befristete Einreise durch die Behörde. Parallel bleibt die Klagefrist im Blick.',
        'YUKK m. 9/6 idareye yasağı kaldırma veya süreli giriş izni verme imkânı tanır. Bu sırada dava süresi gözetilir.',
        'Art. 9(6) allows the authority to lift the ban or permit time-limited entry. The court deadline is kept in view in parallel.'
      )
    },
    {
      label: '05',
      title: familyLawText('Unmittelbar vor türkischen Gerichten','Türk mahkemelerinde doğrudan temsil','Directly before Turkish courts'),
      text: familyLawText(
        'Zulassung bei der Ankara Barosu, Registrierung nach § 207 BRAO und UYAP-Zugang: Verfahrensführung in der Türkei, Kommunikation in Deutschland.',
        'Ankara Barosu kaydı, § 207 BRAO kaydı ve UYAP erişimi: süreç Türkiye’de yürür, iletişim Almanya’dan sağlanır.',
        'Admission to the Ankara Bar, registration under § 207 BRAO and UYAP access: proceedings in Turkey, communication from Germany.'
      )
    }
  ];
  const landingConversionCards = isVisaEntryLandingPage
    ? visaEntryConversionCards
    : isForderungsvollstreckungLandingPage ? forderungsvollstreckungConversionCards : isStrafrechtLandingPage ? strafrechtConversionCards : isErbrechtLandingPage ? erbrechtConversionCards : isVollmachtLandingPage ? vollmachtConversionCards : isTanimaLandingPage ? tanimaConversionCards : familyLawConversionCards;
  const landingOutcomes = isVisaEntryLandingPage
    ? visaEntryOutcomes
    : isForderungsvollstreckungLandingPage ? forderungsvollstreckungOutcomes : isStrafrechtLandingPage ? strafrechtOutcomes : isErbrechtLandingPage ? erbrechtOutcomes : isVollmachtLandingPage ? vollmachtOutcomes : isTanimaLandingPage ? tanimaOutcomes : familyLawOutcomes;
  const landingProcessSteps = isVisaEntryLandingPage
    ? visaEntryProcessSteps
    : isForderungsvollstreckungLandingPage ? forderungsvollstreckungProcessSteps : isStrafrechtLandingPage ? strafrechtProcessSteps : isErbrechtLandingPage ? erbrechtProcessSteps : isVollmachtLandingPage ? vollmachtProcessSteps : isTanimaLandingPage ? tanimaProcessSteps : familyLawProcessSteps;
  const landingProofPoints = isVisaEntryLandingPage
    ? visaEntryProofPoints
    : isForderungsvollstreckungLandingPage ? forderungsvollstreckungProofPoints : isStrafrechtLandingPage ? strafrechtProofPoints : isErbrechtLandingPage ? erbrechtProofPoints : isVollmachtLandingPage ? vollmachtProofPoints : isTanimaLandingPage ? tanimaProofPoints : familyLawProofPoints;
  const landingTestimonials = familyLawTestimonials;
  const landingServicesHeading = isVisaEntryLandingPage
    ? familyLawText('Visum und Einreiseverbot Türkei: Was wir übernehmen','Türkiye vizesi ve giriş yasağında neler yapıyoruz?','Turkish visa and entry ban: what we handle')
    : isTanimaLandingPage
    ? familyLawText('Was wir im Tanıma-Verfahren übernehmen', 'Tanıma ve Tenfiz sürecinde neler yapıyoruz', 'What we handle in the Tanıma process')
    : isStrafrechtLandingPage
      ? familyLawText('Strafrecht Türkei ohne Reise: Was wir prüfen', 'Türkiye’deki ceza dosyalarında nasıl yardımcı oluyoruz?', 'Turkish criminal law without travel: what we check')
    : isErbrechtLandingPage
      ? familyLawText('Türkisches Erbrecht von Deutschland aus regeln', 'Türkiye miras işlemlerini Almanya’dan yürütüyoruz', 'Turkish inheritance matters handled from Germany')
    : isVollmachtLandingPage
      ? familyLawText('Vollmacht auf Türkisch: Wir klären den richtigen Weg', 'Vekaletname Almanya: sizin için hangi yolu seçiyoruz?', 'Power of attorney, apostille and certification for Turkey')
    : isForderungsvollstreckungLandingPage
      ? familyLawText('Forderungsvollstreckung Türkei: Titel, Vermögen und Sicherung', 'Türkiye’de alacak tahsili: başlık, mal varlığı ve güvence', 'Debt enforcement in Turkey: title, assets and security')
      : familyLawText('Was wir für Sie tun', 'Sizin için neler yapıyoruz', 'What we handle for you');
  const landingInlineLabel = isVisaEntryLandingPage
    ? familyLawText('Vor der Reise prüfen','Seyahatten önce kontrol','Check before you travel')
    : isTanimaLandingPage
    ? familyLawText('Wichtig zu wissen', 'Bilmeniz gereken', 'Important to know')
    : isStrafrechtLandingPage
      ? familyLawText('Vor Reise prüfen', 'Seyahatten önce kontrol', 'Check before travel')
    : isErbrechtLandingPage
      ? familyLawText('Dringende Frist', 'Acil süre', 'Urgent deadline')
    : isVollmachtLandingPage
      ? familyLawText('Wichtiger Unterschied', 'Kritik ayrım', 'Important distinction')
    : isForderungsvollstreckungLandingPage
      ? familyLawText('Erster Prüfpunkt', 'İlk kontrol noktası', 'First checkpoint')
      : 'Tanıma & Tenfiz';
  const landingInlineTitle = isVisaEntryLandingPage
    ? familyLawText('Ein Einreiseverbot erfahren viele erst am Flughafen.','Giriş yasağı çoğu zaman havalimanında öğrenilir.','Many people learn of an entry ban only at the airport.')
    : isTanimaLandingPage
    ? familyLawText('Ohne Tanıma gelten Sie in der Türkei weiter als verheiratet.', 'Tanıma yapılmadan Türkiye’de hâlâ evli görünebilirsiniz.', 'Without Tanıma, Turkey may still treat you as married.')
    : isStrafrechtLandingPage
      ? familyLawText('Reisen Sie nicht in die Türkei, bevor Haftbefehl oder Reiseverbot geprüft sind.', 'Tutuklama müzekkeresi veya seyahat yasağı kontrol edilmeden Türkiye’ye gitmeyin.', 'Do not travel to Turkey before arrest warrant or travel-ban risks are checked.')
    : isErbrechtLandingPage
      ? familyLawText('Die Frist zur Erbausschlagung in der Türkei beträgt 3 Monate.', 'Türkiye’de reddi miras süresi 3 aydır.', 'The deadline to reject an inheritance in Turkey is 3 months.')
    : isVollmachtLandingPage
      ? familyLawText('Konsularvollmacht und deutsche notarielle Vollmacht sind nicht derselbe Weg.', 'Konsolosluk vekaletnamesi ile Alman noter vekaletnamesi aynı süreç değildir.', 'Consular and German notarial powers of attorney are not the same route.')
    : isForderungsvollstreckungLandingPage
      ? familyLawText('Nicht jeder deutsche Titel kann in der Türkei per Tenfiz vollstreckt werden.', 'Her Alman başlığı Türkiye’de tenfiz yoluyla icra edilemez.', 'Not every foreign title can be enforced in Turkey through tenfiz.')
    : familyLawText('Scheidung Türkei anerkennen lassen?', 'Almanya’daki boşanma kararınız Türkiye’de geçerli mi?', 'Need your German divorce recognised in Turkey?');
  const landingInlineText = isVisaEntryLandingPage
    ? familyLawText(
        'Die Maßnahme wird nach Art. 10 YUKK in der Regel erst an der Grenze bekannt gegeben. Wer einen Hinweis auf ein Verbot oder eine frühere Überziehung hat, sollte den Status klären lassen, bevor er ein Ticket bucht – ab Bekanntgabe läuft die Klagefrist.',
        'İşlem, YUKK m. 10 uyarınca kural olarak sınır kapısında tebliğ edilir. Yasak veya önceki bir süre ihlali ihtimali varsa, bilet almadan önce durumunuzu tespit ettirin — tebliğle birlikte dava süresi işlemeye başlar.',
        'Under Art. 10 the measure is generally notified only at the border. If you have any indication of a ban or a past overstay, have your status clarified before booking a ticket — the court deadline starts running on notification.'
      )
    : isTanimaLandingPage
    ? familyLawText(
      'Das kann bei Wiederheirat, Erbschaft, Immobilien, Bankgeschäften oder Unterhalt zu echten Folgeproblemen führen. Genau deshalb ist die Anerkennung nicht nur Formalität, sondern oft der nächste notwendige Schritt nach der Scheidung in Deutschland.',
      'Bu durum yeniden evlenme, miras, taşınmaz devri, banka işlemleri veya nafaka konularında ciddi sorunlara yol açabilir. Bu nedenle Tanıma sadece formalite değil, Almanya’daki boşanmadan sonra çoğu zaman zorunlu adımdır.',
      'This can create real problems with remarriage, inheritance, property transfers, banking or maintenance. Recognition is therefore not just paperwork, but often the necessary next step after a German divorce.'
    )
    : isStrafrechtLandingPage
      ? familyLawText(
        'Ein türkisches Strafverfahren ist kein deutsches Strafrechtsproblem. Bei Vorladung, Haftbefehl Türkei, Interpol Red Notice oder Auslieferung Türkei Deutschland zählt zuerst eine saubere Statusprüfung.',
        'Türkiye’deki ceza dosyası Alman ceza hukuku meselesi değildir. Mahkeme celbi, tutuklama müzekkeresi, Interpol arama bülteni veya iade talebinde ilk adım doğru statü kontrolüdür.',
        'A Turkish criminal case is not a German criminal-law matter. With a summons, Turkish arrest warrant, Interpol Red Notice or extradition request, the first step is a clean status check.'
      )
    : isErbrechtLandingPage
      ? familyLawText(
        'Wer die Frist verpasst, kann nach türkischem Recht als Erbe gelten und im schlimmsten Fall für Schulden des Erblassers haften. Wenn unklar ist, ob der Nachlass überschuldet ist, sollten die Unterlagen sofort geprüft werden.',
        'Süre kaçırılırsa kişi Türk hukukuna göre mirasçı sayılabilir ve bazı durumlarda miras bırakanın borçlarından sorumlu olabilir. Mirasın borçlu olup olmadığı belirsizse belgeler hemen incelenmelidir.',
        'If the deadline is missed, Turkish law may treat you as heir and, in the worst case, liable for debts of the deceased. If the estate may be indebted, the documents should be checked immediately.'
      )
    : isVollmachtLandingPage
      ? familyLawText(
        'Beim Konsulat entsteht eine türkische Vollmacht. Beim deutschen Notar folgen je nach Dokument Apostille und Übersetzung. Entscheidend ist, welcher Weg für Tapu, Erbschaft, Bank oder Gericht in der Türkei akzeptiert wird.',
        'Konsoloslukta Türkçe vekaletname düzenlenir. Alman noterinde ise çoğu dosyada apostil ve tercüme adımları gerekir. Önemli olan, tapu, miras, banka veya mahkeme işleminiz için Türkiye’de hangi yolun kabul edileceğidir.',
        'At the consulate, a Turkish power of attorney is issued. With a German notary, apostille and translation often follow. The key is which route Turkey will accept for property, inheritance, banking or court.'
      )
    : isForderungsvollstreckungLandingPage
      ? familyLawText(
        'Rechtskräftige Urteile, Kostenfestsetzungsbeschlüsse und bestimmte Unterhaltstitel können anders zu behandeln sein als Vollstreckungsbescheide aus dem Mahnverfahren. Deshalb beginnt die Durchsetzung in der Türkei mit einer Titelprüfung und Vermögensermittlung.',
        'Kesinleşmiş mahkeme kararları, masraf kararları ve bazı nafaka ilamları; Alman ödeme emrinden farklı değerlendirilir. Bu yüzden Türkiye’de tahsil süreci başlık incelemesi ve mal varlığı araştırmasıyla başlamalıdır.',
        'Final judgments, cost orders and some maintenance orders may be treated differently from default payment orders. That is why enforcement in Turkey starts with title review and asset tracing.'
      )
    : familyLawText(
      'Wenn Sie in Deutschland geschieden sind, gilt diese Scheidung in der Türkei nicht automatisch. Wir prüfen, ob Tanıma, Tenfiz oder ein kombiniertes Verfahren nötig ist.',
      'Almanya’da boşandıysanız, bu karar Türkiye’de kendiliğinden geçerli olmaz. Nüfus kaydınızın güncellenmesi veya nafaka ve mal paylaşımı hükümlerinin uygulanması için Tanıma, Tenfiz ya da birleşik bir süreç gerekebilir.',
      'If you were divorced in Germany, the decision is not automatically valid in Turkey. We check whether Tanıma, Tenfiz or a combined procedure is required.'
    );
  const landingWhyTitle = isVisaEntryLandingPage
    ? familyLawText('Warum Mandanten uns bei Einreiseproblemen beauftragen','Müvekkiller giriş sorunlarında neden bizi tercih ediyor?','Why clients instruct us for entry problems')
    : isTanimaLandingPage
    ? familyLawText('Warum Mandanten uns mit Tanıma & Tenfiz beauftragen', 'Müvekkiller Tanıma & Tenfiz için neden bizi tercih ediyor?', 'Why clients instruct us for Tanıma & Tenfiz')
    : isStrafrechtLandingPage
      ? familyLawText('Warum Mandanten uns bei türkischem Strafrecht beauftragen', 'Müvekkiller Türk ceza dosyalarında neden bizi tercih ediyor?', 'Why clients instruct us for Turkish criminal law')
    : isErbrechtLandingPage
      ? familyLawText('Warum Mandanten uns im türkischen Erbrecht beauftragen', 'Müvekkiller Türk miras hukuku için neden bizi tercih ediyor?', 'Why clients instruct us for Turkish inheritance law')
    : isVollmachtLandingPage
      ? familyLawText('Warum Mandanten ihre Türkei-Vollmacht mit uns vorbereiten', 'Neden vekaletname sürecini Hasan Doğru ile başlatıyorlar?', 'Why clients prepare Turkey powers of attorney with us')
    : isForderungsvollstreckungLandingPage
      ? familyLawText('Warum Gläubiger uns mit Türkei-Vollstreckung beauftragen', 'Alacaklılar Türkiye tahsilinde neden bizi tercih ediyor?', 'Why creditors instruct us for enforcement in Turkey')
    : familyLawText('Warum Mandanten aus ganz Deutschland uns beauftragen', 'Almanya genelindeki müvekkiller neden bizi tercih ediyor?', 'Why clients across Germany instruct us');
  const landingWhyText = isVisaEntryLandingPage
    ? familyLawText(
        'Bei Visum und Einreiseverbot entscheidet die Reihenfolge: erst Grund und Frist klären, dann den richtigen Weg wählen. Ein neuer Antrag ohne Kenntnis des Ablehnungsgrundes wiederholt meist nur das Ergebnis.',
        'Vize ve giriş yasağında sıra belirleyicidir: önce sebep ve süre tespit edilir, sonra doğru yol seçilir. Ret gerekçesi bilinmeden yapılan yeni başvuru çoğu zaman aynı sonucu tekrarlar.',
        'With visas and entry bans, sequence is decisive: establish the reason and the deadline first, then choose the right route. A fresh application made without knowing the ground of refusal usually just repeats the result.'
      )
    : isTanimaLandingPage
    ? familyLawText(
      'Bei der Anerkennung deutscher Scheidungen in der Türkei entscheidet saubere Dokumentenvorbereitung. Ein fehlender Nachweis oder eine falsche Übersetzung kann das Verfahren unnötig verzögern.',
      'Alman boşanma kararlarının Türkiye’de tanınmasında en kritik nokta belgelerin doğru hazırlanmasıdır. Eksik bir belge veya hatalı tercüme süreci gereksiz yere uzatabilir.',
      'For recognition of German divorce decisions in Turkey, clean document preparation is decisive. A missing proof or incorrect translation can delay the process unnecessarily.'
    )
    : isStrafrechtLandingPage
      ? familyLawText(
        'Bei türkischen Strafverfahren entscheiden Tempo, Statusprüfung und praktische Kenntnis des türkischen Justizsystems. Gerade bei Vorladung, Haftbefehl, Interpol oder Militärdienstfragen brauchen Sie klare Schritte, bevor Sie reisen oder reagieren.',
        'Türk ceza dosyalarında hız, statü kontrolü ve Türk yargı sistemini uygulamada bilmek belirleyicidir. Mahkeme celbi, tutuklama, Interpol veya askerlik konularında seyahat etmeden ya da cevap vermeden önce net adımlar gerekir.',
        'In Turkish criminal proceedings, speed, status checks and practical knowledge of the Turkish justice system are decisive. With summonses, arrest warrants, Interpol or military-service issues, you need clear steps before travelling or responding.'
      )
    : isErbrechtLandingPage
      ? familyLawText(
        'Bei Erbschaften in der Türkei treffen Familienkonflikte, Fristen, Immobilien, Banken und Steuerfragen schnell aufeinander. Entscheidend ist ein Anwalt, der türkisches Erbrecht nicht nur übersetzt, sondern praktisch durchsetzen kann.',
        'Türkiye’de miras dosyalarında aile anlaşmazlıkları, süreler, tapu, banka ve vergi konuları hızla birleşir. Önemli olan Türk miras hukukunu sadece çevirmek değil, uygulamada yürütebilen bir avukattır.',
        'In Turkish inheritance matters, family conflict, deadlines, property, banks and tax questions quickly meet. The key is a lawyer who can apply Turkish inheritance law in practice.'
      )
    : isVollmachtLandingPage
      ? familyLawText(
        'Bei Vollmachten für die Türkei entscheidet nicht nur der Notarstempel. Entscheidend ist, ob Wortlaut, Apostille, Übersetzung und Zweck von türkischen Behörden akzeptiert werden.',
        'Türkiye için vekaletnamede sadece noter onayı yetmez. Metin, apostil, tercüme, işlem amacı, fotoğraf ve özel yetkiler Türk makamlarınca kabul edilecek şekilde hazırlanmalıdır.',
        'For powers of attorney for Turkey, the notarial stamp alone is not enough. Wording, apostille, translation and purpose must be accepted by Turkish authorities.'
      )
    : isForderungsvollstreckungLandingPage
      ? familyLawText(
        'Bei Forderungen mit Türkei-Bezug entscheidet die Reihenfolge: erst Titel und Vermögen prüfen, dann sichern, dann vollstrecken. Wer mit dem falschen Titel startet oder Vermögen zu spät sichert, verliert Zeit und Verhandlungsdruck.',
        'Türkiye bağlantılı alacaklarda sıra belirleyicidir: önce başlık ve mal varlığı, sonra güvence, sonra icra. Yanlış başlıkla başlayan veya mal varlığını geç güvenceye alan taraf zaman ve baskı gücü kaybeder.',
        'For Turkey-related claims, sequence is decisive: review title and assets first, secure next, enforce after. Starting with the wrong title or securing assets too late costs time and leverage.'
      )
    : familyLawText(
      'Bei Scheidung und Unterhalt mit Türkeibezug zählt nicht die Nähe zum nächsten Büro, sondern die direkte Verbindung zum türkischen Rechtssystem.',
      'Boşanma ve nafaka gibi Türkiye bağlantılı konularda önemli olan en yakın ofis değil, Türk hukuk sistemiyle doğrudan çalışabilmektir.',
      'For divorce and maintenance with a Turkey connection, the decisive factor is direct access to the Turkish legal system, not the nearest office.'
    );
  const landingBottomText = isVisaEntryLandingPage
    ? familyLawText(
        'Schildern Sie uns kurz per WhatsApp, was passiert ist, und nennen Sie das Datum des Bescheids. Wir prüfen, ob ein Antrag auf Aufhebung, ein neuer Visumantrag oder eine Klage in Betracht kommt.',
        'Ne olduğunu ve işlemin tarihini WhatsApp üzerinden kısaca yazın. Kaldırma başvurusu, yeni vize başvurusu veya dava yollarından hangisinin uygun olduğunu değerlendirelim.',
        'Tell us briefly on WhatsApp what happened and the date of the decision. We assess whether an application to lift the measure, a fresh visa application or court action is the right route.'
      )
    : isTanimaLandingPage
    ? familyLawText(
      'Schildern Sie kurz per WhatsApp, ob Ihre deutsche Scheidung in der Türkei noch nicht anerkannt ist. Wir prüfen die Unterlagen und sagen Ihnen, welcher Weg sinnvoll ist.',
      'Almanya’daki boşanmanızın Türkiye’de tanınıp tanınmadığını WhatsApp üzerinden kısaca anlatın. Belgelerinizi inceleyip hangi yolun uygun olduğunu söyleyelim.',
      'Briefly tell us on WhatsApp whether your German divorce has not yet been recognised in Turkey. We review the documents and tell you which route makes sense.'
    )
    : isStrafrechtLandingPage
      ? familyLawText(
        'Schildern Sie kurz per WhatsApp, ob es um Vorladung, Haftbefehl, Interpol Red Notice, Auslieferung oder Militärdienst geht. Wir prüfen, welcher nächste Schritt sicher ist.',
        'Mahkeme celbi, tutuklama müzekkeresi, Interpol arama bülteni, iade veya askerlik konusu olup olmadığını WhatsApp üzerinden kısaca anlatın. Güvenli sonraki adımı değerlendirelim.',
        'Briefly tell us on WhatsApp whether the issue concerns a summons, arrest warrant, Interpol Red Notice, extradition or military service. We assess the safest next step.'
      )
    : isErbrechtLandingPage
      ? familyLawText(
        'Schildern Sie kurz per WhatsApp, was in der Türkei geerbt wurde und ob Schulden, Immobilien, Bankkonten oder Fristen im Raum stehen. Wir prüfen den nächsten sinnvollen Schritt.',
        'Türkiye’de ne miras kaldığını, borç, tapu, banka hesabı veya süre olup olmadığını WhatsApp üzerinden kısaca anlatın. Sonraki doğru adımı değerlendirelim.',
        'Briefly tell us on WhatsApp what was inherited in Turkey and whether debts, property, bank accounts or deadlines are involved. We assess the next sensible step.'
      )
    : isVollmachtLandingPage
      ? familyLawText(
        'Schildern Sie kurz per WhatsApp, wofür die Vollmacht in der Türkei benötigt wird. Wir prüfen Konsulat, deutschen Notar, Apostille, Übersetzung, Unterlagen und Kostenblöcke.',
        'Vekaletnameyi Türkiye’de hangi işlem için kullanacağınızı WhatsApp üzerinden kısaca anlatın. Konsolosluk mu Alman noteri mi, apostil gerekir mi, belge ve ücret kalemleri neler olur, birlikte netleştirelim.',
        'Briefly tell us on WhatsApp what you need the power of attorney or apostille for in Turkey. We assess the right form and next steps.'
      )
    : isForderungsvollstreckungLandingPage
      ? familyLawText(
        'Senden Sie uns den Titel und eine kurze Sachverhaltsdarstellung per WhatsApp. Wir prüfen, ob Tenfiz, İhtiyati Haciz, Vermögensermittlung oder ein anderes Vollstreckungsverfahren in Betracht kommt.',
        'Başlığı ve kısa olay özetini WhatsApp üzerinden gönderin. Tenfiz, ihtiyati haciz, mal varlığı araştırması veya başka bir icra yolunun uygun olup olmadığını değerlendirelim.',
        'Send us the title and a short fact summary on WhatsApp. We assess whether tenfiz, preliminary attachment, asset tracing or another enforcement route applies.'
      )
    : familyLawText(
      'Schildern Sie kurz Ihre Situation per WhatsApp. Wir prüfen, ob und wie wir Sie bei Scheidung, Unterhalt oder Tanıma & Tenfiz unterstützen können.',
      'Durumunuzu WhatsApp üzerinden kısaca anlatın. Boşanma, nafaka veya Tanıma & Tenfiz konusunda size nasıl yardımcı olabileceğimizi değerlendirelim.',
      'Briefly describe your situation on WhatsApp. We will assess whether and how we can support you with divorce, maintenance or Tanıma & Tenfiz.'
    );
  const landingWhatsappLabel = isVisaEntryLandingPage
    ? familyLawText('Fall per WhatsApp schildern','Durumunuzu WhatsApp’tan anlatın','Describe your case on WhatsApp')
    : isTanimaLandingPage
    ? familyLawText('Jetzt per WhatsApp anfragen', 'WhatsApp’tan bilgi alın', 'Ask on WhatsApp')
    : isStrafrechtLandingPage
      ? familyLawText('Strafrecht-Fall per WhatsApp schildern', 'Ceza dosyasını WhatsApp’tan anlatın', 'Describe the criminal case')
    : isErbrechtLandingPage
      ? familyLawText('Erbfall per WhatsApp schildern', 'Miras dosyasını WhatsApp’tan anlatın', 'Describe the inheritance case')
    : isVollmachtLandingPage
      ? familyLawText('Vollmacht per WhatsApp prüfen lassen', 'Vekaletname sürecini WhatsApp’tan başlatın', 'Ask about the power of attorney')
    : isForderungsvollstreckungLandingPage
      ? familyLawText('Titel per WhatsApp prüfen lassen', 'Alacağı WhatsApp’tan anlatın', 'Send the claim on WhatsApp')
    : familyLawText('Fall per WhatsApp schildern', 'Dosyanızı WhatsApp’tan anlatın', 'Describe your case on WhatsApp');
  const landingLeadDetails = {
    service: isVollmachtLandingPage ? 'Vekaletname' : title,
    situation: isVollmachtLandingPage
      ? familyLawText(
        'Ich möchte eine Vollmacht für die Türkei vorbereiten lassen. Bitte prüfen Sie Konsulat, deutschen Notar, Apostille, Übersetzung, Unterlagen und Kosten.',
        'Türkiye için vekaletname sürecini başlatmak istiyorum. Lütfen konsolosluk, Alman noteri, apostil, gerekli belgeler ve ücret kalemlerini değerlendirin.',
        'I want to prepare a power of attorney for Turkey. Please check consulate, notary, apostille, documents and costs.'
      )
      : landingBottomText
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": title,
    "provider": {
      "@type": "LegalService",
      "name": "Doğru Kanzlei",
      "url": "https://www.hasandogru.de"
    },
    "areaServed": ["DE", "AT", "CH", "NL", "FR", "GB", "US", "TR"],
    "description": description,
    "availableLanguage": ["Turkish", "German", "English"]
  };

  const faqItems = language === 'de' ? service.faqDE : language === 'tr' ? service.faqTR : (svc.faqEN ?? service.faqDE);
  const faqSchema = faqItems && faqItems.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((faq: any) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  } : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": language === 'de' ? "Startseite" : language === 'tr' ? "Ana Sayfa" : "Home",
        "item": `https://www.hasandogru.de/${language}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": language === 'de' ? "Leistungen" : language === 'tr' ? "Hizmetler" : "Services",
        "item": `https://www.hasandogru.de/${language}/${servicesSegment}`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": `https://www.hasandogru.de/${language}/${servicesSegment}/${language === 'de' ? service.slugDE : language === 'tr' ? service.slugTR : ((service as any).slugEN || service.slugDE)}`
      }
    ]
  };

  const serviceSidebar = (
    <div className="sticky top-32 space-y-10">
      {/* Other Services List */}
      <div className="bg-white p-10 shadow-sm border border-[#1C3829]/5">
        <h4 className="font-serif text-2xl text-[#1C3829] mb-8 pb-4 border-b border-[#1C3829]/5">
          {language === 'de' ? 'Weitere Fachgebiete' : language === 'tr' ? <span lang="tr">Diğer Uzmanlıklar</span> : 'Other Practice Areas'}
        </h4>
        <div className="space-y-3">
          {services.filter(s => s.id !== service.id).map((s) => (
            <Link
              key={s.id}
              to={paths.service(s.id)}
              className="group flex items-center justify-between p-5 border border-[#1C3829]/5 hover:border-[#8B6E2A]/30 hover:bg-[#F7F5F0] transition-all rounded-sm"
            >
              <div className="flex items-center gap-4">
                <s.icon size={18} className="text-[#6a6a6a] group-hover:text-[#7A5F20] transition-colors" />
                <span className="font-sans text-[13px] font-bold tracking-wide text-[#4a4a4a] group-hover:text-[#1C3829] transition-colors">
                  <span lang={language === 'tr' ? 'tr' : language === 'en' ? 'en' : 'de'}>{language === 'de' ? s.title : language === 'tr' ? s.titleTR : (s as any).titleEN ?? s.title}</span>
                </span>
              </div>
              <ArrowRight size={14} className="text-[#8B6E2A]/0 group-hover:text-[#8B6E2A]/100 transition-all -translate-x-2 group-hover:translate-x-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-32 pb-24">
      <SchemaOrg data={serviceSchema} />
      <SchemaOrg data={breadcrumbSchema} id="schema-org-breadcrumb" />
      {faqSchema && <SchemaOrg data={faqSchema} id="schema-org-faq" />}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Breadcrumb - Elevated */}
        <nav aria-label="Breadcrumb" className="mb-16">
          <ol className="flex items-center gap-3 font-sans text-[10px] sm:text-xs tracking-[0.2em] uppercase">
            <li>
              <Link to={paths.home} className="text-[#6a6a6a] hover:text-[#B8963E] transition-colors">
                {t("nav_home")}
              </Link>
            </li>
            <li className="text-[#B8963E]/40">/</li>
            <li>
              <Link to={paths.services} className="text-[#6a6a6a] hover:text-[#B8963E] transition-colors">
                {t("nav_services")}
              </Link>
            </li>
            <li className="text-[#B8963E]/40">/</li>
            <li className="text-[#1C3829] font-bold tracking-widest">{title}</li>
          </ol>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header Section - High Prestige */}
          {isFamilyLawLandingPage ? (
            <section className="relative left-1/2 -ml-[50vw] w-screen min-h-[620px] md:min-h-[680px] mb-20 overflow-hidden bg-[#F7F5F0]">
              {isVisaEntryLandingPage ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={servicesBackground}
                  alt=""
                  aria-hidden="true"
                />
              ) : isVollmachtLandingPage ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={vekaletnameHero}
                  alt=""
	                  aria-hidden="true"
	                />
	              ) : isStrafrechtLandingPage ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={criminalHero}
                  alt=""
                  aria-hidden="true"
                />
              ) : isForderungsvollstreckungLandingPage ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={forderungsvollstreckungHero}
                  alt=""
                  aria-hidden="true"
                />
              ) : isErbrechtLandingPage ? (
                <img
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={mirasHukukuHero}
                  alt=""
                  aria-hidden="true"
                />
              ) : (
                <video
                  className="absolute inset-0 h-full w-full object-cover object-center"
                  src={aileHukukuHeroVideo}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden="true"
                />
	              )}
	              {!isForderungsvollstreckungLandingPage && (
	                <>
	                  <div className="absolute inset-0 bg-gradient-to-r from-[#F7F5F0]/94 via-[#F7F5F0]/68 to-[#F7F5F0]/5" />
	                  <div className="absolute inset-0 bg-gradient-to-b from-[#F7F5F0]/95 via-[#F7F5F0]/35 to-transparent" />
	                  <div className="absolute inset-0 bg-gradient-to-t from-[#F7F5F0]/85 via-transparent to-transparent" />
	                </>
	              )}

              <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 min-h-[620px] md:min-h-[680px] flex items-center">
                <div className="max-w-[820px] pt-10 pb-16">
                  <span className="font-sans text-[12px] font-bold tracking-[0.25em] uppercase text-[#7A5F20] block mb-5">
                    <span lang="tr">{altTitle}</span>
                  </span>
                  <h1 className="font-serif text-[#1C3829] font-medium tracking-tight text-4xl md:text-5xl lg:text-[64px] leading-[1.08]">
                    {heroTitle}
                  </h1>
                  <p className="font-sans text-lg md:text-xl text-[#2f3430] leading-relaxed max-w-3xl mt-6">
                    {heroSubtitle}
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => openWhatsAppLeadCapture(landingLeadDetails)}
                      className="inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#1C3829] text-white font-sans text-[12px] font-bold tracking-[0.16em] uppercase transition-all hover:bg-[#7A5F20]"
                    >
                      {landingWhatsappLabel}
                      <ArrowRight size={15} />
                    </button>
                    <a
                      href={`tel:${OFFICE_PHONE}`}
                      onClick={() => trackPhoneClick('service_hero')}
                      className="inline-flex items-center justify-center gap-3 px-8 py-5 border border-[#1C3829]/30 text-[#1C3829] font-sans text-[12px] font-bold tracking-[0.16em] uppercase transition-all hover:border-[#7A5F20] hover:text-[#7A5F20]"
                    >
                      <Phone size={15} />
                      {familyLawText('Anrufen', 'Hemen arayın', 'Call')}
                      <span className="hidden sm:inline">· {OFFICE_PHONE_DISPLAY}</span>
                    </a>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-8 font-sans text-[12px] md:text-[13px] font-bold tracking-[0.12em] uppercase text-[#1C3829]/75">
                    <span>Ankara Barosu</span>
                    <span className="text-[#8B6E2A]">·</span>
                    <span>§207 BRAO</span>
                    <span className="text-[#8B6E2A]">·</span>
                    <span>{familyLawText('70+ Bewertungen', '70+ yorum', '70+ reviews')}</span>
                    <span className="text-[#8B6E2A]">·</span>
                    <span>{familyLawText('5,0 Sterne', '5,0 yıldız', '5.0 stars')}</span>
                    <span className="text-[#8B6E2A]">·</span>
                    <span>Mannheim & Ankara</span>
                  </div>
                </div>
              </div>
            </section>
          ) : (
            <div className="relative mb-20">
              <div className="flex flex-col md:flex-row md:items-end gap-8 pb-12 border-b border-[#1C3829]/10">
                <div className="w-20 h-20 bg-[#1C3829] flex items-center justify-center rounded-sm shadow-xl shrink-0">
                  <Icon size={40} className="text-[#8B6E2A]" />
                </div>
                <div className="flex-grow">
                  <span className="font-sans text-[12px] font-bold tracking-[0.25em] uppercase text-[#7A5F20] block mb-4">
                    <span lang={language === 'de' ? 'tr' : language === 'en' ? 'tr' : 'de'}>{altTitle}</span>
                  </span>
                  <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#1C3829] font-medium leading-[1.1] tracking-tight">
                    <span lang={language === 'tr' ? 'tr' : 'de'}>{heroTitle}</span>
                  </h1>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24">
            {/* Main Content Area */}
            <div className={isFamilyLawLandingPage ? "lg:col-span-12" : "lg:col-span-8"}>
              <div className="mb-16">
	                <p className="font-serif text-2xl md:text-3xl text-[#1C3829]/90 leading-relaxed italic mb-12 font-light border-l-2 border-[#8B6E2A] pl-8">
	                  <span lang={language === 'tr' ? 'tr' : 'de'}>{description}</span>
	                </p>

	                {isFamilyLawLandingPage ? (
	                  <div className="mb-20">
	                    <div className="flex flex-wrap gap-x-6 gap-y-3 mb-14 border-y border-[#1C3829]/10 py-5">
	                      {landingOutcomes.map((outcome) => (
	                        <div key={outcome} className="flex items-center gap-2">
	                          <span className="w-1.5 h-1.5 bg-[#8B6E2A] rounded-full flex-shrink-0" />
	                          <span className="font-sans text-[12px] md:text-[13px] font-bold leading-relaxed tracking-[0.08em] uppercase text-[#1C3829]/80">
	                            {outcome}
	                          </span>
	                        </div>
	                      ))}
	                    </div>

		                    <section
		                      className="relative left-1/2 -ml-[50vw] w-screen overflow-hidden mb-14 py-12 md:py-16"
		                      style={{
		                        backgroundImage: `linear-gradient(90deg, rgba(247,245,240,0.74), rgba(247,245,240,0.42)), url(${servicesBackground})`,
		                        backgroundSize: 'cover',
		                        backgroundPosition: 'center',
	                      }}
		                    >
		                      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
		                        <div className="flex items-center gap-4 mb-10">
		                          <div className="w-12 h-[1px] bg-[#8B6E2A]" />
		                          <h2 className="font-serif text-3xl text-[#1C3829]">
			                            {landingServicesHeading}
		                          </h2>
		                        </div>

		                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
		                          {landingConversionCards.map((card) => {
		                            const CardIcon = card.icon;
		                            return (
		                            <div key={card.title} className="bg-white/88 backdrop-blur-[1px] p-6 border border-[#1C3829]/5 shadow-sm rounded-sm">
		                              <div className="flex items-start gap-4">
		                                <CardIcon size={23} strokeWidth={1.8} className="text-[#8B6E2A] mt-1 flex-shrink-0" />
		                                <div>
		                                  <h3 className="font-sans text-[16px] font-bold text-[#1C3829] mb-2 tracking-wide">
		                                    {card.title}
		                                  </h3>
			                                  <p className="font-sans text-[14px] text-[#4a4a4a] leading-relaxed">
			                                    {card.text}
			                                  </p>
			                                  {(card as { keywords?: string[] }).keywords?.length ? (
			                                    <div className="mt-4 flex flex-wrap gap-2">
			                                      {(card as { keywords: string[] }).keywords.map((keyword) => (
			                                        <span
			                                          key={keyword}
			                                          className="rounded-full border border-[#8B6E2A]/20 bg-[#F7F5F0]/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#7A5F20]"
			                                        >
			                                          {keyword}
			                                        </span>
			                                      ))}
			                                    </div>
			                                  ) : null}
			                                </div>
			                              </div>
			                            </div>
		                            );
		                          })}
		                        </div>

		                        <div className="mt-10 pt-8 border-t border-[#1C3829]/12 grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10 items-start">
		                          <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#8B6E2A]">
			                            {landingInlineLabel}
		                          </span>
		                          <div>
		                            <h3 className="font-serif text-2xl md:text-3xl text-[#1C3829] mb-3 leading-tight">
				                              {landingInlineTitle}
		                            </h3>
		                            <p className="font-sans text-[15px] text-[#4a4a4a] leading-relaxed max-w-3xl mb-5">
				                              {landingInlineText}
		                            </p>
			                            {isFamilyLawServicePage && (
			                              <Link
			                                to={paths.service('tanima-ve-tenfiz')}
			                                className="inline-flex items-center gap-2 font-sans text-[12px] font-bold tracking-[0.12em] uppercase text-[#1C3829] transition-colors hover:text-[#8B6E2A]"
			                              >
				                                {familyLawText('Mehr zu Tanıma & Tenfiz', 'Tanıma & Tenfiz hakkında bilgi', 'More about Tanıma & Tenfiz')}
			                                <ArrowRight size={14} />
			                              </Link>
			                            )}
		                          </div>
		                        </div>
		                      </div>
		                    </section>

		                    {isVollmachtLandingPage && (
		                      <section className="mt-14 bg-white border border-[#1C3829]/5 p-7 md:p-10 shadow-sm rounded-sm">
		                        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-start">
		                          <div>
		                            <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B6E2A] block mb-4">
		                              {familyLawText('Suchintention', 'Aradığınız cevap burada', 'Search intent')}
		                            </span>
		                            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-[#1C3829] mb-5">
		                              {familyLawText('Welche Vollmacht ist für die Türkei richtig?', 'Almanya’da vekaletname için doğru yol hangisi?', 'Which power of attorney is right for Turkey?')}
		                            </h2>
		                            <p className="font-sans text-[15px] text-[#4a4a4a] leading-relaxed mb-6">
		                              {familyLawText(
		                                'Viele Mandanten suchen zuerst Kosten, Unterlagen oder die zuständige Apostille-Stelle. In der Praxis entscheidet aber die Kombination: Zweck, Wortlaut, Notar oder Konsulat, Apostille, Übersetzung und türkische Akzeptanz.',
		                                'Birçok kişi önce ücret, gerekli belgeler veya apostil makamını arar. Uygulamada ise sonucu belirleyen şey kombinasyondur: işlem amacı, metin, konsolosluk veya Alman noteri, apostil, tercüme ve Türkiye’de kabul şartı.',
		                                'Many clients first search for costs, documents or the competent apostille office. In practice, the result depends on the combination: purpose, wording, notary or consulate, apostille, translation and Turkish acceptance.'
		                              )}
		                            </p>
		                            <button
		                              type="button"
		                              onClick={() => openWhatsAppLeadCapture(landingLeadDetails)}
		                              className="inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#1C3829] text-white font-sans text-[11px] font-bold tracking-[0.14em] uppercase transition-all hover:bg-[#7A5F20]"
		                            >
		                              {landingWhatsappLabel}
		                              <ArrowRight size={14} />
		                            </button>
		                          </div>

		                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
		                            {vollmachtSearchIntentBlocks.map((block) => (
		                              <article key={block.title} className="border border-[#1C3829]/10 bg-[#F7F5F0] p-5 rounded-sm">
		                                <h3 className="font-sans text-[15px] font-bold text-[#1C3829] mb-2 tracking-wide">
		                                  {block.title}
		                                </h3>
		                                <p className="font-sans text-[13px] leading-relaxed text-[#4a4a4a]">
		                                  {block.text}
		                                </p>
		                              </article>
		                            ))}
		                          </div>
		                        </div>
		                      </section>
		                    )}

		                    <section className="mt-14">
	                      <div className="flex items-center gap-4 mb-10">
	                        <div className="w-12 h-[1px] bg-[#8B6E2A]" />
	                        <h2 className="font-serif text-3xl text-[#1C3829]">
		                          {familyLawText('So läuft es ab', 'Süreç nasıl ilerler', 'How the process works')}
	                        </h2>
	                      </div>

	                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
	                        {landingProcessSteps.map((item) => (
	                          <div key={item.step} className="bg-white border border-[#1C3829]/5 p-7 rounded-sm shadow-sm">
	                            <span className="font-serif text-4xl text-[#8B6E2A] block mb-5">
	                              {item.step}
	                            </span>
	                            <h3 className="font-sans text-[17px] font-bold text-[#1C3829] mb-3 tracking-wide">
	                              {item.title}
	                            </h3>
	                            <p className="font-sans text-[14px] text-[#4a4a4a] leading-relaxed">
	                              {item.text}
	                            </p>
	                          </div>
	                        ))}
	                      </div>
	                    </section>
	                  </div>
	                ) : (
                  <div className="prose-container prose-xl prose-serif max-w-none text-[#3a3a3a] leading-[1.8] font-light mb-20 space-y-8">
                    <span lang={language === 'tr' ? 'tr' : 'de'}>
                      {renderFormattedContent(content || (language === 'de'
                        ? 'In diesem Bereich bieten wir umfassende Rechtsberatung und Vertretung.'
                        : 'Bu alanda kapsamlı hukuki danışmanlık ve temsil hizmetleri sunmaktayız.'))}
                    </span>
                  </div>
                )}
              </div>

	              {/* Modern Expertise Cards */}
	              {isFamilyLawLandingPage ? (
	                <section className="relative bg-[#EFE9DE] border border-[#1C3829]/10 p-8 md:p-12 mb-20 rounded-sm overflow-hidden">
	                  {isVollmachtLandingPage && (
	                    <>
	                      <img
	                        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[42%_34%] opacity-40 mix-blend-multiply"
	                        src={hasanOfficeHero}
	                        alt=""
	                        aria-hidden="true"
	                      />
	                      <div className="absolute inset-0 bg-gradient-to-r from-[#EFE9DE]/94 via-[#EFE9DE]/80 to-[#EFE9DE]/68" aria-hidden="true" />
	                      <div className="absolute inset-0 bg-[#1C3829]/5" aria-hidden="true" />
	                    </>
	                  )}
	                  <div className="relative z-10 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-14 items-start">
                    <div>
                      <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B6E2A] block mb-4">
	                        {familyLawText('Warum Doğru Kanzlei', 'Neden Doğru Kanzlei', 'Why Doğru Kanzlei')}
                      </span>
	                      <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-5 text-[#1C3829]">
			                        {landingWhyTitle}
	                      </h2>
	                      <p className="font-sans text-[15px] text-[#4a4a4a] leading-relaxed">
			                        {landingWhyText}
	                      </p>
	                      <div className="grid grid-cols-2 gap-4 mt-8">
	                        <div>
	                          <div className="font-serif text-4xl text-[#8B6E2A] leading-none">70+</div>
		                          <div className="font-sans text-[11px] font-bold tracking-[0.16em] uppercase text-[#1C3829]/70 mt-2">{familyLawText('Bewertungen', 'Yorum', 'Reviews')}</div>
	                        </div>
	                        <div>
	                          <div className="font-serif text-4xl text-[#8B6E2A] leading-none">5,0</div>
		                          <div className="font-sans text-[11px] font-bold tracking-[0.16em] uppercase text-[#1C3829]/70 mt-2">{familyLawText('Sterne', 'Yıldız', 'Stars')}</div>
	                        </div>
	                      </div>
	                    </div>

                    <div className="border-t border-[#1C3829]/15">
                      {landingProofPoints.map((point) => (
                        <div key={point.label} className="grid grid-cols-[52px_1fr] gap-5 py-6 border-b border-[#1C3829]/15">
                          <span className="font-serif text-3xl text-[#8B6E2A] leading-none">
                            {point.label}
                          </span>
                          <div>
                            <h3 className="font-sans text-[16px] font-bold tracking-wide mb-2 text-[#1C3829]">
                              {point.title}
                            </h3>
                            <p className="font-sans text-[14px] text-[#4a4a4a] leading-relaxed">
                              {point.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              ) : (
                <div className="bg-white/50 backdrop-blur-sm border border-[#1C3829]/5 p-10 md:p-16 mb-20">
                  <div className="flex items-center gap-4 mb-12">
                     <div className="w-12 h-[1px] bg-[#8B6E2A]" />
                     <h3 className="font-serif text-3xl text-[#1C3829]">
                      {language === 'de' 
                        ? (service.expertiseTitleDE || 'Unsere Expertise') 
                        : (service.expertiseTitleTR || <span lang="tr">Uzmanlık Alanlarımız</span>)}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {detail.split(' · ').map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-6 bg-white shadow-sm border border-[#1C3829]/5 rounded-sm group hover:border-[#8B6E2A]/30 transition-colors">
                        <CheckCircle2 size={24} className="text-[#8B6E2A] mt-0.5 flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity" />
                        <div>
                          <h4 className="font-sans text-[15px] font-bold text-[#1C3829] mb-1 tracking-wide">
                            <span lang={language === 'tr' ? 'tr' : 'de'}>{item}</span>
                          </h4>
                          <p className="font-sans text-[13px] text-[#6a6a6a] leading-relaxed">
                            {language === 'de'
                              ? (service.id === 'familienrecht' ? 'Individuelle Beratung vor Ort' : 'Professionelle Fall- und Prozessführung')
                              : language === 'tr'
                                ? (service.id === 'familienrecht' ? <span lang="tr">Bireysel ve Yerinde Danışmalık</span> : <span lang="tr">Profesyonel Dava ve Süreç Takibi</span>)
                                : (service.id === 'familienrecht' ? 'Individual on-site consultation' : 'Professional case & process management')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {isFamilyLawLandingPage && (
                <section className="mb-20">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-[1px] bg-[#8B6E2A]" />
                    <h2 className="font-serif text-3xl text-[#1C3829]">
                      {familyLawText('Mandantenstimmen', 'Müvekkil yorumları', 'Client testimonials')}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {landingTestimonials.map((testimonial) => (
                      <article key={testimonial.name} className="bg-white border border-[#1C3829]/5 p-6 shadow-sm rounded-sm">
                        <div className="flex gap-1 mb-5" aria-label={familyLawText('5 von 5 Sternen', '5 üzerinden 5 yıldız', '5 out of 5 stars')}>
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star key={idx} size={14} className="text-[#B8963E] fill-[#B8963E]" />
                          ))}
                        </div>
                        <p className="font-serif text-[20px] italic leading-relaxed text-[#1C3829] mb-6">
                          "{testimonial.text}"
                        </p>
                        <div className="border-t border-[#1C3829]/10 pt-4">
                          <div className="font-sans text-[13px] font-bold tracking-wide text-[#1C3829]">
                            {testimonial.name}
                          </div>
                          <div className="font-sans text-[12px] font-bold tracking-[0.12em] uppercase text-[#8B6E2A] mt-1">
                            {testimonial.area}
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )}

               {/* FAQ Accordion Section */}
              {((language === 'de' && service.faqDE) || (language === 'tr' && service.faqTR) || (language === 'en' && svc.faqEN)) && (
                <div className="mb-20">
                  <div className="flex items-center gap-4 mb-12">
                    <div className="w-12 h-[1px] bg-[#8B6E2A]" />
                    <h3 className="font-serif text-3xl text-[#1C3829]">
                      {language === 'de' ? 'Häufige Fragen' : language === 'tr' ? <span lang="tr">Sıkça Sorulan Sorular</span> : 'Frequently Asked Questions'}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {(faqItems ?? []).map((faq: any, idx: number) => (
                      <FAQItem key={idx} question={faq.question} answer={faq.answer} />
                    ))}
	                  </div>
	                </div>
	              )}

	              {isFamilyLawLandingPage && (
	                <section className="relative clear-both overflow-hidden bg-[#1C3829] text-white p-8 md:p-12 mb-20 rounded-sm">
	                  {isVollmachtLandingPage && (
	                    <>
	                      <div className="absolute inset-0 bg-[#1C3829]" aria-hidden="true" />
	                      <div className="absolute bottom-0 left-0 top-0 hidden w-[32%] min-w-[280px] bg-[#183324] md:block" aria-hidden="true" />
	                      <img
	                        className="pointer-events-none absolute bottom-0 left-0 hidden h-[106%] w-auto max-w-none object-contain object-bottom opacity-90 md:block"
	                        src={hasanMainHero}
	                        alt=""
	                        aria-hidden="true"
	                      />
	                      <img
	                        className="pointer-events-none absolute bottom-0 right-[-40px] h-[96%] w-auto max-w-none object-contain object-bottom opacity-[0.16] md:hidden"
	                        src={hasanMainHero}
	                        alt=""
	                        aria-hidden="true"
	                      />
	                      <div className="absolute inset-0 bg-gradient-to-r from-[#1C3829]/22 via-[#1C3829]/82 to-[#1C3829]" aria-hidden="true" />
	                    </>
	                  )}
	                  <div className={isVollmachtLandingPage ? "relative z-10 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[260px_minmax(420px,1fr)_minmax(340px,auto)] gap-8 items-center" : "relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center"}>
	                    {isVollmachtLandingPage && <div className="hidden min-h-[220px] md:block" aria-hidden="true" />}
	                    <div className={isVollmachtLandingPage ? "max-w-[560px]" : undefined}>
	                      <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#B8963E] block mb-3">
		                        {familyLawText('Nächster Schritt', 'Sonraki adım', 'Next step')}
	                      </span>
	                      <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4">
		                        {familyLawText('Lassen Sie Ihren Fall prüfen', 'Dosyanızı değerlendirelim', 'Let us review your case')}
	                      </h2>
	                      <p className="font-sans text-[15px] text-white/75 leading-relaxed max-w-2xl">
			                        {landingBottomText}
	                      </p>
	                    </div>
                    <button
                      type="button"
                      onClick={() => openWhatsAppLeadCapture(landingLeadDetails)}
                      className="inline-flex w-full items-center justify-center gap-3 px-6 py-5 bg-[#8B6E2A] text-white font-sans text-[11px] font-bold tracking-[0.13em] uppercase transition-all hover:bg-[#7A5F20] md:w-auto lg:min-w-[360px]"
                    >
			                      {landingWhatsappLabel}
                      <ArrowRight size={15} />
                    </button>
	                  </div>
	                </section>
	              )}

	              {isFamilyLawLandingPage && (
	                <section className="mb-20 border-t border-[#1C3829]/10 pt-10">
	                  <div className="flex flex-col md:flex-row md:items-start gap-8">
	                    <div className="md:w-[260px] flex-shrink-0">
	                      <span className="font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#8B6E2A] block mb-3">
		                        {familyLawText('Weitere Themen', 'Diğer konular', 'Other topics')}
	                      </span>
	                      <h2 className="font-serif text-2xl text-[#1C3829] leading-tight">
		                        {familyLawText('Verwandte Fachgebiete', 'İlgili hizmetler', 'Related services')}
	                      </h2>
	                    </div>
	                    <div className="flex flex-wrap gap-3">
	                      {services.filter(s => s.id !== service.id).map((s) => (
	                        <Link
	                          key={s.id}
	                          to={paths.service(s.id)}
	                          className="inline-flex items-center gap-2 border border-[#1C3829]/10 bg-white/50 px-4 py-3 rounded-sm font-sans text-[12px] font-bold tracking-wide text-[#1C3829]/75 transition-colors hover:border-[#8B6E2A]/40 hover:text-[#1C3829]"
	                        >
	                          <s.icon size={15} className="text-[#8B6E2A]" />
	                          <span>{language === 'de' ? s.title : language === 'tr' ? s.titleTR : (s as any).titleEN ?? s.title}</span>
	                        </Link>
	                      ))}
	                    </div>
	                  </div>
	                </section>
	              )}

              <RelatedArticles serviceId={service.id} />

              <CourtRecognizedExpertisePanel language={language} />

	              {/* Bottom Navigation - Inter-service connectivity */}
	              <div className={`${isFamilyLawLandingPage ? 'hidden' : 'flex'} flex-col sm:flex-row border-t border-[#1C3829]/10 pt-16 gap-8 sm:gap-0 sm:justify-between items-center group`}>
                <Link 
                  to={paths.service(prevService.id)}
                  className="flex flex-col items-center sm:items-start group/btn max-w-[200px]"
                >
                  <span className="font-sans text-[10px] font-bold tracking-widest text-[#6a6a6a] uppercase mb-3 flex items-center gap-2 group-hover/btn:text-[#7A5F20] transition-colors">
                    <ArrowLeft size={12} /> {language === 'de' ? 'PREVIOUS' : language === 'tr' ? <span lang="tr">ÖNCEKİ</span> : 'PREVIOUS'}
                  </span>
                  <span className="font-serif text-lg text-[#1C3829] text-center sm:text-left leading-tight group-hover/btn:text-[#7A5F20] transition-colors">
                    <span lang={language === 'tr' ? 'tr' : language === 'en' ? 'en' : 'de'}>{language === 'de' ? prevService.title : language === 'tr' ? prevService.titleTR : (prevService as any).titleEN ?? prevService.title}</span>
                  </span>
                </Link>

                <div className="hidden sm:block w-[1px] h-12 bg-[#1C3829]/10" />

                <Link 
                  to={paths.service(nextService.id)}
                  className="flex flex-col items-center sm:items-end group/btn max-w-[200px] text-right"
                >
                  <span className="font-sans text-[10px] font-bold tracking-widest text-[#6a6a6a] uppercase mb-3 flex items-center gap-2 group-hover/btn:text-[#7A5F20] transition-colors">
                    {language === 'de' ? 'NEXT' : language === 'tr' ? <span lang="tr">SONRAKİ</span> : 'NEXT'} <ArrowRight className="w-3 h-3" />
                  </span>
                  <span className="font-serif text-lg text-[#1C3829] text-center sm:text-right leading-tight group-hover/btn:text-[#7A5F20] transition-colors">
                    <span lang={language === 'tr' ? 'tr' : language === 'en' ? 'en' : 'de'}>{language === 'de' ? nextService.title : language === 'tr' ? nextService.titleTR : (nextService as any).titleEN ?? nextService.title}</span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Sidebar */}
            <aside className={isFamilyLawLandingPage ? "hidden" : "lg:col-span-4"}>
              {serviceSidebar}
            </aside>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
