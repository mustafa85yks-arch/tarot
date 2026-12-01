// 22 Büyük Arkana kartı — Türkçe ad, anahtar kelimeler, düz ve ters anlam.
// Metinler bu proje için özgün yazıldı. Görseller: Rider-Waite 1909 (kamu malı).
const KARTLAR = [
  { no: 0, ad: "Deli", en: "The Fool",
    anahtar: "Yeni başlangıç · Cesaret · Özgürlük",
    duz: "Bilinmeyene adım atmanın tam zamanı. Plan yapmadan, merakla yola çıkmak sana iyi gelecek. Biraz saflık burada bir eksik değil, bir güç.",
    ters: "Düşünmeden atlamak üzeresin. Heyecan güzel ama ayağının altına bir bak; bu sefer biraz temkin işe yarar." },
  { no: 1, ad: "Büyücü", en: "The Magician",
    anahtar: "Yetenek · İrade · Harekete geçmek",
    duz: "İhtiyacın olan her şey elinin altında. Fikrini gerçeğe dönüştürmek için sadece başlaman gerekiyor.",
    ters: "Gücünü dağıtıyorsun ya da biri sana olduğundan farklı görünüyor. Sözlerle değil, işlerle karar ver." },
  { no: 2, ad: "Azize", en: "The High Priestess",
    anahtar: "Sezgi · Sır · İç ses",
    duz: "Cevap dışarıda değil, içinde. Acele etme; sessiz kalıp hislerine kulak verirsen yol kendiliğinden belirecek.",
    ters: "İç sesini bastırıyorsun ya da gizli bir şey gün yüzüne çıkmak üzere. Kendine dürüst ol." },
  { no: 3, ad: "İmparatoriçe", en: "The Empress",
    anahtar: "Bolluk · Şefkat · Üretkenlik",
    duz: "Ektiğin şeyler filizleniyor. Kendine ve sevdiklerine özen göstermek bereket getirecek.",
    ters: "Başkalarına verirken kendini unuttun. Biraz dinlen, kendini besle." },
  { no: 4, ad: "İmparator", en: "The Emperor",
    anahtar: "Düzen · Otorite · Sağlam zemin",
    duz: "Kuralları koyma ve kontrolü ele alma zamanı. Disiplin ve plan seni hedefe götürür.",
    ters: "Fazla katılık ya da birinin baskısı söz konusu. Kontrolü biraz gevşetmek rahatlatabilir." },
  { no: 5, ad: "Aziz", en: "The Hierophant",
    anahtar: "Gelenek · Öğretmen · Ortak değerler",
    duz: "Denenmiş yollar şu an işine yarar. Bilen birinden akıl almak ya da bir topluluğa katılmak iyi gelir.",
    ters: "Kalıpların dışına çıkma isteği var. Başkasının kuralı yerine kendi doğrunu aramaya başladın." },
  { no: 6, ad: "Aşıklar", en: "The Lovers",
    anahtar: "Aşk · Uyum · Önemli bir seçim",
    duz: "Kalbinle aklın aynı yönü gösteriyor. Güçlü bir bağ ya da değerlerine uygun bir seçim kapıda.",
    ters: "Bir ilişkide ya da kararda dengesizlik var. Gerçekten ne istediğini kendine sor." },
  { no: 7, ad: "Savaş Arabası", en: "The Chariot",
    anahtar: "Zafer · Kararlılık · İlerleme",
    duz: "Dizginler sende. Odaklanırsan önündeki engelleri aşıp hızla ilerleyeceksin.",
    ters: "Farklı yönlere çekiliyorsun ve yerinde sayıyorsun. Önce yönünü seç, sonra gaza bas." },
  { no: 8, ad: "Güç", en: "Strength",
    anahtar: "İç güç · Sabır · Yumuşak cesaret",
    duz: "Asıl güç bağırmakta değil, sakin kalmakta. Zor bir durumu şefkat ve sabırla yöneteceksin.",
    ters: "Kendine olan güvenin sarsılmış. Sandığından çok daha güçlüsün, bunu hatırla." },
  { no: 9, ad: "Ermiş", en: "The Hermit",
    anahtar: "İçe dönüş · Yalnızlık · Bilgelik",
    duz: "Kalabalıktan biraz uzaklaş. Kendinle baş başa kalınca aradığın cevap netleşecek.",
    ters: "Fazla içine kapandın. Biraz dışarı çık, insanlarla bağ kur." },
  { no: 10, ad: "Kader Çarkı", en: "Wheel of Fortune",
    anahtar: "Değişim · Şans · Döngü",
    duz: "Çark dönüyor ve bu sefer senin lehine. Beklenmedik bir fırsat ya da şanslı bir dönem geliyor.",
    ters: "İşler bir süre istediğin gibi gitmeyebilir. Unutma, çark dönmeye devam eder." },
  { no: 11, ad: "Adalet", en: "Justice",
    anahtar: "Denge · Dürüstlük · Sonuç",
    duz: "Ne ektiysen onu biçeceksin. Adil ve dürüst davranırsan sonuç senden yana olur.",
    ters: "Bir haksızlık ya da kendine karşı dürüst olmadığın bir konu var. Sorumluluğu üstlen." },
  { no: 12, ad: "Asılan Adam", en: "The Hanged Man",
    anahtar: "Bekleyiş · Teslimiyet · Farklı bakış",
    duz: "Şu an zorlamak işe yaramaz. Durup olaylara başka bir açıdan bakınca her şey değişecek.",
    ters: "Gereksiz yere bekliyorsun ya da boşuna fedakârlık yapıyorsun. Harekete geçme vakti." },
  { no: 13, ad: "Ölüm", en: "Death",
    anahtar: "Son · Dönüşüm · Yeni sayfa",
    duz: "Korkma, bu kart gerçek bir ölüm demek değil. Bir dönem kapanıyor ki yenisi başlayabilsin.",
    ters: "Bitmesi gereken bir şeye tutunuyorsun. Bırakmak sana yer açacak." },
  { no: 14, ad: "Denge", en: "Temperance",
    anahtar: "Ölçülülük · Sabır · Uyum",
    duz: "Orta yolu bulduğunda her şey yerine oturuyor. Sabırla karıştır, acele etme.",
    ters: "Bir şeyde aşırıya kaçıyorsun. Hayatındaki dengeyi yeniden kurmaya bak." },
  { no: 15, ad: "Şeytan", en: "The Devil",
    anahtar: "Bağımlılık · Tutku · Zincirler",
    duz: "Seni bağlayan bir alışkanlık, kişi ya da düşünce var. Zincir sandığından gevşek; çıkmak senin elinde.",
    ters: "Kurtulma vakti geldi. Seni tutan şeyi fark ettin ve ondan uzaklaşıyorsun." },
  { no: 16, ad: "Kule", en: "The Tower",
    anahtar: "Ani değişim · Sarsıntı · Uyanış",
    duz: "Beklenmedik bir şey düzenini sarsabilir. Yıkılan şey zaten çürük temelliydi; yerine daha sağlamı gelecek.",
    ters: "Kaçınılmaz bir değişimi erteliyorsun. Küçük adımlarla yüzleşmek büyük sarsıntıyı önler." },
  { no: 17, ad: "Yıldız", en: "The Star",
    anahtar: "Umut · İlham · İyileşme",
    duz: "Zor günlerin ardından umut geri geliyor. Hayallerine inan; evren seninle.",
    ters: "Umudunu biraz kaybetmişsin. Küçük şeylerden ilham toplamaya başla." },
  { no: 18, ad: "Ay", en: "The Moon",
    anahtar: "Belirsizlik · Rüyalar · Yanılsama",
    duz: "Her şey göründüğü gibi olmayabilir. Kafan karışıksa büyük karar verme; sezgilerin yol gösterecek.",
    ters: "Sis dağılıyor. Seni korkutan şeyin aslında o kadar büyük olmadığını göreceksin." },
  { no: 19, ad: "Güneş", en: "The Sun",
    anahtar: "Neşe · Başarı · Aydınlık",
    duz: "Destenin en mutlu kartı! Başarı, keyif ve sıcak günler seni bekliyor.",
    ters: "Güzel şeyler yine geliyor ama biraz gecikmeli. İçindeki çocuğu unutma." },
  { no: 20, ad: "Mahkeme", en: "Judgement",
    anahtar: "Uyanış · Hesaplaşma · İkinci şans",
    duz: "Geçmişle barışıp yeni bir sayfa açma zamanı. İçinden gelen çağrıya kulak ver.",
    ters: "Kendini fazla yargılıyorsun. Hatalarını affet ve yola devam et." },
  { no: 21, ad: "Dünya", en: "The World",
    anahtar: "Tamamlanma · Başarı · Bütünlük",
    duz: "Bir döngüyü başarıyla tamamlıyorsun. Kutlama zamanı; yeni bir yolculuk da kapıda.",
    ters: "Bitişe çok yakınsın ama son adım eksik. Yarım kalan işi tamamla." }
];

// ---------------------------------------------------------------
// 56 Küçük Arkana. Sıra: Değnekler (22–35), Kupalar (36–49),
// Kılıçlar (50–63), Tılsımlar (64–77). Her takımda As…10, Uşak, Şövalye, Kraliçe, Kral.
// ---------------------------------------------------------------
const TAKIMLAR = {
  buyuk:   { ad: "Büyük Arkana", alan: "hayatındaki büyük dönüm noktaları" },
  degnek:  { ad: "Değnekler",  en: "Wands",     alan: "tutku, iş ve yaratıcılık" },
  kupa:    { ad: "Kupalar",    en: "Cups",      alan: "duygular, aşk ve ilişkiler" },
  kilic:   { ad: "Kılıçlar",   en: "Swords",    alan: "düşünceler, kararlar ve çatışmalar" },
  tilsim:  { ad: "Tılsımlar",  en: "Pentacles", alan: "para, iş, ev ve beden" }
};
KARTLAR.forEach(k => k.takim = "buyuk");

(function(){
  const RUTBE_TR = ["As","İkilisi","Üçlüsü","Dörtlüsü","Beşlisi","Altılısı","Yedilisi","Sekizlisi","Dokuzlusu","Onlusu","Uşağı","Şövalyesi","Kraliçesi","Kralı"];
  const RUTBE_EN = ["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"];
  const TEKIL = { degnek: "Değnek", kupa: "Kupa", kilic: "Kılıç", tilsim: "Tılsım" };
  // [anahtar, düz, ters] — her takım için 14 kart
  const VERI = {
    degnek: [
      ["Kıvılcım · İlham · Yeni iş", "İçinde yeni bir heves yanıyor. Bir fikir, proje ya da tutku doğmak üzere; ilk adımı at.", "Kıvılcım var ama yakamıyorsun. Enerjin düşük ya da başlangıç gecikiyor; zorlamadan bekle."],
      ["Plan · Ufka bakmak · Karar", "Elinde dünya var, nereye gideceğini seçiyorsun. Büyük düşün ve planını yap.", "Bilinmeyenden korkup yerinde sayıyorsun. Güvenli alanın seni küçültmeye başladı."],
      ["Genişleme · Beklenen haber · Uzak yollar", "Gönderdiğin gemiler geri dönüyor. Emeklerin karşılık bulmaya, ufkun genişlemeye başladı.", "Beklediğin haber gecikiyor ya da planlar aksıyor. Sabır ve küçük bir rota düzeltmesi gerek."],
      ["Kutlama · Ev · Huzur", "Kutlanacak bir şey var! Evde, ailede ya da arkadaş çevresinde mutlu bir dönem.", "Evde ya da yakın çevrende bir gerginlik var. Kutlama yarım kalmış gibi; konuşarak çöz."],
      ["Rekabet · Çekişme · Fikir ayrılığı", "Herkes kendi sesini duyurmaya çalışıyor. Bu çekişme seni bileyecek; oyunun içinde kal.", "Çekişme sona eriyor ya da kavgadan kaçıyorsun. Barış mı, susmak mı, iyi düşün."],
      ["Zafer · Takdir · Başarı", "Başarın görülüyor ve alkışlanıyorsun. Kendinle gurur duymayı hak ettin.", "Hak ettiğin takdiri göremiyorsun ya da gurur gözünü kör ediyor. Alkışa ihtiyacın yok."],
      ["Savunma · Kararlılık · Direnmek", "Yerini koruman gerekiyor. Haklısın; geri adım atma.", "Her yönden üstüne geliniyor ve yorgunsun. Hangi savaşın gerçekten senin olduğunu seç."],
      ["Hız · Haber · Hareket", "İşler birden hızlanıyor. Haberler, mesajlar, yolculuklar; akışa kapıl.", "Gecikmeler ya da aceleden kaynaklı hatalar. Bir nefes al, sonra devam et."],
      ["Dayanıklılık · Son engel · Sınır", "Yorgunsun ama neredeyse bitti. Son bir gayretle çizgiyi geçeceksin.", "Fazla temkinli ya da tükenmiş durumdasın. Herkese karşı savunmada olmak zorunda değilsin."],
      ["Yük · Fazla sorumluluk · Çaba", "Sırtında çok fazla yük var. Hedefe yakınsın ama hepsini tek başına taşımak zorunda değilsin.", "Yüklerini bırakmaya ya da paylaşmaya başlıyorsun. Hafifleyince yol kısalacak."],
      ["Merak · Keşif · Heyecanlı haber", "Yeni bir şey öğrenme, keşfetme hevesi var. İyi bir haber ya da teklif gelebilir.", "Heves var ama odak yok. Yarım bıraktığın işleri bir hatırla."],
      ["Macera · Atılganlık · Tutku", "Cesur, hızlı ve tutkulu bir enerji. Yeni bir maceraya atılma zamanı.", "Sabırsızlık ve düşünmeden atılmak. Hız iyi ama yön de önemli."],
      ["Özgüven · Sıcaklık · Karizma", "Işığın parlıyor; insanlar sana çekiliyor. Kendine güven, sahneyi al.", "Özgüvenin sarsılmış ya da kıskançlık devrede. Kendi ışığını başkasıyla kıyaslama."],
      ["Vizyon · Liderlik · Girişim", "Büyük resmi gören bir lider gibi davranma zamanı. Fikirlerini hayata geçir.", "Fazla baskın ya da aceleci kararlar. Herkesin senin hızında olmadığını unutma."]
    ],
    kupa: [
      ["Yeni sevgi · Duygusal başlangıç · Şefkat", "Kalbin doluyor. Yeni bir sevgi, dostluk ya da duygusal bir başlangıç kapıda.", "Duygularını bastırıyorsun ya da kalbini kapatmışsın. Biraz açılmak iyi gelecek."],
      ["Karşılıklı çekim · Ortaklık · Uyum", "İki kalp aynı ritimde. Aşkta ya da dostlukta güzel, karşılıklı bir bağ.", "Bir ilişkide uyumsuzluk ya da kopukluk var. Açık konuşma zamanı."],
      ["Arkadaşlık · Kutlama · Neşe", "Dostlarla kutlama, kahkaha ve paylaşım. Sevdiklerinle vakit geçir.", "Fazla eğlence ya da çevrende dedikodu. Kime güvendiğine dikkat et."],
      ["İsteksizlik · Sıkılmışlık · Gözden kaçan fırsat", "Bir şeylerden sıkılmışsın ve önüne uzatılan fırsatı görmüyorsun. Başını bir kaldır.", "Durgunluktan çıkıyorsun. Yeniden ilgi duymaya ve yeni şeylere evet demeye hazırsın."],
      ["Kayıp · Hayal kırıklığı · Yas", "Bir şey için üzülüyorsun ve bu doğal. Ama arkanda hâlâ ayakta duran şeyler var; onlara da bak.", "Üzüntü hafifliyor. Kabullenip yeniden umut etmeye başlıyorsun."],
      ["Nostalji · Çocukluk · Eski dost", "Geçmişten tatlı bir esinti. Eski bir dost, bir anı ya da masum bir sevinç.", "Geçmişe fazla takılıyorsun. Güzel anılar kalsın ama bugün de yaşanmayı bekliyor."],
      ["Hayaller · Seçenekler · Kararsızlık", "Önünde bir sürü seçenek var ve hepsi parlak görünüyor. Hangisi gerçek, iyi bak.", "Sis kalkıyor. Ne istediğini netleştirip hayalden gerçeğe geçiyorsun."],
      ["Geride bırakmak · Anlam arayışı · Yola çıkmak", "Artık seni doyurmayan bir şeyi geride bırakıp gitmenin zamanı. Zor ama doğru.", "Gitmen gerektiğini biliyorsun ama korkuyorsun. Ya da yanlış yere doğru kaçıyorsun."],
      ["Dilek · Memnuniyet · Keyif", "Dilek kartı! İstediğin şey gerçekleşebilir. Keyfini çıkar.", "Her şeye sahipsin ama tatmin olmuyorsun. Mutluluk sahip olmakta değil olabilir."],
      ["Aile mutluluğu · Huzur · Uyum", "Evde, ailede, kalpte huzur. Sevdiklerinle birlikte mutlu bir tablo.", "Evde ya da ailede uyumsuzluk var. Mükemmel tabloyu değil, gerçek bağı hedefle."],
      ["Duygusal haber · Sürpriz · Hassasiyet", "Tatlı bir sürpriz, bir itiraf ya da duygusal bir haber gelebilir. Kalbini açık tut.", "Duygularını çocuksu bir şekilde yaşıyorsun ya da kolay kırılıyorsun. Biraz olgunluk gerek."],
      ["Romantik teklif · Davet · Hayalperest", "Romantik bir teklif ya da davet geliyor. Kalbinin sesini takip et.", "Güzel sözler var ama arkası boş olabilir. Vaatlerden çok davranışlara bak."],
      ["Şefkat · Sezgi · Duygusal derinlik", "Kalbin geniş, sezgilerin güçlü. Başkalarına iyi geliyorsun; kendine de iyi gel.", "Başkalarının duygularını taşımaktan tükenmişsin. Sınır koymak sevgisizlik değildir."],
      ["Duygusal denge · Sakinlik · Olgunluk", "Fırtınalar içinde bile sakin kalabiliyorsun. Bu dinginlik çevrene de güç veriyor.", "Duygularını bastırıyorsun ya da biri seni duygusal olarak yönlendiriyor. Dikkatli ol."]
    ],
    kilic: [
      ["Netlik · Gerçek · Atılım", "Kafandaki sis dağılıyor. Gerçeği net görüyor ve doğru kararı veriyorsun.", "Kafa karışıklığı ya da yanlış anlaşılma. Acele karar verme, önce bilgiyi topla."],
      ["Kararsızlık · Çıkmaz · Gözü kapalı", "İki seçenek arasında sıkışmışsın ve bakmaktan kaçınıyorsun. Gözünü açman gerekecek.", "Gizli bilgi ortaya çıkıyor ve karar vermek kolaylaşıyor. Ya da artık kaçamıyorsun."],
      ["Kalp kırıklığı · Acı · Gerçekle yüzleşmek", "Canını yakan bir söz ya da olay. Acıyı hissetmek iyileşmenin ilk adımı.", "Yara iyileşiyor. Affetmeye ve bırakmaya başladın."],
      ["Dinlenme · Toparlanma · Sessizlik", "Biraz geri çekil ve dinlen. Yeniden güç toplaman gerekiyor.", "Dinlenmen gerekirken kendini zorluyorsun. Ya da uzun bir aradan sonra harekete geçiyorsun."],
      ["Kazanıp kaybetmek · Kırgınlık · Ego", "Tartışmayı kazanmış olabilirsin ama bedeli ne oldu? Her kavga kazanılmaya değmez.", "Barışma ve geçmişi kapatma zamanı. Gururu biraz kenara bırak."],
      ["Geçiş · Zor dönemden çıkış · Yolculuk", "Zor bir dönemi geride bırakıp daha sakin sulara geçiyorsun. Yolculuk sürüyor ama yön doğru.", "Geçmişi bırakamıyorsun ya da değişime direniyorsun. Yükü teknede taşımak zorunda değilsin."],
      ["Kurnazlık · Gizli işler · Strateji", "Biri bir şeyler saklıyor olabilir. Ya da sen stratejik davranman gereken bir durumdasın.", "Saklanan şey ortaya çıkıyor. Vicdan, itiraf ya da dürüstlüğe dönüş."],
      ["Kısıtlanmışlık · Çaresizlik hissi · Kendi korkuları", "Kendini sıkışmış hissediyorsun. Ama bağlar sandığından gevşek; çıkış yolu var.", "Özgürleşiyorsun. Seni kısıtlayan korkuların aslında kendi düşüncelerin olduğunu görüyorsun."],
      ["Endişe · Uykusuzluk · Kaygı", "Gece uykunu kaçıran düşünceler var. Korkular çoğu zaman gerçeklerden büyüktür.", "Kaygılar azalıyor. Biriyle konuşmak yükünü hafifletecek."],
      ["Dip nokta · Son · Yeni şafak", "Bir şey tamamen bitti ve en dipteymiş gibi hissediyorsun. Ama ufukta şafak söküyor; buradan sadece yukarı çıkılır.", "En kötüsü geride kaldı. Yavaş yavaş toparlanıyorsun."],
      ["Merak · Araştırma · Dikkatli göz", "Her şeyi öğrenmek, sorgulamak istiyorsun. Gözün kulağın açık olsun.", "Dedikodu ya da laf taşıma. Söylediklerine ve duyduklarına dikkat et."],
      ["Hız · Kararlılık · Sert çıkış", "Hedefe doğru dörtnala gidiyorsun. Net, hızlı ve kararlısın.", "Düşünmeden söylenen sözler ve aceleci kararlar. Kılıcını biraz kınına sok."],
      ["Dürüstlük · Net sınırlar · Bağımsızlık", "Açık sözlü ve net ol. Sınırlarını koymak sana güç verecek.", "Fazla soğuk ya da sert davranıyorsun. Dürüstlük, kırıcılık olmadan da mümkün."],
      ["Akıl · Adalet · Otorite", "Duygularla değil mantıkla karar verme zamanı. Adil ve net ol.", "Gücün kötüye kullanılması ya da soğuk hesapçılık. Kalbi tamamen devre dışı bırakma."]
    ],
    tilsim: [
      ["Maddi fırsat · Yeni iş · Sağlam başlangıç", "Para, iş ya da sağlıkla ilgili sağlam bir fırsat geliyor. Tohumu ek.", "Bir fırsat elinden kaçabilir ya da plan yetersiz. Ayağını yere bas."],
      ["Denge · Çok iş · Esneklik", "Birden çok işi aynı anda idare ediyorsun. Esnek kaldıkça her şey dengede.", "Fazla top havada. Bir şeyler düşmeden önce önceliklerini belirle."],
      ["Ekip çalışması · Ustalık · İş birliği", "Birlikte çalışınca harika işler çıkıyor. Becerin fark ediliyor.", "Ekipte uyumsuzluk ya da kimsenin dinlemediği bir ortam. Rolleri netleştir."],
      ["Korumak · Güvenlik · Sıkı tutmak", "Elindekini korumak istiyorsun ve bu anlaşılır. Ama çok sıkı tutunca akış durur.", "Ya gevşemeye başlıyorsun ya da harcamalar kontrolden çıkıyor. Dengeyi bul."],
      ["Zor dönem · Yalnızlık · Eksiklik", "Maddi ya da manevi bir zorluk yaşıyorsun. Yardım sandığından yakın; kapıyı çalmaktan çekinme.", "Zor dönem geride kalıyor. Toparlanma başladı."],
      ["Cömertlik · Yardım · Paylaşmak", "Verme ya da alma zamanı. Yardım etmek de yardım kabul etmek de güzel.", "Alışverişte denge bozuk. Biri hep veriyor, biri hep alıyor olabilir."],
      ["Sabır · Yatırım · Hasadı beklemek", "Ektiğin tohumlar büyüyor. Sabırla bekle; hasat yakın.", "Sonucu görmemek seni sabırsızlandırıyor. Ya da yanlış yere emek veriyorsun."],
      ["Çalışkanlık · Beceri · Odak", "Bir konuda ustalaşmak için çalışıyorsun. Her gün biraz daha iyiye gidiyorsun.", "Ya mükemmeliyetçilikten tıkandın ya da işi baştan savma yapıyorsun. Ortası en iyisi."],
      ["Bağımsızlık · Rahatlık · Kendi kazancı", "Kendi emeğinle kurduğun rahat hayatın keyfini çıkar. Bunu sen hak ettin.", "Fazla çalışmak ya da gösteriş için harcamak. Gerçek rahatlık içeriden gelir."],
      ["Aile · Kalıcı servet · Miras", "Uzun vadeli güven ve aile bereketi. Kurduğun şeyler kalıcı olacak.", "Ailede para meselesi ya da gelenekle çatışma. Uzun vadeyi düşün."],
      ["Öğrenmek · Yeni beceri · Fırsat haberi", "Yeni bir şey öğrenmeye, bir derse ya da işe başlamaya hazırsın.", "Odaklanamıyorsun ya da öğrenmeyi erteliyorsun. Küçük bir adım yeter."],
      ["İstikrar · Sabırlı ilerleme · Güvenilirlik", "Yavaş ama emin adımlarla ilerliyorsun. Bu yol seni hedefe götürecek.", "Durgunluk ve tekdüzelik. Biraz risk almak ve değişiklik yapmak gerek."],
      ["Ev · Bakım · Pratik şefkat", "Hem evi hem işi sıcak bir şekilde idare ediyorsun. Kendine de aynı özeni göster.", "Ev ile iş arasında sıkışmışsın. Kendini ihmal ettiğin bir dönem."],
      ["Bolluk · Güven · Başarılı iş", "Maddi güven ve başarı. Kurduğun düzen meyvesini veriyor.", "Açgözlülük ya da inatçılık. Sahip olduğun şey seni yönetmeye başlamasın."]
    ]
  };
  let no = 22;
  ["degnek","kupa","kilic","tilsim"].forEach(t => {
    VERI[t].forEach(([anahtar, duz, ters], r) => {
      const ad = r === 0 ? `${TEKIL[t]} Ası` : `${TEKIL[t]} ${RUTBE_TR[r]}`;
      KARTLAR.push({ no: no++, ad, en: `${RUTBE_EN[r]} of ${TAKIMLAR[t].en}`, takim: t, rutbe: r + 1, anahtar, duz, ters });
    });
  });
})();
