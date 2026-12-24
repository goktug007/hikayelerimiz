/*
  GİZLİ DOSYA: 24032025  -  İÇERİK DOSYASI
  Aşağıdaki yazıları, cevapları ve görsel adlarını değiştirmen yeterli.
  Dosyanın yapısını (süslü parantezler, virgüller, tırnaklar) bozma.
  Yazıların içinde çift tırnak kullanacaksan başına \ koy:  \"
  Metinde [[böyle]] yazdığın kısım, ekranda karartılmış (sansürlü) görünür; dokununca açılır.
  Görsel eklemek istersen dosyayı depoya yükle ve adını "gorsel" alanına yaz (örnek: "delil1.jpg").
  Dikkat: depo herkese açık olduğu için görseller de herkese açıktır.
*/
window.DOSYA = {
  ad: "GİZLİ DOSYA: 24032025",

  giris: {
    baslik: "Vaka dosyası açıldı",
    hikaye: [
      "Gece geç saatti. Masanın üstünde mühürlü bir dosya duruyordu ve kapağında sadece bir sayı yazıyordu: 24032025.",
      "İçinde bir hazinenin yerini gösteren üç delil var. Ama delillerin hepsi tek bir kişinin gözünden geçince anlam kazanıyor: Dedektif Beril.",
      "Soruşturma [[ÖRNEK GİZLİ SATIR]] ile başlıyor. Hazırsan dosyayı aç."
    ],
    dugme: "Soruşturmayı başlat"
  },

  yanlis: "Bu cevap dosyayla uyuşmuyor. Tekrar dene, dedektif.",

  asamalar: [
    {
      baslik: "Delil 1",
      hikaye: "Dosyanın kapağındaki sayı bir tarih gibi duruyor. İlk delil, o tarihin içinde saklı.",
      gorsel: "",
      soru: "24032025 bir tarih. Bu tarih hangi aya ait? (Ayı yaz.)",
      cevaplar: ["mart", "3", "03"],
      ipucu: "Sayının ortasındaki iki rakama bak.",
      dogru: "Doğru. İlk delil çözüldü. Dosya bir adım daha açılıyor."
    },
    {
      baslik: "Delil 2",
      hikaye: "Masanın çekmecesinden buruşmuş bir not çıktı. Üzerinde tek bir kelime yazıyor ve garip bir şekilde tersten okunması gerekiyor: PLAK",
      gorsel: "",
      soru: "Notu tersten oku. Hangi kelime çıkıyor?",
      cevaplar: ["kalp"],
      ipucu: "Son harften başa doğru oku.",
      dogru: "Doğru. İkinci delil de elinde. Sona yaklaşıyorsun."
    },
    {
      baslik: "Delil 3",
      hikaye: "Son delil bir hesap makinesinin ekranına yazılmış: yedi kere altı, eksi iki.",
      gorsel: "",
      soru: "Sonuç kaç?",
      cevaplar: ["40", "kirk", "kırk"],
      ipucu: "Önce çarp, sonra çıkar.",
      dogru: "Doğru. Üç delil de tamam. Dosya mühürünü kırıyor."
    }
  ],

  final: {
    baslik: "Dijital zarf",
    mesaj: "BURAYA GÖKTUĞ'UN BERİL İÇİN YAZDIĞI ÖZEL MESAJ GELECEK.\n\nİstediğin kadar satır yazabilirsin. Yeni satır için \\n kullan.",
    adim: "BURAYA HAZİNE AVININ SON AŞAMASINA GEÇİRECEK METİN GELECEK.",
    sifre: "ÖRNEK-SİFRE"
  }
};
