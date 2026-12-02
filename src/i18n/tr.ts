import type { Dictionary } from "./en";

const tr: Dictionary = {
  meta: {
    homeTitle: "Errant Ant: okuyarak dil öğrenin",
    homeDescription: "Dil öğrenenler için bir okuyucu: karşılaştığınız her kelimeyi sayar ve onunla karşılaştığınız cümleleri saklar.",
    privacyTitle: "Gizlilik politikası · Errant Ant",
    privacyDescription: "Errant Ant uygulamasının gizlilik politikası.",
    socialAlt: "Errant Ant: Okuyarak dil öğrenin; bir kütüphane masasında açık duran bir kitabın resmi üzerinde"
  },
  nav: {
    home: "Errant Ant ana sayfası",
    tryPage: "Bir sayfa deneyin",
    features: "Özellikler",
    languages: "Diller",
    privacy: "Gizlilik",
    getOnSteam: "Steam’de edinin",
    language: "Dil"
  },
  store: {
    getItOn: "Hemen edinin",
    demo: "Ücretsiz demoyu deneyin",
    microsoftAlt: "Microsoft Store’dan indirin",
    platforms: "Steam’de Windows, macOS ve Linux · Microsoft Store’da Windows"
  },
  hero: {
    eyebrow: "Dil öğrenenler için bir okuyucu",
    tagline: "Okuyarak dil öğrenin.",
    lede: "Öğrendiğiniz dilde kendi kitaplarınızı okuyun. Errant Ant karşılaştığınız ve baktığınız her kelimeyi sayar, her birini gerçekte ne kadar iyi bildiğinize göre renklendirir. Bilgi kartı yok, tutulacak puan yok."
  },
  try: {
    eyebrow: "Bir sayfa deneyin",
    title: "Okurken neyi bildiğinizi görün.",
    intro: "Hâlâ öğrenmeniz gereken kelimeler öne çıkar; bildikleriniz silikleşir. Renkli bir kelimeye tıklayıp Kelime panelini açın, ardından bilip bilmediğinizi söyleyin.",
    tabsLabel: "Kitabın dili",
    countedAs: "{0} olarak sayıldı",
    howDidYouDo: "Nasıl gitti?"
  },
  app: {
    knownOf: "bilinen · {1} içinde {0}",
    meaning: "Anlam",
    metIn: "Geçtiği yerler",
    didNotKnowIt: "Bilmiyordum",
    knewIt: "Biliyordum",
    mastered: "Öğrenildi"
  },
  loop: {
    eyebrow: "Nasıl çalışır",
    title: "Kendi kendini sürdüren öğrenme.",
    intro: "Hazırlanacak deste yok, puan verilecek düğme yok. Okumanın kendisi alıştırmadır; skoru Errant Ant tutar.",
    steps: [
      { title: "Okuyun", text: "Kendi EPUB, PDF, TXT ya da Markdown kitabınızı veya Gutenberg Projesi’nden ücretsiz bir kitap açın. Sayfayı çevirin; üzerindeki her kelime karşılaşılmış sayılır." },
      { title: "Bakın", text: "Kelime panelini açmak için bir kelimeye tıklayın ya da bir ifadenin üzerinden sürükleyin: kendi anlamınız, çevrimdışı sözlükler, bir çeviri ve onunla karşılaştığınız her cümle." },
      { title: "Silikleşmesini izleyin", text: "Yardım almadan anladığınız kelimeler rengini kaybeder. Hâlâ ihtiyaç duyduklarınız öne çıkar; böylece bir sonraki sayfa nereye bakacağınızı gösterir." }
    ]
  },
  features: {
    eyebrow: "Özellikler",
    title: "Okuyanlar için yapıldı.",
    items: {
      start: {
        eyebrow: "Başlangıç sayfası",
        title: "Size ait bir masa.",
        text: "Okuduğunuz kitap, öğrendiğiniz kelimeler ve oluşturduğunuz panolar, resimli bir sayfada kutucuklar olarak. Önemli olanı sabitleyin, dilediğiniz gibi yerleştirin.",
        alt: "Errant Ant başlangıç sayfası: bir resmin üzerinde kitaplar, kelimeler ve panolar için kutucuklar"
      },
      reader: {
        eyebrow: "Okuyucu ve Kelime paneli",
        title: "Sade sayfalar ve her kelime için bir panel.",
        text: "Seçtiğiniz yazı tipi, boyut ve aralıkla sayfa sayfa okuma. Bir kelimeye tıklayın: onu ne kadar iyi bildiğiniz, kendi anlamınız, kendi dilinde ve İngilizce sözlükler ve onunla karşılaştığınız cümleler.",
        alt: "Errant Ant okuyucusunda açık bir kitap; renkli kelimeler ve yanında Kelime paneli"
      },
      translate: {
        eyebrow: "Çevir",
        title: "Sizinle kalan çeviri.",
        text: "Çevrimdışı çeviri paketleri bilgisayarınızda çalışır. Kendi yapay zekânızı bağlayın; kelimeler cümlede kullanıldıkları anlamıyla çevrilsin. Mac’te bir kısayolla herhangi bir uygulamadaki metne bakın.",
        alt: "Errant Ant Çevir paneli: bir cümle ve çevirisi"
      },
      vocabulary: {
        eyebrow: "Kelimeler ve İfadeler",
        title: "Karşılaştığınız her şey, düzenli bir şekilde.",
        text: "Her kelime ve ifade sayılarıyla birlikte; ne kadar iyi bildiğinize, ne zaman eklediğinize ya da en son ne zaman baktığınıza göre sıralanır. Kendi listelerinizi metinden, CSV ya da TSV’den aktarın.",
        alt: "Her kelimenin ne kadar iyi bilindiğini gösteren Kelimeler sayfası"
      },
      map: {
        eyebrow: "Harita",
        title: "Kelimelerin bağlantıları için panolar.",
        text: "Kelimeleri, notları, resimleri ve kalem çizgilerini katmanlar hâlinde sonsuz panolara yerleştirin, ilişkili kelimeleri birbirine bağlayın ve bir panoyu dosya olarak paylaşın.",
        alt: "Kökleri etrafında birbirine bağlanmış kelimelerle bir Harita panosu"
      }
    },
    extras: [
      { title: "Çevrimdışı sözlükler", text: "Her dilde ve İngilizce Vikisözlük, Open English WordNet, JMdict ve CC-CEDICT; açtığınızda indirilir." },
      { title: "İsterseniz kendi yapay zekânız", text: "Bağlama göre çevirmek, seviyenize uygun okuma metinleri oluşturmak ve doğal sesler dinlemek için OpenAI, Anthropic, OpenRouter, Gemini, DeepSeek, Groq ya da yerel bir sunucu bağlayın." },
      { title: "Kendi koşullarınızla eşitleme", text: "Seçtiğiniz bir WebDAV sunucusu üzerinden kitaplığınızı bilgisayarlar arasında eşit tutun. Bizde hesap açmanız gerekmez." },
      { title: "Hesap yok, reklam yok", text: "Kitaplarınız ve öğrendikleriniz bilgisayarınızda kalır. Kaydolacak bir şey yok, sizi izleyen bir şey yok." }
    ]
  },
  languages: {
    eyebrow: "Diller",
    title: "{0} dilde okuyun. Hepsinde kullanın.",
    text: "Bu dillerden herhangi birindeki kitaplar, Çince ve Japonca dahil, kelime kelime sayılır ve uygulamanın kendisi de her birini konuşur."
  },
  getIt: {
    title: "Sıradaki kitabınız sizi bekliyor.",
    text: "Ücretsiz demoyla başlayın ya da tüm kitaplığınızı getirin."
  },
  footer: {
    tagline: "Okuyarak dil öğrenin.",
    steam: "Steam",
    microsoft: "Microsoft Store",
    privacy: "Gizlilik politikası",
    contact: "İletişim"
  },
  privacy: {
    eyebrow: "Errant Ant",
    title: "Gizlilik politikası",
    effective: "Yürürlük tarihi: 2 Aralık 2026",
    englishPrevails: "Bu bir çeviridir. İngilizce sürümden farklı olması durumunda İngilizce sürüm geçerlidir.",
    promiseTitle: "Kişisel veri toplamıyoruz.",
    promiseText: "Errant Ant hesap gerektirmez; analiz, reklam, izleme ya da çökme raporlama içermez. Tek sunucumuz ücretsiz yapay zekâ çevirisinin sunucusudur; yalnızca çevirmesini istediğiniz kelimeleri alır ve sizi tanımlayan hiçbir şey saklamaz.",
    sections: [
      {
        title: "Cihazınızda saklanan veriler",
        paragraphs: [
          "Kitaplarınız, okuma ilerlemeniz, kelimeleriniz, notlarınız, panolarınız ve girdiğiniz API anahtarları dahil ayarlarınız cihazınızda saklanır. Bize gönderilmez. Sözlük aramaları ve çevrimdışı çeviriler cihazınızda çalışır."
        ]
      },
      {
        title: "Kullanmayı seçtiğiniz internet özellikleri",
        paragraphs: ["Errant Ant internete yalnızca buna ihtiyaç duyan bir özelliği kullandığınızda bağlanır:"],
        items: [
          "**Gutenberg Projesi** ve yansıları, kataloğuna göz attığınızda veya bir kitap indirdiğinizde.",
          "**GitHub**, bir sözlük veya çeviri paketi indirdiğinizde.",
          "**Ücretsiz yapay zekâ çevirisi** (Steam sürümleri). Kendi yapay zekâ bağlantınız olmadan bir kelimeyi veya kısa bir ifadeyi çevirdiğinizde kelime ve iki dili, hiçbir zaman cümlesi değil, uygulamanın Steam’den geldiğini gösteren bir Steam biletiyle birlikte Cloudflare üzerindeki çeviri sunucumuza gönderilir. Sunucu bileti Valve ile iletişime geçmeden kendisi doğrular ve atar, ardından kelimelerden ve çevirilerinden oluşan ortak bir depodan yanıt verir ya da isteği yalnızca veri saklamayan yapay zekâ sağlayıcılarına gönderen OpenRouter’a sorar. Ne bileti ne Steam kimliğinizi ne de IP adresinizi depolarız; Cloudflare, her istekte olduğu gibi IP adresinizi görür ve bunu yalnızca bir adresin ne sıklıkla soru sorabileceğini sınırlamak için kullanır. Bunu Ayarlar → Çeviri yoluyla kapatabilirsiniz.",
          "**Bağladığınız yapay zekâ hizmetleri.** OpenAI, Anthropic, OpenRouter, Google Gemini, DeepSeek, Groq veya uyumlu başka bir sunucu için kendi API anahtarınızı ekler ve Yapay zekâ ile çevir, Oluştur ya da doğal sesler gibi bir yapay zekâ özelliğini kullanırsanız, o özelliğin ihtiyaç duyduğu metin (örneğin bir kelime ve cümlesi, bir pasaj ya da konunuz) cihazınızdan doğrudan o sağlayıcıya, sizin hesabınız altında ve onun koşullarına tabi olarak gönderilir. Bilgisayarınızdaki Claude Code’u veya Codex’i bağlarsanız Errant Ant isteği o programa iletir, program da isteği kendi sağlayıcısına gönderir. Biz bunu hiçbir zaman almayız.",
          "**Eşitleme.** Bir WebDAV sunucusu eklerseniz kitaplığınız, seçtiğiniz ve denetlediğiniz o sunucuya kopyalanır ve oradan geri kopyalanır."
        ],
        after: "Bu hizmetler, IP adresiniz gibi her internet isteğinin taşıdığı bilgileri alır ve bunları kendi gizlilik politikalarına göre işler."
      },
      {
        title: "macOS’te sistem genelinde arama",
        paragraphs: [
          "Sistem genelinde aramayı açarsanız Errant Ant, seçtiğiniz metni veya belirlediğiniz ekran bölümünü yalnızca kısayoluna bastığınızda okur ve metni Apple’ın cihaz üzerinde çalışan Vision çerçevesiyle tanır. macOS, bunun için gereken Erişilebilirlik ve Ekran Kaydı izinlerini sizden ister. Okunan içerik, ardından yukarıda açıklandığı gibi bir yapay zekâ özelliği kullanmadığınız sürece cihazınızda kalır."
        ]
      },
      {
        title: "Satın almalar",
        paragraphs: [
          "Steam ve Microsoft Store, satın almaları ve indirmeleri kendi gizlilik politikalarına göre yürütür. Errant Ant onlardan hiçbir ödeme veya hesap bilgisi almaz."
        ]
      },
      {
        title: "Verilerinizi silme",
        paragraphs: [
          "Kitaplığınızı ve öğrenme verilerinizi istediğiniz zaman Ayarlar → Hakkında → Tüm verileri sıfırla yoluyla silebilir, ücretsiz yapay zekâ çevirisini Ayarlar → Çeviri yoluyla kapatabilir, API anahtarlarını ve eşitleme sunucularını Ayarlar’dan kaldırabilirsiniz. İndirilen sözlükler ve çeviri paketleri dahil her şeyi kaldırmak için Errant Ant’ı kaldırın ve veri klasörünü silin. Eklediğiniz bir eşitleme sunucusundaki kopyalar, siz silene kadar orada kalır."
        ]
      },
      {
        title: "Bu politikadaki değişiklikler",
        paragraphs: ["Bu politikayı güncelleyebiliriz. Değişiklikler bu sayfada yeni bir yürürlük tarihiyle yayımlanır."]
      }
    ],
    contactTitle: "Bize ulaşın",
    contactText: "Bu politika hakkındaki sorularınız için:"
  },
  meanings: {
    en: {
      universally: "herkesçe; her durumda",
      acknowledged: "doğru olarak kabul edilen",
      possession: "sahiplik; bir şeye sahip olma durumu",
      fortune: "servet, büyük miktarda para",
      "in want of": "-e ihtiyacı olan; -den yoksun",
      neighbourhood: "yaşanan yerin çevresi ve oradaki insanlar; mahalle",
      surrounding: "çevredeki, etraftaki",
      rightful: "hakkı olarak birine ait, meşru",
      property: "mülk; birinin sahip olduğu şey"
    },
    fr: {
      "évêque": "piskopos",
      vieillard: "yaşlı adam",
      environ: "yaklaşık (bir sayıyla)",
      occupait: "tutuyordu, işgal ediyordu (bir makamı)",
      "siège": "koltuk; burada piskoposluk makamı",
      quoique: "her ne kadar, -e rağmen",
      "en aucune manière": "hiçbir şekilde",
      bruits: "sesler; burada söylentiler",
      propos: "sözler, laflar",
      "diocèse": "piskoposluk bölgesi"
    },
    de: {
      unruhigen: "huzursuz, tedirgin",
      "träumen": "rüyalar",
      erwachte: "uyandı",
      ungeheueren: "korkunç, devasa",
      ungeziefer: "haşere",
      verwandelt: "dönüşmüş",
      panzerartig: "zırh gibi",
      "gewölbten": "kubbeli, kemerli",
      "bogenförmigen": "kemer biçimli"
    },
    ja: {
      "吾輩": "ben (eski ve kendini beğenmiş bir söyleyiş)",
      "名前": "ad, isim",
      "生れた": "doğdu",
      "とんと": "(olumsuzla) hiç, hiç de",
      "見当": "fikir, tahmin; 見当がつかぬ: hiçbir fikri olmamak",
      "薄暗い": "loş, karanlık",
      "記憶": "bellek, hafıza; 記憶している: hatırlamak"
    }
  }
};

export default tr;
