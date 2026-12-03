import titleDeedPaymentImg from "@/assets/blog_real_estate.avif";
import type { BlogPost } from "./blogPosts";

// Client draft "Blog – Tapuda Güvenli Ödeme Sistemi (TR/DE)", 02.12.2026. Turkish and German only.
// Checked against the Ministry of Trade announcement of 30.11.2026 (start 01.12.2026, voluntary in the
// first phase, bank list, flow) and its guide "Taşınmaz Satışlarında Güvenli Ödeme Sistemi Nasıl
// Kullanılır?" (600 TL fee split equally between sellers, refund by 10.00 on the next working day,
// payment from the buyer's own account, one or several transfers). Update when the mandatory date
// is announced or the bank list changes. FAQs live in the faq arrays.
const GUIDE_URL = "https://ticaret.gov.tr/duyurular/tasinmaz-satislarinda-guvenli-odeme-sistemi-rehberi";
const ANNOUNCEMENT_URL = "https://ticaret.gov.tr/haberler/tasinmaz-satislarinda-guvenli-odeme-sistemi-1-aralik-2026-tarihinde-uygulamaya-aliniyor";

export const titleDeedSecurePaymentPost: BlogPost = {
  slug: "tapuda-guvenli-odeme-sistemi-almanyadan-satis",
  slugDE: "tuerkei-immobilie-sicheres-zahlungssystem-tapu",
  slugTR: "tapuda-guvenli-odeme-sistemi-almanyadan-satis",
  slugEN: "",
  titleDE: "Immobilie in der Türkei kaufen oder verkaufen: So funktioniert das neue Zahlungssystem beim Grundbuchamt",
  titleTR: "Tapuda Güvenli Ödeme Sistemi: Almanya'dan Türkiye'de Ev Alıp Satanlar Ne Yapmalı?",
  titleEN: "",
  excerptDE: "Seit 1. Dezember 2026 kann der Kaufpreis in der Türkei über ein Sperrkonto laufen. Was das für Käufer und Verkäufer in Deutschland bedeutet, Schritt für Schritt.",
  excerptTR: "1 Aralık 2026'da açılan Güvenli Ödeme Sistemi nasıl işliyor, vekâletle satışta para kime gider, Almanya'daki alıcı nasıl öder? Adım adım anlatım.",
  excerptEN: "",
  metaTitleDE: "Türkei-Immobilie: Neues Zahlungssystem beim Tapu-Amt",
  metaTitleTR: "Tapuda Güvenli Ödeme Sistemi: Almanya'dan Satış ve Alım",
  metaDescriptionDE: "Seit 1. Dezember 2026 kann der Kaufpreis in der Türkei über ein Sperrkonto laufen. Was das für Käufer und Verkäufer in Deutschland bedeutet, Schritt für Schritt.",
  metaDescriptionTR: "1 Aralık 2026'da açılan Güvenli Ödeme Sistemi nasıl işliyor, vekâletle satışta para kime gider, Almanya'daki alıcı nasıl öder? Adım adım anlatım.",
  keywordsDE: "güvenli ödeme sistemi, tapu zahlung sperrkonto, immobilie türkei verkaufen aus deutschland, immobilie türkei kaufen zahlung, web tapu, tapu vollmacht kaufpreis, türkei grundbuchamt zahlung",
  keywordsTR: "tapuda güvenli ödeme sistemi, güvenli ödeme sistemi tapu, web tapu güvenli ödeme, vekaletle satışta para, almanyadan ev satışı türkiye, havuz hesabı tapu, güvenli ödeme 600 tl",
  articleAuthor: "Av. Hasan Doğru",
  articleSectionDE: "Immobilienrecht",
  articleSectionTR: "Gayrimenkul Hukuku",
  articleTagsDE: ["Güvenli Ödeme Sistemi", "Tapu", "Immobilienverkauf Türkei", "Vollmacht"],
  articleTagsTR: ["Güvenli Ödeme Sistemi", "Tapu", "Taşınmaz Satışı", "Vekâletname"],
  exactHreflangs: true,
  category: "Gayrimenkul Hukuku",
  categoryDE: "Immobilienrecht",
  categoryEN: "Property Law",
  image: titleDeedPaymentImg,
  dateDE: "3. Dezember 2026",
  dateTR: "3 Aralık 2026",
  dateEN: "",
  readTimeDE: "8 Min. Lesezeit",
  readTimeTR: "8 dk okuma",
  readTimeEN: "",
  publishedAt: "2026-12-03",
  modifiedAt: "2026-12-03",
  publishedAtDE: "2026-12-03",
  publishedAtTR: "2026-12-03",
  modifiedAtDE: "2026-12-03",
  modifiedAtTR: "2026-12-03",
  contentTR: `> **Hukuki Bilgilendirme:** Bu makale yalnızca Türk hukukuna ilişkin genel bilgi amaçlıdır ve münferit hukuki danışmanlık yerine geçmez. Doğru Kanzlei, § 207 BRAO kapsamında yalnızca Türk hukuku konularında danışmanlık vermektedir.

## Kısaca

- 1 Aralık 2026'dan beri satış bedeli, tapu devri tamamlanana kadar bir bankanın havuz hesabında bloke edilebiliyor.
- Sistem şu an isteğe bağlı. Zorunlu olacağı tarih henüz açıklanmadı.
- Alıcı parayı, Türkiye'de kendi adına açılmış bir hesaptan göndermek zorunda.
- Vekâletle satışta paranın hangi hesaba gideceği artık başvuru sırasında yazılıyor.

Almanya'da yaşayıp Türkiye'deki evini satan ya da orada ev alan herkes aynı soruyla karşılaşır: tapu ile para aynı anda nasıl el değiştirecek? Yıllarca cevap, tapu müdürlüğünün koridorunda telefondan yapılan havale oldu. Satıcı parayı görmeden imza atmak istemedi, alıcı imzayı görmeden parayı göndermek istemedi. 1 Aralık 2026'dan itibaren bunun resmî bir yolu var.

## Ne değişti?

Ticaret Bakanlığı, Taşınmaz Ticareti Hakkında Yönetmelik'e bir ek madde koydu. Buna göre satış bedeli nakit, havale veya EFT ile ödeniyorsa, bedel mülkiyet ile paranın aynı anda el değiştirmesini sağlayan bir ödeme sistemi üzerinden ödenir. Kural yalnızca emlak işletmelerini değil, kendi evini satan özel kişileri de kapsıyor.

Sistem 1 Aralık 2026'da açıldı. [Bakanlık, ilk aşamada kullanımın isteğe bağlı olduğunu duyurdu](${ANNOUNCEMENT_URL}). Yönetmelik zorunluluğun ertelenmesi için Bakanlığa en fazla üç aylık bir yetki tanıyor; zorunluluğun başlayacağı gün bu yazının tarihinde açıklanmış değil.

Bugün tapuya giden biri sistemi kullanmak zorunda değil, ama kullanabilir. Satışınız önümüzdeki aylara sarkıyorsa, randevu gününde kuralın ne olduğunu tapu müdürlüğünden teyit edin.

## Sistem nasıl işliyor?

- Satıcı, Web Tapu üzerinden satış başvurusu yapar. Taşınmazı, satış bedelini, alıcının adını, kimlik veya vergi numarasını ve cep telefonunu girer.
- Sistem güvenli ödeme kullanılıp kullanılmayacağını sorar. Satıcı kabul ederse havuz hesabını işletecek bankayı seçer, güvenli ödemeyle ödenecek tutarı ve paranın yatacağı IBAN'ı yazar. Birden fazla satıcı varsa her birinin IBAN'ı ve alacağı tutar ayrı girilir.
- Tapu ve Kadastro Genel Müdürlüğü bir referans numarası üretir ve bunu alıcıya ve satıcıya SMS ile gönderir.
- Alıcı, kendi bankasının mobil veya internet şubesindeki "Taşınmaz Güvenli Ödeme" ekranına bu numarayı girer, taşınmaz bilgilerini kontrol eder ve tutarı havuz hesabına gönderir.
- Para, devir tamamlanana kadar bloke kalır. Tapu müdürlüğü blokeyi görmeden satışı tamamlamaz.
- Devirden hemen sonra para, satıcının bildirdiği hesaba aktarılır.
- Satış tapuda gerçekleşmeden iptal edilirse para alıcıya geri döner.

| Konu | Kural |
|---|---|
| Başvuru | Yalnızca Web Tapu üzerinden; banka şubesinden başlatılamaz |
| Havuz hesabını işleten bankalar | Ziraat Bankası, VakıfBank, Halkbank |
| Alıcının ödeme yapabildiği bankalar | Ziraat Bankası, VakıfBank, Halkbank, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB Bank, TEB, Vakıf Katılım |
| Ödemenin çıkacağı hesap | Alıcıya ait hesap; tutar tek seferde veya parça parça gönderilebilir |
| Kullanım bedeli | 600 TL; satıcıya aktarılan tutardan kesilir, birden fazla satıcıda eşit bölünür |
| Kredili alım | Kredi tutarı sisteme girmez; yalnızca kredi dışındaki kısım girer |
| İptalde iade | Alıcıya; mesai bittikten sonraki iptalde ilk iş günü saat 10.00'a kadar |

Bakanlık, yeni bankaların sisteme katılacağını ayrıca duyuracağını açıkladı. Liste bu yazının tarihindeki durumu gösterir.

## Almanya'dan satıyorsanız

### Para kimin hesabına gidecek?

Vekâletle yapılan satışlarda para çoğu zaman vekilin hesabına yatar, oradan Almanya'ya gönderilirdi. Tipik bir örnek: Türkiye'deki bir akraba vekil olarak daireyi satar, bedel onun hesabına geçer ve asıl malike ulaşması aylar alır. Uyuşmazlıkların önemli bir kısmı tam bu noktada doğar.

Yeni sistemde IBAN başvuruya yazılıyor ve para devirle aynı anda o hesaba gidiyor. Önerimiz açık: bedel, satıcının kendi adına açılmış Türkiye'deki hesabına gitsin. Böyle bir hesabınız yoksa satıştan önce açın.

Resmî rehber "satıcıların IBAN'ları"ndan söz ediyor; başka birinin hesabının yazılıp yazılamayacağı açık değil. Paranın vekilin hesabı üzerinden gelmesini planlamayın.

### Vekâletnamede ne yazmalı?

Satış yetkisi ile bedeli tahsil etme yetkisi ayrı şeylerdir. Vekilinizin parayı kendi hesabına almasını istemiyorsanız vekâletnameye bedelin yalnızca sizin belirttiğiniz hesaba ödeneceğini yazdırabilirsiniz.

Web Tapu başvurusunu vekilin yapıp yapamayacağı rehberde yer almıyor. Bu nedenle iki şey öneriyoruz: vekâletnameye Web Tapu ve güvenli ödeme işlemleri için açık yetki yazılması ve işlemden önce ilgili tapu müdürlüğünden teyit alınması. Tapu vekâletnamesinin şekil şartlarını [ayrı bir yazıda](/tr/blog/tapu-devir-vekaletnamesi-almanya) anlattık.

## Almanya'dan alıyorsanız

- **Türkiye'de kendi hesabınız olmalı.** Ödeme, sisteme bağlı on bankadan birindeki size ait hesaptan yapılır. Rehberdeki akışta Almanya'daki hesaptan havuz hesabına doğrudan ödeme seçeneği yok.
- **Parayı önceden Türkiye'ye getirin.** Havalenin ulaşması ve bankanızın günlük işlem limiti tapu gününü geciktirebilir. Limiti ve süreyi bankanıza önceden sorun.
- **Başkası sizin yerinize ödeyemez.** Para alıcıya ait hesaptan çıkmak zorunda. Eşinizin veya babanızın hesabından gönderilen tutar bu şartı karşılamaz.
- **Referans numarası SMS ile gelir.** Yurt dışı numaralarına gönderim yapılıp yapılmadığı rehberde yazmıyor. Başvuruya hangi numaranın yazıldığını satıcıyla önceden netleştirin.
- **Kapora ayrı bir konudur.** Rehber kaporadan söz etmiyor. Kaporayı elden değil banka yoluyla, açıklama yazarak ve yazılı bir belgeyle ödeyin.

Alıcı yabancı uyrukluysa, yabancıların taşınmaz ediniminde aranan diğer belgeler ayrıca gerekir. Güvenli ödeme sistemi onların yerine geçmez.

## Sistemin çözmediği şeyler

Güvenli ödeme yalnızca şu riski kapatır: para gitti ama tapu gelmedi, ya da tapu gitti ama para gelmedi. Bunun dışındaki riskler yerinde duruyor.

- **Taşınmazın üzerindeki yükler.** Haciz, ipotek veya şerh olup olmadığını sistem kontrol etmez. İmzadan önce güncel tapu kaydını inceleyin.
- **Beyan edilen bedel.** Başvuruda toplam satış bedeli ve güvenli ödemeyle ödenecek tutar ayrı ayrı yazılıyor. Tapuda gerçek bedelin altında beyan, harç ve vergi bakımından risk doğurur.
- **Satış öncesi anlaşmazlıklar.** Kaporanın iadesi, cayma ve satış vaadi sözleşmesinden doğan talepler sistemin dışında, genel hükümlere göre çözülür.

## Satıştan önce konuşalım

Vekâletnamenizi ve ödeme planınızı satıştan önce birlikte gözden geçirmek isterseniz bize WhatsApp'tan yazabilirsiniz: +49 176 6122 1210.

Kaynak: [Ticaret Bakanlığı duyurusu, 30.11.2026](${ANNOUNCEMENT_URL}) · [Taşınmaz Satışlarında Güvenli Ödeme Sistemi Rehberi](${GUIDE_URL})

İlgili yazılar: [Tapu devir vekâletnamesi](/tr/blog/tapu-devir-vekaletnamesi-almanya) · [Almanya'dan Türkiye için vekâletname](/tr/blog/almanyadan-turkiye-vekaletname-rehberi) · [Türkiye'de gayrimenkul hakları](/tr/blog/gayrimenkul-haklari)

---

Bu makaleyi Almanca olarak da yayımladık: [Immobilie in der Türkei kaufen oder verkaufen](/de/blog/tuerkei-immobilie-sicheres-zahlungssystem-tapu)

> **Hukuki Bilgilendirme:** Bu yazı genel bilgilendirme amaçlıdır ve yalnızca Türk hukukuna ilişkindir; somut olayda hukuki danışmanlığın yerini tutmaz. Av. Hasan Doğru Ankara Barosu'na kayıtlıdır ve Rechtsanwaltskammer Karlsruhe üyesidir (§ 207 BRAO); Alman hukukuna ilişkin danışmanlık vermez. Uygulama yeni başladığı için ayrıntılar değişebilir.`,
  contentDE: `> **Rechtlicher Hinweis:** Dieser Artikel befasst sich ausschließlich mit dem türkischen Recht und dient der allgemeinen Information; er ersetzt keine Beratung im Einzelfall. Die Doğru Kanzlei berät gemäß § 207 BRAO ausschließlich im türkischen Recht.

## Das Wichtigste in Kürze

- Seit dem 1. Dezember 2026 kann der Kaufpreis für eine Immobilie in der Türkei auf einem Sperrkonto liegen, bis das Eigentum im Grundbuch umgeschrieben ist.
- Die Nutzung ist derzeit freiwillig. Ab wann sie Pflicht wird, ist noch nicht bekannt gegeben.
- Der Käufer muss von einem eigenen Konto bei einer türkischen Bank zahlen.
- Beim Verkauf mit Vollmacht steht schon im Antrag, auf welches Konto der Kaufpreis fließt.

Wer in Deutschland lebt und in der Türkei eine Wohnung verkauft oder kauft, kennt die Szene: Im Flur des Grundbuchamts (Tapu Müdürlüğü) wird per Handy überwiesen. Der Verkäufer unterschreibt erst, wenn das Geld da ist, der Käufer überweist erst, wenn unterschrieben wird. Seit dem 1. Dezember 2026 gibt es dafür einen offiziellen Weg: das „Güvenli Ödeme Sistemi“, das sichere Zahlungssystem.

## Was hat sich geändert?

Das türkische Handelsministerium hat die Verordnung über den Immobilienhandel (Taşınmaz Ticareti Hakkında Yönetmelik) um einen Zusatzartikel ergänzt. Wird der Kaufpreis bar, per Überweisung oder per EFT gezahlt, läuft er über ein Zahlungssystem, das Eigentum und Geld gleichzeitig den Besitzer wechseln lässt. Die Regel gilt nicht nur für Maklerunternehmen, sondern auch für Privatpersonen, die ihre eigene Immobilie verkaufen.

Das System ist am 1. Dezember 2026 gestartet. [Nach Mitteilung des Ministeriums](${ANNOUNCEMENT_URL}) ist die Nutzung in der ersten Phase freiwillig. Die Verordnung erlaubt dem Ministerium, den Beginn der Pflicht um höchstens drei Monate hinauszuschieben; ein Datum ist zum Stand dieses Beitrags nicht veröffentlicht.

Heute müssen Sie das System also nicht nutzen, Sie können es aber. Liegt Ihr Termin in den nächsten Monaten, fragen Sie vorher beim zuständigen Grundbuchamt nach, welche Regel am Tag der Umschreibung gilt.

## So läuft die Zahlung ab

- Der Verkäufer stellt den Verkaufsantrag über das Online-Portal Web Tapu. Er gibt die Immobilie, den Kaufpreis sowie Namen, Ausweis- oder Steuernummer und Mobilnummer des Käufers an.
- Das Portal fragt, ob das sichere Zahlungssystem genutzt werden soll. Stimmt der Verkäufer zu, wählt er die Bank, die das Sammelkonto führt, und trägt den Betrag und die IBAN ein, auf die der Kaufpreis ausgezahlt wird. Bei mehreren Verkäufern werden IBAN und Betrag für jeden einzeln erfasst.
- Die Generaldirektion für Grundbuch und Kataster erzeugt eine Referenznummer und schickt sie per SMS an Käufer und Verkäufer.
- Der Käufer gibt die Nummer im Online- oder Mobile-Banking seiner Bank unter „Taşınmaz Güvenli Ödeme“ ein, prüft die Angaben zur Immobilie und überweist den Betrag auf das Sammelkonto.
- Das Geld bleibt gesperrt, bis die Umschreibung abgeschlossen ist. Das Grundbuchamt schließt den Verkauf nicht ab, bevor es die Sperre sieht.
- Unmittelbar nach der Umschreibung geht der Betrag auf das angegebene Konto des Verkäufers.
- Wird der Verkauf vor der Umschreibung abgebrochen, erhält der Käufer sein Geld zurück.

| Thema | Regel |
|---|---|
| Antrag | Nur über Web Tapu; in der Bankfiliale lässt sich das Verfahren nicht starten |
| Banken, die das Sammelkonto führen | Ziraat Bankası, VakıfBank, Halkbank |
| Banken, über die der Käufer zahlen kann | Ziraat Bankası, VakıfBank, Halkbank, Albaraka Türk, İş Bankası, Yapı Kredi, Burgan Bank, QNB Bank, TEB, Vakıf Katılım |
| Konto, von dem gezahlt wird | Eigenes Konto des Käufers; der Betrag kann in einer Summe oder in Teilbeträgen überwiesen werden |
| Nutzungsentgelt | 600 TL; wird vom Auszahlungsbetrag des Verkäufers abgezogen, bei mehreren Verkäufern zu gleichen Teilen |
| Kauf mit Kredit | Der Kreditbetrag läuft nicht über das System, nur der Eigenanteil |
| Rückzahlung bei Abbruch | An den Käufer; bei Abbruch nach Dienstschluss bis 10.00 Uhr am nächsten Werktag |

Das Ministerium hat angekündigt, dass weitere Banken hinzukommen. Die Liste gibt den Stand dieses Beitrags wieder.

## Wenn Sie aus Deutschland verkaufen

### Auf welches Konto fließt das Geld?

Beim Verkauf mit Vollmacht landete der Kaufpreis bisher oft auf dem Konto des Bevollmächtigten und wurde von dort nach Deutschland weitergeleitet. Ein typischer Fall: Ein Verwandter in der Türkei verkauft als Bevollmächtigter die Wohnung, das Geld geht auf sein Konto, und bis es beim Eigentümer ankommt, vergehen Monate. Viele Streitigkeiten entstehen genau an dieser Stelle.

Im neuen System steht die IBAN im Antrag, und das Geld fließt mit der Umschreibung dorthin. Meine Empfehlung: Lassen Sie den Kaufpreis auf ein Konto auszahlen, das in der Türkei auf Ihren eigenen Namen läuft. Haben Sie kein solches Konto, eröffnen Sie es vor dem Verkauf.

Der Leitfaden des Ministeriums spricht von den „IBAN der Verkäufer“. Ob das Konto einer anderen Person eingetragen werden kann, ist offen. Planen Sie nicht damit, dass das Geld über das Konto des Bevollmächtigten läuft.

### Was gehört in die Vollmacht?

Die Befugnis zu verkaufen und die Befugnis, den Kaufpreis entgegenzunehmen, sind zweierlei. Soll der Bevollmächtigte das Geld nicht selbst erhalten, kann in der Vollmacht stehen, dass der Kaufpreis nur auf das von Ihnen benannte Konto gezahlt wird.

Ob der Bevollmächtigte den Antrag über Web Tapu stellen kann, sagt der Leitfaden nicht. Ich empfehle deshalb zweierlei: die Befugnis für Web Tapu und das Zahlungssystem ausdrücklich in die Vollmacht aufzunehmen und vor dem Termin beim Grundbuchamt nachzufragen. Welche Form eine Tapu-Vollmacht haben muss, lesen Sie [in diesem Beitrag](/de/blog/tapu-vollmacht-immobilie-tuerkei-uebertragung).

## Wenn Sie aus Deutschland kaufen

- **Sie brauchen ein eigenes Konto in der Türkei.** Gezahlt wird von Ihrem Konto bei einer der zehn angeschlossenen Banken. Eine direkte Zahlung von einem deutschen Konto auf das Sammelkonto sieht der Leitfaden nicht vor.
- **Bringen Sie das Geld rechtzeitig in die Türkei.** Die Laufzeit der Auslandsüberweisung und das Tageslimit Ihrer Bank können den Termin verzögern. Klären Sie beides vorher mit der Bank.
- **Niemand kann für Sie zahlen.** Das Geld muss von einem Konto des Käufers kommen. Eine Überweisung vom Konto des Ehepartners oder der Eltern erfüllt diese Bedingung nicht.
- **Die Referenznummer kommt per SMS.** Ob sie auch an ausländische Mobilnummern geht, sagt der Leitfaden nicht. Klären Sie mit dem Verkäufer, welche Nummer im Antrag steht.
- **Die Anzahlung ist ein eigenes Thema.** Der Leitfaden erwähnt sie nicht. Zahlen Sie eine Anzahlung nie bar, sondern per Überweisung mit Verwendungszweck und gegen schriftlichen Beleg.

Sind Sie nicht türkischer Staatsangehöriger, gelten zusätzlich die besonderen Voraussetzungen für den Immobilienerwerb durch Ausländer. Das Zahlungssystem ersetzt sie nicht.

## Was das System nicht löst

Das sichere Zahlungssystem schließt genau ein Risiko: Das Geld ist weg, aber das Eigentum kommt nicht, oder umgekehrt. Alles andere bleibt.

- **Belastungen der Immobilie.** Ob Pfändungen, Hypotheken oder Vormerkungen eingetragen sind, prüft das System nicht. Sehen Sie vor der Unterschrift den aktuellen Grundbuchauszug ein.
- **Der angegebene Kaufpreis.** Im Antrag stehen der Gesamtkaufpreis und der Betrag, der über das System läuft, getrennt. Wer im Grundbuch weniger angibt, als tatsächlich gezahlt wird, geht in der Türkei Gebühren- und Steuerrisiken ein.
- **Streit vor dem Verkauf.** Rückzahlung einer Anzahlung, Rücktritt und Ansprüche aus einem Kaufvorvertrag liegen außerhalb des Systems und richten sich nach den allgemeinen Vorschriften.

## Vor dem Verkauf sprechen

Wenn Sie Ihre Vollmacht und den Zahlungsweg vor dem Termin mit mir durchgehen möchten, schreiben Sie mir per WhatsApp: +49 176 6122 1210.

Quellen: [Mitteilung des Handelsministeriums vom 30.11.2026](${ANNOUNCEMENT_URL}) · [Leitfaden zum Güvenli Ödeme Sistemi](${GUIDE_URL})

Weitere Beiträge: [Tapu-Vollmacht](/de/blog/tapu-vollmacht-immobilie-tuerkei-uebertragung) · [Vollmacht für die Türkei](/de/blog/vollmacht-fuer-die-tuerkei-leitfaden) · [Vollmacht & Apostille](/de/leistungen/vollmacht-apostille) · [Immobilienrecht Türkei](/de/leistungen/immobilienrecht)

---

Diesen Beitrag gibt es auch auf Türkisch: [Tapuda Güvenli Ödeme Sistemi](/tr/blog/tapuda-guvenli-odeme-sistemi-almanyadan-satis)

> **Rechtlicher Hinweis:** Dieser Beitrag dient der allgemeinen Information und betrifft ausschließlich türkisches Recht; er ersetzt keine Beratung im Einzelfall. Avukat Hasan Doğru (Türkei) ist bei der Anwaltskammer Ankara zugelassen und Mitglied der Rechtsanwaltskammer Karlsruhe (§ 207 BRAO). Eine Beratung zum deutschen Recht erfolgt nicht. Das Verfahren ist neu; Einzelheiten können sich ändern.`,
  contentEN: "",
  faqTR: [
    { question: "Güvenli Ödeme Sistemi zorunlu mu?", answer: "Bu yazının tarihinde hayır. Sistem 1 Aralık 2026'da isteğe bağlı olarak açıldı. Yönetmelik zorunluluğu öngörüyor; başlangıç tarihi Bakanlık tarafından ayrıca duyurulacak." },
    { question: "Ücreti ne kadar ve kim öder?", answer: "Kullanım bedeli 600 TL'dir ve satıcıya aktarılan tutardan kesilir. Birden fazla satıcı varsa aralarında eşit bölünür." },
    { question: "Parayı Almanya'daki hesabımdan gönderebilir miyim?", answer: "Rehberdeki akışa göre ödeme, sisteme bağlı bankalardan birindeki alıcıya ait hesaptan yapılır. Paranın önce Türkiye'deki hesabınıza gelmesi gerekir." },
    { question: "Vekilim parayı kendi hesabına alabilir mi?", answer: "Paranın gideceği IBAN başvuruda yazılır. Bedelin sizin hesabınıza gitmesini istiyorsanız bunu hem vekâletnameye hem başvuruya açıkça yazdırın." },
    { question: "Kredi kullanıyorsam ne olur?", answer: "Bankanın veya finansman şirketinin kullandırdığı kredi tutarı sisteme girmez. Kendi cebinizden ödediğiniz kısım girer." },
    { question: "Satış son anda iptal olursa param ne olur?", answer: "Tapuda devir gerçekleşmeden iptal edilen işlemde havuz hesabındaki tutar alıcıya iade edilir. Mesai bittikten sonraki iptallerde iade ertesi iş günü saat 10.00'a kadar yapılır." },
    { question: "Bağışta veya miras intikalinde sistem kullanılır mı?", answer: "Sistem satış bedelinin ödenmesi için kuruldu. Bedelsiz devirlerde ödenecek bir satış bedeli yoktur." },
  ],
  faqDE: [
    { question: "Ist das sichere Zahlungssystem Pflicht?", answer: "Zum Stand dieses Beitrags nein. Es ist am 1. Dezember 2026 freiwillig gestartet. Die Verordnung sieht die Pflicht vor; den Beginn gibt das Ministerium gesondert bekannt." },
    { question: "Was kostet es, und wer zahlt?", answer: "Das Nutzungsentgelt beträgt 600 TL und wird vom Auszahlungsbetrag des Verkäufers abgezogen. Mehrere Verkäufer tragen es zu gleichen Teilen." },
    { question: "Kann ich von meinem deutschen Konto zahlen?", answer: "Nach dem Leitfaden wird von einem eigenen Konto des Käufers bei einer angeschlossenen türkischen Bank gezahlt. Das Geld muss also zuerst auf Ihrem Konto in der Türkei sein." },
    { question: "Kann mein Bevollmächtigter den Kaufpreis auf sein Konto erhalten?", answer: "Die IBAN für die Auszahlung steht im Antrag. Soll das Geld auf Ihr Konto gehen, lassen Sie das ausdrücklich in die Vollmacht und in den Antrag schreiben." },
    { question: "Was gilt, wenn ich mit Kredit kaufe?", answer: "Der Betrag, den die Bank oder ein Finanzierungsunternehmen als Kredit auszahlt, läuft nicht über das System. Erfasst wird nur Ihr Eigenanteil." },
    { question: "Was passiert mit meinem Geld, wenn der Verkauf im letzten Moment platzt?", answer: "Wird das Verfahren vor der Umschreibung abgebrochen, geht der Betrag vom Sammelkonto an den Käufer zurück. Bei Abbruch nach Dienstschluss erfolgt die Rückzahlung bis 10.00 Uhr am nächsten Werktag." },
    { question: "Gilt das System auch bei Schenkung oder Erbfolge?", answer: "Das System ist für die Zahlung eines Kaufpreises eingerichtet. Bei unentgeltlichen Übertragungen gibt es keinen Kaufpreis, der zu zahlen wäre." },
  ],
};
