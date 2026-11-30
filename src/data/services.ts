export type Service = {
  slug: string;
  title: string;
  summary: string;
  metaDescription: string;
  heading: string;
  intro: string;
  scopeHeading: string;
  scope: string[];
  approachHeading: string;
  approach: { title: string; description: string }[];
  outcomeHeading: string;
  outcome: string;
  inquiryLabel: string;
};

export const services: Service[] = [
  {
    slug: "web-gelistirme",
    title: "Web Sitesi Geliştirme",
    summary: "Kurumsal siteler, e-ticaret ve ürün katalogları.",
    metaDescription:
      "İşletmenizin hedeflerine göre kurumsal web sitesi, e-ticaret sitesi ve ürün kataloğu geliştirme hizmeti.",
    heading: "İşinizi doğru anlatan web siteleri",
    intro:
      "Web siteniz, müşterilerinizin markanızla kurduğu ilk temaslardan biri. İhtiyacınıza uygun bilgi mimarisi, kolay anlaşılır içerik ve farklı ekranlarda rahat kullanılan bir deneyim tasarlayıp geliştiriyorum.",
    scopeHeading: "Web projeniz neleri kapsayabilir?",
    scope: [
      "Kurumsal tanıtım ve hizmet sayfaları",
      "Ürün kataloğu ve e-ticaret deneyimleri",
      "Mobil, tablet ve masaüstüne uyumlu arayüzler",
      "Arama motorlarının anlayabileceği sayfa yapısı ve temel teknik SEO",
    ],
    approachHeading: "İhtiyaçtan yayına",
    approach: [
      { title: "İhtiyacı netleştirme", description: "Hedef kitlenizi, içeriklerinizi ve sitenin çözmesi gereken işi birlikte belirleriz." },
      { title: "Tasarım ve geliştirme", description: "Sayfa yapısını oluşturur, arayüzü geliştirir ve içeriklerinize göre düzenlerim." },
      { title: "Kontrol ve teslim", description: "Farklı ekranlarda temel kullanım kontrollerini yapar, yayına hazırlık adımlarını netleştiririz." },
    ],
    outcomeHeading: "Size uygun kapsam",
    outcome:
      "Mevcut içeriklerinizi yenilemekten yeni bir web deneyimi oluşturmaya kadar, kapsamı ihtiyacınıza ve önceliklerinize göre birlikte belirleriz.",
    inquiryLabel: "Kurumsal web sitesi",
  },
  {
    slug: "otomasyon",
    title: "İş Süreçleri Otomasyonu",
    summary: "Tekrarlayan işleri otomatikleştiren çözümler.",
    metaDescription:
      "Tekrarlayan iş adımlarını azaltan, araçlar arasında veri aktarımını ve bildirimleri düzenleyen işletme otomasyonları.",
    heading: "Tekrarlayan işlere daha akıcı bir yol",
    intro:
      "Elle yürütülen ve sık tekrarlanan işler zaman kaybettirebilir. Sürecin bugünkü adımlarını inceleyip gereksiz tekrarları azaltan, kullandığınız araçlarla uyumlu otomasyonlar geliştiriyorum.",
    scopeHeading: "Otomasyon neleri kapsayabilir?",
    scope: [
      "Form, tablo ve uygulamalar arasında veri aktarımı",
      "Düzenli bildirim ve hatırlatma akışları",
      "Tekrarlayan dosya ve kayıt işlemleri",
      "İş akışını izlemeyi kolaylaştıran durum ve raporlamalar",
    ],
    approachHeading: "Süreci birlikte sadeleştirelim",
    approach: [
      { title: "Akışı haritalama", description: "İşin kimler ve hangi araçlar arasında ilerlediğini, tekrarların nerede oluştuğunu çıkarırız." },
      { title: "Uygun çözümü seçme", description: "Otomasyona uygun adımları ve ihtiyaç duyulan entegrasyonları belirleriz." },
      { title: "Kontrollü devreye alma", description: "İstisna durumlarını ve hata bildirimlerini ele alır, akışı kullanıma hazırlarız." },
    ],
    outcomeHeading: "Kontrol sizde kalır",
    outcome:
      "Otomasyonun kapsamı mevcut araçlarınıza, veri akışınıza ve süreçte gerekli insan kontrolüne göre şekillenir.",
    inquiryLabel: "İşletme otomasyonu",
  },
  {
    slug: "mobil-uygulama",
    title: "Mobil Uygulama",
    summary: "iOS ve Android uygulamaları.",
    metaDescription:
      "iOS ve Android için mobil uygulama geliştirme: kullanıcı akışları, uygulama arayüzleri ve servis entegrasyonları.",
    heading: "Kullanıcılarınızın yanında çalışan mobil deneyimler",
    intro:
      "Mobil uygulama fikrinizi kullanıcıların günlük ihtiyaçlarına göre şekillendiriyorum. İlk sürümde hangi akışların gerekli olduğunu netleştirerek iOS ve Android için tutarlı, anlaşılır bir deneyim oluşturuyoruz.",
    scopeHeading: "Uygulamanız için birlikte planlayabiliriz",
    scope: [
      "Ürün fikrini ve temel kullanıcı akışlarını tanımlama",
      "iOS ve Android ekranlarının tasarımı ve geliştirilmesi",
      "Gerekli API ve servislerle entegrasyon",
      "Form, hata ve boş durumlar gibi günlük kullanım ayrıntıları",
    ],
    approachHeading: "Önce temel deneyim",
    approach: [
      { title: "Kullanıcı akışları", description: "Uygulamanın kimin için olduğunu ve ilk sürümün hangi ihtiyacı çözeceğini belirleriz." },
      { title: "Arayüz ve geliştirme", description: "Öncelikli ekranları ve uygulama davranışlarını seçilen teknik kapsama göre oluştururum." },
      { title: "Cihaz kontrolleri", description: "Temel akışları hedeflenen cihaz ve ekran ölçülerinde gözden geçirir, teslim planını tamamlarız." },
    ],
    outcomeHeading: "İlk sürümü gerçekçi tutun",
    outcome:
      "Özellikleri önceliklendirerek fikrinizi parçalara ayırabilir, ilk sürüme ve sonraki geliştirmelere uygun bir yol belirleyebiliriz.",
    inquiryLabel: "Mobil uygulama",
  },
  {
    slug: "ozel-yazilim",
    title: "Özel İşletme Yazılımları",
    summary: "CRM, takip sistemleri ve yönetim panelleri.",
    metaDescription:
      "İşletmenizin kendine özgü süreçleri için CRM, takip sistemi ve yönetim paneli geliştirme.",
    heading: "İşletmenizin çalışma biçimine uyan yazılımlar",
    intro:
      "Hazır araçlar iş akışınıza tam uymadığında özel yazılım ihtiyacı doğabilir. Günlük operasyonlarınızı ve kullanıcı rollerini anlayıp ihtiyacınıza göre CRM, takip sistemi veya yönetim paneli tasarlıyorum.",
    scopeHeading: "Özel yazılım neleri kapsayabilir?",
    scope: [
      "Müşteri ve talep takibi için CRM çözümleri",
      "İş, başvuru, envanter veya sipariş takip sistemleri",
      "Operasyonları yöneten web tabanlı paneller",
      "Mevcut servisler ve veri kaynaklarıyla entegrasyon",
    ],
    approachHeading: "Gerçek iş akışına göre geliştirme",
    approach: [
      { title: "Rol ve ihtiyaçlar", description: "Sistemi kullanacak kişileri, erişecekleri bilgileri ve iş adımlarını tanımlarız." },
      { title: "Kapsam ve prototip", description: "Öncelikli ekranları ve temel veri yapısını geliştirilebilir bir kapsama dönüştürürüz." },
      { title: "Geliştirme ve gözden geçirme", description: "Ana akışları oluşturur, kullanıcı geri bildirimlerine göre teslim kapsamını netleştiririz." },
    ],
    outcomeHeading: "Dağınık işleri tek yerde görün",
    outcome:
      "İhtiyaç duyulan kayıtları ve işlem adımlarını tek bir akışta toplamak, ekip içi takibi daha anlaşılır hale getirebilir.",
    inquiryLabel: "Özel yazılım",
  },
  {
    slug: "yapay-zeka",
    title: "Yapay Zekâ Entegrasyonu",
    summary: "AI asistanları ve akıllı iş akışları.",
    metaDescription:
      "Mevcut uygulamalara yapay zekâ asistanları ve akıllı iş akışları ekleme; kullanım senaryosu ve entegrasyon planı.",
    heading: "Yapay zekâyı iş akışınızın parçası yapın",
    intro:
      "Yapay zekâ entegrasyonunda ilk adım, gerçekten fayda sağlayacak kullanım alanını seçmek. Mevcut sürecinizi inceleyip bir asistanın veya akıllı iş akışının nerede yardımcı olabileceğini belirliyoruz.",
    scopeHeading: "Hangi senaryolar değerlendirilebilir?",
    scope: [
      "Sık sorulan konular için AI destekli asistanlar",
      "Metinleri özetleme, sınıflandırma veya taslak oluşturma",
      "Mevcut yazılım ve iş akışlarına model entegrasyonu",
      "İnsan kontrolü ve hata durumları için uygun adımlar",
    ],
    approachHeading: "Küçük ve ölçülebilir bir başlangıç",
    approach: [
      { title: "Kullanım alanını seçme", description: "Tekrarlanan bir ihtiyacı ve yapay zekânın hangi sınırlar içinde kullanılacağını belirleriz." },
      { title: "Veri ve entegrasyon", description: "Kaynakları, erişim sınırlarını ve gerekli uygulama bağlantılarını inceleriz." },
      { title: "Kontrol ve iyileştirme", description: "Örnek çıktıları gözden geçirir, kullanıcı onayı ve hata senaryolarını çözüme dahil ederiz." },
    ],
    outcomeHeading: "Doğru görevde doğru araç",
    outcome:
      "Her süreç yapay zekâya uygun olmayabilir. Kullanım senaryosunu, veri hassasiyetini ve insan kontrolünü birlikte değerlendiririz.",
    inquiryLabel: "Yapay zekâ entegrasyonu",
  },
  {
    slug: "yazilim-testi",
    title: "Yazılım Testi ve Kalite",
    summary: "Fonksiyonel testler ve test otomasyonu.",
    metaDescription:
      "Web ve mobil ürünler için fonksiyonel test, API testi ve sürdürülebilir test otomasyonu çalışmaları.",
    heading: "Yazılımınızın kalitesini güvenle geliştirin",
    intro:
      "Bir özelliğin beklenen şekilde çalıştığını doğrulamak, sorunları kullanıcıya ulaşmadan bulmaya yardımcı olur. Ürününüzün risklerine göre fonksiyonel kontroller, API testleri veya otomasyon kapsamı planlıyorum.",
    scopeHeading: "Kalite çalışmalarının kapsamı",
    scope: [
      "Kullanıcı akışları için fonksiyonel test senaryoları",
      "Servis davranışlarını inceleyen API testleri",
      "Tekrarlanan kontroller için test otomasyonu",
      "Bulunan sorunları yeniden üretmeye yardımcı açık raporlar",
    ],
    approachHeading: "Riskten kontrole",
    approach: [
      { title: "Ürünü ve riski anlama", description: "Kullanıcı akışlarını, değişiklik alanlarını ve kritik senaryoları belirleriz." },
      { title: "Kontrol tasarımı", description: "Manuel veya otomatik yürütülecek kontrolleri ve gerekli test verisini planlarız." },
      { title: "Sonuçları paylaşma", description: "Gözlemleri anlaşılır, tekrarlanabilir adımlarla kaydeder ve öncelikleri birlikte değerlendiririz." },
    ],
    outcomeHeading: "Ekibinize uygun test yaklaşımı",
    outcome:
      "Otomasyon her kontrol için doğru seçenek değildir. Sık tekrarlanan ve istikrarlı akışlar önceliklendirilerek bakım yükü dengelenir.",
    inquiryLabel: "Yazılım testi ve kalite",
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);
