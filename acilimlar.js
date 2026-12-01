// Açılımlar: her yerin adı ve o yerde kartın neyi anlattığı.
const ACILIMLAR = {
  gun: {
    ad: "Günün Kartı", kisa: "Günün kartı", duzen: "sira",
    ipucu: "Bugünün enerjisi tek bir kartta saklı",
    yerler: [{ ad: "Bugün", aciklama: "Bugün sana eşlik eden enerji" }]
  },
  uc: {
    ad: "Geçmiş · Şimdi · Gelecek", kisa: "Üç kart", duzen: "sira",
    ipucu: "Geçmişin, bugünün ve yarının üç kartta buluşuyor",
    yerler: [
      { ad: "Geçmiş", aciklama: "Seni bugüne getiren şey" },
      { ad: "Şimdi", aciklama: "Şu an içinde bulunduğun durum" },
      { ad: "Gelecek", aciklama: "Böyle devam ederse varacağın yer" }
    ]
  },
  evet: {
    ad: "Evet / Hayır", kisa: "Evet / Hayır", duzen: "sira",
    ipucu: "Aklındaki soruya kartlar ne diyor?",
    yerler: [{ ad: "Cevap", aciklama: "Kartların sana cevabı" }]
  },
  kelt: {
    ad: "Kelt Haçı", kisa: "Kelt Haçı", duzen: "kelt",
    ipucu: "Tarotun en ünlü açılımı: sorunun on yüzü",
    yerler: [
      { ad: "Durum", aciklama: "Sorunun kalbinde şu an ne var" },
      { ad: "Engel", aciklama: "Önüne çıkan ya da seni zorlayan şey" },
      { ad: "Temel", aciklama: "Meselenin kökü; bilinçaltında olan" },
      { ad: "Yakın geçmiş", aciklama: "Yeni geride kalan ve hâlâ etkisi süren" },
      { ad: "Hedef", aciklama: "Bilinçli olarak istediğin; olabilecek en iyi" },
      { ad: "Yakın gelecek", aciklama: "Önümüzdeki günlerde kapına gelecek olan" },
      { ad: "Sen", aciklama: "Bu durumda nasıl davrandığın" },
      { ad: "Çevren", aciklama: "Etrafındaki insanlar ve koşullar" },
      { ad: "Umut ve korku", aciklama: "İçten içe beklediğin ya da korktuğun" },
      { ad: "Sonuç", aciklama: "Her şey böyle giderse varılacak yer" }
    ]
  }
};

// Evet/Hayır: çoğu kart düz gelirse "evet", ters gelirse "hayır" der.
// Bazı kartlar her durumda belirsizdir, bazıları düz gelse bile olumsuzdur.
const BELKI_KARTLARI = [2, 12, 18, 42, 51];          // Azize, Asılan Adam, Ay, Kupa Yedilisi, Kılıç İkilisi
const OLUMSUZ_KARTLAR = [15, 16, 40, 52, 54, 57, 58, 59, 68]; // Şeytan, Kule, Kupa 5, Kılıç 3/5/8/9/10, Tılsım 5

function evetHayir(no, ters){
  if (BELKI_KARTLARI.includes(no)) return { cevap: "Belki", not: "Kart net konuşmuyor. Durum henüz belirsiz; biraz beklemek ya da soruyu farklı sormak gerekebilir." };
  if (OLUMSUZ_KARTLAR.includes(no)) return ters
    ? { cevap: "Belki", not: "Zor bir kart, ama ters geldiği için en kötüsü geride kalıyor. Şimdilik net bir evet yok." }
    : { cevap: "Hayır", not: "Bu kart şu an için olumsuz bir tablo çiziyor. Zorlamak yerine başka bir yol düşün." };
  return ters
    ? { cevap: "Hayır", not: "Kart ters geldi. Şimdilik değil; ya zamanı gelmedi ya da önce bir şeyin değişmesi gerekiyor." }
    : { cevap: "Evet", not: "Kart düz geldi ve enerjisi senden yana. Kapı açık görünüyor." };
}

// Genel özet: kartlara bakıp birkaç cümlelik bir okuma çıkarır.
// Gerçek bir tarotçunun yaptığı gibi: ters kart oranı, Büyük Arkana ağırlığı,
// baskın takım, saray kartları, aslar ve bilinen kart ikilileri.
const IKILILER = [
  [[16, 17], "Kule ile Yıldız birlikte: bir şey yıkılıyor ama hemen ardından umut ve iyileşme geliyor."],
  [[13, 19], "Ölüm ile Güneş birlikte: bir dönemin kapanması seni çok daha aydınlık bir yere götürecek."],
  [[6, 15], "Aşıklar ile Şeytan birlikte: bir ilişkide tutku ile bağımlılık arasındaki çizgiye dikkat."],
  [[18, 19], "Ay ile Güneş birlikte: kafa karışıklığı dağılıyor, gerçek gün ışığına çıkıyor."],
  [[10, 21], "Kader Çarkı ile Dünya birlikte: bir döngü kapanıyor ve şans senden yana dönüyor."],
  [[1, 0], "Büyücü ile Deli birlikte: cesaretle başlanan yeni bir iş için her şey hazır."],
  [[3, 4], "İmparatoriçe ile İmparator birlikte: duygu ile düzen dengede; sağlam bir yapı kuruluyor."],
  [[9, 2], "Ermiş ile Azize birlikte: cevaplar dışarıda değil, içinde. Kendine kulak ver."]
];

function ozetYaz(secilenler, acilimKodu){
  const n = secilenler.length;
  if (n < 3) return null;
  const kartlar = secilenler.map(s => ({ ...KARTLAR[s.no], ters: s.ters }));
  const cumleler = [];

  // Ters kart oranı
  const tersSayisi = kartlar.filter(k => k.ters).length;
  if (tersSayisi === 0) cumleler.push("Hiç ters kart gelmedi: enerji akıyor, işler önünü açık buluyor.");
  else if (tersSayisi / n >= 0.6) cumleler.push("Kartların çoğu ters geldi: bir şeyleri zorluyor ya da bir şeye direniyor olabilirsin. Bu bir uyarı, bir ceza değil.");

  // Büyük Arkana ağırlığı
  const buyuk = kartlar.filter(k => k.takim === "buyuk").length;
  if (buyuk / n >= 0.5) cumleler.push("Büyük Arkana kartları ağır basıyor: bu küçük bir mesele değil, hayatında önemli bir dönemeçtesin.");
  else if (buyuk === 0) cumleler.push("Hiç Büyük Arkana kartı yok: mesele senin elinde, günlük kararlarınla şekillenecek.");

  // Baskın takım
  const sayac = {};
  kartlar.forEach(k => { if (k.takim !== "buyuk") sayac[k.takim] = (sayac[k.takim] || 0) + 1; });
  const esik = n <= 3 ? 2 : 3;
  Object.entries(sayac).sort((a, b) => b[1] - a[1]).forEach(([t, c], i) => {
    if (i === 0 && c >= esik) cumleler.push(`${TAKIMLAR[t].ad} öne çıkıyor (${c} kart): konunun özü ${TAKIMLAR[t].alan}.`);
  });

  // Saray kartları ve aslar
  const saray = kartlar.filter(k => k.rutbe >= 11).length;
  if (saray >= 2) cumleler.push("Birden fazla saray kartı var: bu hikâyede başka insanların da önemli rolü var.");
  const as = kartlar.filter(k => k.rutbe === 1).length;
  if (as >= 2) cumleler.push("Birden fazla As geldi: yeni başlangıçlar kapıda.");

  // Bilinen ikililer
  const nolar = kartlar.map(k => k.no);
  IKILILER.forEach(([[a, b], metin]) => { if (nolar.includes(a) && nolar.includes(b)) cumleler.push(metin); });

  // Sonuç kartının tonu
  const son = kartlar[n - 1];
  const sonYer = acilimKodu === "kelt" ? "Sonuç kartı" : "Gelecek kartı";
  let ton;
  if (OLUMSUZ_KARTLAR.includes(son.no)) ton = son.ters
    ? "zor kart ters geldi; en ağır kısım geride kalıyor."
    : "önünde zorlu ama öğretici bir dönem var. Hazırlıklı olmak işini kolaylaştırır.";
  else if (son.ters) ton = "ters geldi; yol biraz engebeli, ama farkına varınca rota düzeltilebilir.";
  else ton = `düz geldi; gidişat ${son.takim === "buyuk" ? "güçlü bir dönüşüme" : "olumlu bir yöne"} işaret ediyor.`;
  cumleler.push(`${sonYer} ${son.ad}: ${ton}`);

  return cumleler;
}

// Yapay zekâya gönderilecek metin: soru, açılım, kartlar ve yerleri.
function yapayZekaMetni(secilenler, acilimKodu, soru){
  const a = ACILIMLAR[acilimKodu];
  const satirlar = secilenler.map((s, i) => {
    const k = KARTLAR[s.no], y = a.yerler[i];
    const yer = a.yerler.length > 1 ? `${i + 1}. ${y.ad} (${y.aciklama.toLowerCase()}): ` : "";
    return `${yer}${k.ad} (${k.en}), ${s.ters ? "TERS" : "düz"}`;
  });
  const istek = {
    gun:  "Bu kartın bugün benim için ne anlama geldiğini anlat; güne dair küçük bir tavsiye de ver.",
    evet: "Bu kart soruma evet mi, hayır mı, belki mi diyor? Nedenini kartın sembolleriyle açıkla.",
    uc:   "Önce her kartı bulunduğu yere göre yorumla, sonra üçünü birlikte bir hikâye gibi oku ve genel mesajı söyle.",
    kelt: "Önce her kartı bulunduğu yere göre yorumla. Sonra kartlar arasındaki bağlantılara bak (ör. Engel ile Sonuç, Umut-korku ile Hedef, takımların ve ters kartların dağılımı) ve genel bir okuma yap."
  }[acilimKodu];
  return [
    "Rider-Waite destesiyle bir tarot falı baktım, detaylı yorumlamanı istiyorum.",
    "",
    `Açılım: ${a.ad}`,
    `Sorum: ${soru ? `"${soru}"` : "Belirli bir soru sormadım, genel bir yorum istiyorum."}`,
    "",
    "Çıkan kartlar:",
    ...satirlar,
    "",
    istek,
    "Sıcak ve samimi bir dille, Türkçe yaz. Bunun eğlence amaçlı olduğunu biliyorum."
  ].join("\n");
}
