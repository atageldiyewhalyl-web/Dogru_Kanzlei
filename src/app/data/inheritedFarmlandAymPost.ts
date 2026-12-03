import farmlandImg from "@/assets/blog_izale_i_suyu.avif";
import type { BlogPost } from "./blogPosts";

// Client draft "Blog – Miras Kalan Tarla AYM Kararı (TR/DE)", 02.12.2026. Turkish and German only.
// Checked against the official text: AYM E. 2025/254, K. 2026/178, 28.07.2026, Resmî Gazete 01.12.2026
// sayı 33447 (file 20261201-3.pdf; the draft's -5 link is a different decision). Only the phrase
// "elbirliği mülkiyetinin paylı mülkiyete dönüştürülmesi" in 5403 m. 8/B(3) was annulled, unanimously,
// without postponement; the other phrases were rejected for lack of jurisdiction and still apply.
// TMK m. 644 procedure checked against TKGM material. Update if parliament re-introduces the permit.
// FAQs live in the faq arrays — the body must not contain an FAQ heading.
const RG_URL = "https://www.resmigazete.gov.tr/eskiler/2026/12/20261201-3.pdf";

export const inheritedFarmlandAymPost: BlogPost = {
  slug: "miras-kalan-tarla-payli-mulkiyet-aym-karari",
  slugDE: "geerbtes-ackerland-tuerkei-miteigentum-verfassungsgericht",
  slugTR: "miras-kalan-tarla-payli-mulkiyet-aym-karari",
  slugEN: "",
  titleDE: "Geerbtes Ackerland in der Türkei: Umwandlung in Miteigentum jetzt ohne Genehmigung des Ministeriums",
  titleTR: "Miras Kalan Tarlada Paylı Mülkiyete Geçiş: Bakanlık İzni Kalktı, Ama Her Şey Serbest Değil",
  titleEN: "",
  excerptDE: "Das türkische Verfassungsgericht hat die Genehmigungspflicht für die Umwandlung von Gesamthands- in Miteigentum an Agrarland aufgehoben. Was Erben in Deutschland wissen müssen.",
  excerptTR: "Anayasa Mahkemesi, tarım arazisinde elbirliğinden paylı mülkiyete geçişteki Bakanlık iznini iptal etti. Almanya'daki mirasçı için ne değişti, ne değişmedi?",
  excerptEN: "",
  metaTitleDE: "Geerbtes Ackerland Türkei: Miteigentum ohne Genehmigung",
  metaTitleTR: "Miras Kalan Tarla: Paylı Mülkiyete Geçişte İzin Kalktı",
  metaDescriptionDE: "Das türkische Verfassungsgericht hat die Genehmigungspflicht für die Umwandlung von Gesamthands- in Miteigentum an Agrarland aufgehoben. Was Erben in Deutschland wissen müssen.",
  metaDescriptionTR: "Anayasa Mahkemesi, tarım arazisinde elbirliğinden paylı mülkiyete geçişteki Bakanlık iznini iptal etti. Almanya'daki mirasçı için ne değişti, ne değişmedi?",
  keywordsDE: "geerbtes ackerland türkei, elbirliği mülkiyeti, gesamthandseigentum türkei, miteigentum türkei tapu, verfassungsgericht türkei 5403, landwirtschaftliche fläche türkei erbe, paylı mülkiyet",
  keywordsTR: "miras kalan tarla, elbirliği mülkiyeti paylı mülkiyete çevirme, tarım arazisi bakanlık izni, aym 5403 iptal, 2025/254, paylı tapu, tarla hissesi miras",
  articleAuthor: "Av. Hasan Doğru",
  articleSectionDE: "Erbrecht",
  articleSectionTR: "Miras Hukuku",
  articleTagsDE: ["Geerbtes Ackerland", "Gesamthandseigentum", "Miteigentum", "Verfassungsgericht"],
  articleTagsTR: ["Miras Kalan Tarla", "Elbirliği Mülkiyeti", "Paylı Mülkiyet", "Anayasa Mahkemesi"],
  exactHreflangs: true,
  category: "Miras Hukuku",
  categoryDE: "Erbrecht",
  categoryEN: "Inheritance Law",
  image: farmlandImg,
  dateDE: "3. Dezember 2026",
  dateTR: "3 Aralık 2026",
  dateEN: "",
  readTimeDE: "6 Min. Lesezeit",
  readTimeTR: "6 dk okuma",
  readTimeEN: "",
  publishedAt: "2026-12-03",
  modifiedAt: "2026-12-03",
  publishedAtDE: "2026-12-03",
  publishedAtTR: "2026-12-03",
  modifiedAtDE: "2026-12-03",
  modifiedAtTR: "2026-12-03",
  contentTR: `> **Hukuki Bilgilendirme:** Bu makale yalnızca Türk hukukuna ilişkin genel bilgi amaçlıdır ve münferit hukuki danışmanlık yerine geçmez. Doğru Kanzlei, § 207 BRAO kapsamında yalnızca Türk hukuku konularında danışmanlık vermektedir.

## Kısaca

- Anayasa Mahkemesi, tarım arazisinde elbirliği mülkiyetinin paylı mülkiyete çevrilmesi için aranan Bakanlık iznini iptal etti. Karar 1 Aralık 2026'da Resmî Gazete'de yayımlandı.
- Tarla bölünmüyor. Yalnızca her mirasçının payı tapuda yazılı hale gelebiliyor.
- Payın satışı, ifraz ve taksim hâlâ izne bağlı.
- Karar tapuyu kendiliğinden değiştirmez; başvuru gerekir.

Babanızdan kalan tarla tapuda "elbirliği mülkiyeti" olarak duruyorsa, o tarlada kimin ne kadar payı olduğu kayıtta görünmez. Almanya'da yaşayan mirasçılar bunu çoğu zaman ilk kez bir şey yapmak istediklerinde fark eder: tek başlarına hiçbir işlem yapamazlar, her adım için bütün kardeşlerin imzası gerekir. Tarım arazilerinde bu durumdan çıkmak ayrıca Tarım ve Orman Bakanlığı'nın iznine bağlıydı. Bu izin şartı artık yok.

## Karar ne diyor?

5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu, tarım arazilerinde bir dizi işlemi Bakanlık iznine bağlıyor. Bunlardan biri, elbirliği mülkiyetinin paylı mülkiyete dönüştürülmesiydi. Anayasa Mahkemesi 28 Temmuz 2026 tarihli kararıyla (E. 2025/254, K. 2026/178) bu ibareyi oybirliğiyle iptal etti. Karar [1 Aralık 2026 tarihli ve 33447 sayılı Resmî Gazete'de](${RG_URL}) yayımlandı; yürürlüğü ertelenmedi.

Mahkemenin gerekçesi iki noktada toplanıyor. Kanun, iznin hangi ölçütlere göre verileceğini söylemiyordu. Ayrıca bu dönüşümde tarla fiilen bölünmüyor ve tarlaya yeni bir malik girmiyor; yalnızca mevcut mirasçıların payları belirleniyor. Mahkeme bu nedenle izni gereksiz ve mülkiyet hakkına ölçüsüz bir müdahale saydı.

## Elbirliği ile paylı mülkiyet arasındaki fark

| Konu | Elbirliği mülkiyeti | Paylı mülkiyet |
|---|---|---|
| Pay | Belirli bir pay yoktur; hak taşınmazın tamamına yayılır | Her malikin payı tapuda yazılıdır |
| Karar | Kural olarak bütün mirasçıların birlikte karar vermesi gerekir | Her paydaş kendi payı bakımından malik gibi hareket eder |
| Tek mirasçı | Tek başına işlem yapamaz | Payı, kendi malvarlığında ayrı bir değerdir |

## Ne değişmedi?

Kararın kapsamı dardır. Aynı kanun fıkrasındaki diğer işlemler için izin şartı yerinde duruyor.

- **Payın satışı.** Pay temliki hâlâ Bakanlık iznine bağlı.
- **Tarlanın bölünmesi.** İfraz, taksim ve hisselendirme için izin şartı devam ediyor; kanundaki asgari büyüklükler de geçerli.
- **Doğrudan paylı intikal.** Mirasın doğrudan paylı mülkiyet olarak intikaline ilişkin ibare iptal edilmedi.
- **Tarım arazilerine özgü miras kuralları.** Mirasçılar anlaşamazsa sulh hukuk mahkemesinin araziyi ehil mirasçıya devretmesine veya satışına karar verebilmesine ilişkin hükümler yürürlükte.

Kısacası karar paylı tapunun kapısını açıyor, satışın kapısını değil.

## Almanya'daki mirasçı için pratikte ne anlama geliyor?

- **Mirasçılar anlaşıyorsa.** Bütün mirasçılar birlikte tapu müdürlüğüne başvurup elbirliği mülkiyetinin paylı mülkiyete çevrilmesini isteyebilir.
- **Anlaşamıyorsa.** Mirasçılardan biri sulh hukuk mahkemesinden dönüşümü isteyebilir (Türk Medeni Kanunu m. 644). Hâkim diğer mirasçıları itirazlarını bildirmeye çağırır. Haklı bir itiraz yoksa ve süresinde paylaşma davası açılmazsa dönüşüme karar verir; paylar, aksi kararlaştırılmadıkça miras paylarına göre belirlenir.
- **Türkiye'ye gitmeden.** Her iki yol da usulüne uygun bir [vekâletnameyle](/tr/hizmetler/vekaletname-ve-apostil) yürütülebilir.
- **Tapu hâlâ ölen kişinin adınaysa.** Önce [mirasçılık belgesi](/tr/blog/veraset-ilami-nedir-nasil-alinir) alınmalı ve intikal yapılmalıdır.
- **Daha önce reddedilen başvurular.** Karar eski bir ret işlemini kendiliğinden ortadan kaldırmaz; yeniden başvurmak gerekir.

Karar çok yeni. Tapu müdürlüklerinin uygulaması önümüzdeki haftalarda netleşecek; başvurudan önce ilgili müdürlükten güncel belge listesini isteyin.

## Ne zaman işe yarar, ne zaman yetmez?

Paylı mülkiyete geçiş, mirasçılar tarlayı elde tutmak istiyor ama herkesin payı belli olsun istiyorsa doğru adımdır. Amaç tarlayı satıp bedeli paylaşmaksa bu karar tek başına yetmez; o durumda devir ve [ortaklığın giderilmesi](/tr/blog/izale-i-suyu-paylasim-davasi) kuralları devreye girer. Bu konuyu [12. Yargı Paketi yazımızda](/tr/blog/12-yargi-paketi-ortakligin-giderilmesi-mirascilar) anlattık.

## Tapu kaydınıza birlikte bakalım

Tarlanızın tapuda nasıl kayıtlı olduğunu ve sizin için hangi yolun uygun olduğunu değerlendirmek isterseniz bize WhatsApp'tan yazabilirsiniz: +49 176 6122 1210.

İlgili yazılar: [12. Yargı Paketi: ortaklığın giderilmesi](/tr/blog/12-yargi-paketi-ortakligin-giderilmesi-mirascilar) · [İzale-i şüyu davası](/tr/blog/izale-i-suyu-paylasim-davasi) · [Almanya'da yaşarken Türkiye'de miras](/tr/blog/almanya-turkiye-miras-hukuku-rehberi)

---

Bu makaleyi Almanca olarak da yayımladık: [Geerbtes Ackerland in der Türkei](/de/blog/geerbtes-ackerland-tuerkei-miteigentum-verfassungsgericht)

> **Hukuki Bilgilendirme:** Bu yazı genel bilgilendirme amaçlıdır ve yalnızca Türk hukukuna ilişkindir; somut olayda hukuki danışmanlığın yerini tutmaz. Av. Hasan Doğru Ankara Barosu'na kayıtlıdır ve Rechtsanwaltskammer Karlsruhe üyesidir (§ 207 BRAO); Alman hukukuna ilişkin danışmanlık vermez.`,
  contentDE: `> **Rechtlicher Hinweis:** Dieser Artikel befasst sich ausschließlich mit dem türkischen Recht und dient der allgemeinen Information; er ersetzt keine Beratung im Einzelfall. Die Doğru Kanzlei berät gemäß § 207 BRAO ausschließlich im türkischen Recht.

## Das Wichtigste in Kürze

- Das türkische Verfassungsgericht hat die Genehmigungspflicht für die Umwandlung von Gesamthandseigentum in Miteigentum an landwirtschaftlichen Flächen aufgehoben. Die Entscheidung wurde am 1. Dezember 2026 im türkischen Amtsblatt veröffentlicht.
- Das Grundstück wird dadurch nicht geteilt. Es wird lediglich möglich, den Anteil jedes Erben im Grundbuch (Tapu) einzutragen.
- Der Verkauf eines Anteils und die Teilung des Grundstücks bleiben genehmigungspflichtig.
- Die Entscheidung ändert das Grundbuch nicht von selbst; es braucht einen Antrag.

Steht das vom Vater geerbte Feld im türkischen Grundbuch als „elbirliği mülkiyeti“ (Gesamthandseigentum), ist dort nicht zu sehen, wem welcher Anteil gehört. Erben, die in Deutschland leben, merken das meist erst, wenn sie etwas unternehmen wollen: Allein können sie nichts veranlassen, für jeden Schritt braucht es die Unterschrift aller Miterben. Bei landwirtschaftlichen Flächen kam hinzu, dass schon der Wechsel in das Miteigentum von einer Genehmigung des Ministeriums für Land- und Forstwirtschaft abhing. Diese Voraussetzung gibt es nicht mehr.

## Was hat das Verfassungsgericht entschieden?

Das Gesetz Nr. 5403 über Bodenschutz und Bodennutzung (Toprak Koruma ve Arazi Kullanımı Kanunu) macht bei landwirtschaftlichen Flächen eine Reihe von Vorgängen von einer Genehmigung des Ministeriums abhängig. Dazu gehörte die Umwandlung von Gesamthandseigentum in Miteigentum. Mit Entscheidung vom 28. Juli 2026 (E. 2025/254, K. 2026/178) hat das Verfassungsgericht (Anayasa Mahkemesi) diese Wendung einstimmig aufgehoben. Die Entscheidung ist im [Amtsblatt (Resmî Gazete) vom 1. Dezember 2026, Nr. 33447](${RG_URL}), veröffentlicht; ein späteres Inkrafttreten wurde nicht angeordnet.

Das Gericht stützt sich im Kern auf zwei Überlegungen. Das Gesetz legte nicht fest, nach welchen Kriterien die Genehmigung erteilt oder versagt wird. Außerdem wird das Grundstück bei der Umwandlung nicht geteilt, und es kommt kein neuer Eigentümer hinzu; es werden nur die Anteile der vorhandenen Erben festgelegt. Das Gericht hielt die Genehmigung deshalb für nicht erforderlich und für einen unverhältnismäßigen Eingriff in das Eigentumsrecht.

## Gesamthandseigentum und Miteigentum im türkischen Recht

| Thema | Gesamthandseigentum (elbirliği mülkiyeti) | Miteigentum (paylı mülkiyet) |
|---|---|---|
| Anteil | Kein bestimmter Anteil; das Recht jedes Erben erstreckt sich auf das ganze Grundstück | Der Anteil jedes Eigentümers ist im Grundbuch eingetragen |
| Entscheidungen | Grundsätzlich müssen alle Erben gemeinsam handeln | Jeder Miteigentümer hat an seinem Anteil die Rechte und Pflichten eines Eigentümers |
| Einzelner Erbe | Kann allein nichts veranlassen | Sein Anteil ist ein eigener Vermögenswert |

## Was sich nicht geändert hat

Die Entscheidung ist eng gefasst. Für die übrigen Vorgänge desselben Absatzes gilt die Genehmigungspflicht weiter.

- **Verkauf des Anteils.** Die Übertragung eines Anteils (pay temliki) braucht weiterhin die Genehmigung des Ministeriums.
- **Teilung des Grundstücks.** Für die Teilung (ifraz, taksim) und die Aufteilung in Anteile (hisselendirme) bleibt es bei der Genehmigungspflicht; auch die gesetzlichen Mindestgrößen gelten weiter.
- **Erbgang direkt in Miteigentum.** Die Wendung zum Übergang des Nachlasses unmittelbar als Miteigentum wurde nicht aufgehoben.
- **Sonderregeln für geerbtes Agrarland.** Können sich die Erben nicht einigen, kann das Friedensgericht für Zivilsachen (Sulh Hukuk Mahkemesi) die Fläche weiterhin einem geeigneten Erben zuweisen oder ihren Verkauf anordnen.

Kurz gesagt: Die Entscheidung öffnet die Tür zum Grundbucheintrag mit Anteilen, nicht die Tür zum Verkauf.

## Was bedeutet das für Erben in Deutschland?

- **Wenn sich die Erben einig sind.** Alle Erben können gemeinsam beim Grundbuchamt (Tapu Müdürlüğü) beantragen, das Gesamthandseigentum in Miteigentum umzuwandeln.
- **Wenn sie sich nicht einig sind.** Jeder Erbe kann die Umwandlung beim Friedensgericht für Zivilsachen beantragen (Art. 644 des türkischen Zivilgesetzbuchs). Das Gericht fordert die übrigen Erben auf, ihre Einwände mitzuteilen. Gibt es keinen berechtigten Einwand und wird nicht fristgerecht Teilungsklage erhoben, ordnet es die Umwandlung an; die Anteile richten sich, soweit nichts anderes vereinbart ist, nach den Erbquoten.
- **Ohne Reise in die Türkei.** Beide Wege lassen sich mit einer formgerechten [Vollmacht](/de/leistungen/vollmacht-apostille) führen.
- **Wenn das Grundbuch noch auf den Verstorbenen lautet.** Zuerst braucht es den [türkischen Erbschein (mirasçılık belgesi)](/de/blog/erbschein-tuerkei-deutschland-beantragen) und die Umschreibung auf die Erben (intikal).
- **Früher abgelehnte Anträge.** Die Entscheidung hebt eine frühere Ablehnung nicht von selbst auf; es muss ein neuer Antrag gestellt werden.

Die Entscheidung ist sehr neu. Wie die Grundbuchämter sie umsetzen, wird sich in den nächsten Wochen zeigen; fragen Sie vor dem Antrag beim zuständigen Amt nach der aktuellen Unterlagenliste.

## Wann hilft die Umwandlung, wann reicht sie nicht?

Der Wechsel in das Miteigentum ist der richtige Schritt, wenn die Erben das Feld behalten wollen, aber jeder Anteil klar ausgewiesen sein soll. Geht es darum, das Feld zu verkaufen und den Erlös zu teilen, reicht diese Entscheidung allein nicht aus; dann greifen die Regeln über die Übertragung und über die [Aufhebung der Gemeinschaft](/de/blog/teilungsklage-immobilien-tuerkei). Mehr dazu in meinem [Beitrag zum 12. Justizpaket](/de/blog/12-justizpaket-erbengemeinschaft-teilungsversteigerung).

## Sehen wir uns Ihren Grundbucheintrag gemeinsam an

Wenn Sie wissen möchten, wie Ihr Feld im türkischen Grundbuch eingetragen ist und welcher Weg für Sie passt, schreiben Sie mir per WhatsApp: +49 176 6122 1210.

Weitere Beiträge: [12. Justizpaket: Erbengemeinschaft](/de/blog/12-justizpaket-erbengemeinschaft-teilungsversteigerung) · [Teilungsklage bei geerbten Immobilien](/de/blog/teilungsklage-immobilien-tuerkei) · [Erbschaft in der Türkei](/de/blog/erbschaft-tuerkei-deutschland-ratgeber) · [Türkisches Erbrecht](/de/leistungen/erbrecht)

---

Diesen Beitrag gibt es auch auf Türkisch: [Miras Kalan Tarlada Paylı Mülkiyete Geçiş](/tr/blog/miras-kalan-tarla-payli-mulkiyet-aym-karari)

> **Rechtlicher Hinweis:** Dieser Beitrag dient der allgemeinen Information und betrifft ausschließlich türkisches Recht; er ersetzt keine Beratung im Einzelfall. Avukat Hasan Doğru ist Mitglied der Rechtsanwaltskammer Ankara (Ankara Barosu) und der Rechtsanwaltskammer Karlsruhe (§ 207 BRAO); eine Beratung im deutschen Recht erfolgt nicht.`,
  contentEN: "",
  faqTR: [
    { question: "Tarlam artık bölünebilir mi?", answer: "Hayır. Karar tarlanın fiilen bölünmesine izin vermiyor; tarla tek parsel olarak kalır." },
    { question: "Payımı kardeşime veya başka birine satabilir miyim?", answer: "Pay devri Bakanlık iznine bağlı olmaya devam ediyor. Karar bu konuyu değiştirmedi." },
    { question: "Karar eski davaları etkiler mi?", answer: "Kesinleşmiş kararlar ve tamamlanmış işlemler kendiliğinden değişmez. Devam eden uyuşmazlıklarda ve yeni başvurularda iptal edilen izin şartı artık uygulanmaz." },
    { question: "Bunu Almanya'dan yapabilir miyim?", answer: "Evet. Tapu başvurusu da mahkeme başvurusu da vekâletnameyle yürütülebilir." },
  ],
  faqDE: [
    { question: "Kann mein Feld jetzt geteilt werden?", answer: "Nein. Die Entscheidung erlaubt keine Teilung des Grundstücks; das Feld bleibt eine einzige Parzelle." },
    { question: "Kann ich meinen Anteil an meinen Bruder oder an einen Dritten verkaufen?", answer: "Die Übertragung eines Anteils bleibt genehmigungspflichtig. Daran hat die Entscheidung nichts geändert." },
    { question: "Wirkt sich die Entscheidung auf alte Verfahren aus?", answer: "Rechtskräftige Urteile und abgeschlossene Vorgänge ändern sich nicht von selbst. In laufenden Verfahren und bei neuen Anträgen wird die aufgehobene Genehmigungspflicht nicht mehr angewendet." },
    { question: "Kann ich das von Deutschland aus erledigen?", answer: "Ja. Der Antrag beim Grundbuchamt und der Antrag bei Gericht lassen sich beide über eine Vollmacht führen." },
  ],
};
