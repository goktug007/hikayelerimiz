/*
  GİZLİ DOSYA: 24032025  -  İÇERİK DOSYASI
  Yazıları, cevapları ve görsel adlarını değiştirebilirsin; dosyanın yapısını (süslü parantez, virgül, tırnak) bozma.
  Yazının içinde çift tırnak kullanacaksan başına \ koy.  Yeni satır için \n yaz.
  [[Böyle]] yazdığın kısım karartılmış görünür, dokununca açılır.
  ipuclari: sırayla açılan ipuçları.  rozet: çözülünce "çözülen deliller" listesinde görünen yazı (false yazarsan görünmez).
  ilerlemeKaydi: true ise sayfa yenilenince kaldığı yerden devam eder, false ise her yenilemede baştan başlar.
  gorsel: depoya yüklediğin görselin adı (depo herkese açıktır, görseller de açık olur).
*/
window.DOSYA = {
  ad: "GİZLİ DOSYA: 24032025",
  ilerlemeKaydi: true,

  giris: {
    baslik: "Vaka dosyası açıldı",
    hikaye: [
      "Gece geç saatti. Masanın üstünde mühürlü bir dosya duruyordu ve kapağında sadece bir sayı yazıyordu: 24032025.",
      "İçinde üç delil var. Her delil bir yeri anlatıyor ve her yerin ardında sadece iki kişinin bildiği bir hikaye saklı. Dosyayı açabilecek tek kişi: Dedektif Beril.",
      "Dosyanın bazı satırları karartılmış. [[Karartılmış satırlara dokunarak açabilirsin.]] Hazırsan soruşturmayı başlat."
    ],
    dugme: "Soruşturmayı başlat"
  },

  yanlis: "Bu cevap dosyayla uyuşmuyor. Tekrar dene, dedektif.",

  asamalar: [
    {
      baslik: "Delil 1",
      hikaye: "Her hikayenin bir ilk adımı vardır. Bu dosyanın ilk adımı bir caddede atılmış.\n\nTelgraf makinesi kesik kesik şu şifreyi bastı:\n\nPHOWHP\n\nOperatörün notu: \"Latin alfabesi, 26 harf. Her harf, kendisinden üç sonraki harfle değiştirilmiş.\"",
      gorsel: "",
      soru: "Şifreyi çöz. Çıkan kelime, ilk adımın atıldığı yerin adı.",
      cevaplar: ["meltem", "meltem caddesi"],
      ipuclari: [
        "Şifreli her harften alfabede üç harf GERİYE git. P'den üç geri: M.",
        "Çıkan kelime aynı zamanda yaz akşamları denizden esen serin rüzgârın adı.",
        "Her şey bir caddede başladı. Caddenin adı rüzgârın adıyla aynı."
      ],
      rozet: "M[E][L]T[E]M",
      dogru: "Doğru. İlk adım bulundu. Köşeli parantez içindeki harfleri not et, sonra lazım olacak."
    },
    {
      baslik: "Delil 2",
      hikaye: "İkinci delil Antalya'dan geliyor. Bir yayın istasyonundan şifreli bir anons yakalandı:\n\nRHGZHBLMF EVIRXR GIG\n\nOperatörün notu: \"Alfabe tersten yazılmış: A=Z, B=Y, C=X... Kelimelerin sırası da ters çevrilmiş.\"",
      gorsel: "",
      soru: "Anonsu çöz. Çıkan yer, ikimizin de hiç unutamadığı bir gezi noktası.",
      cevaplar: ["trt verici istasyonu", "trt verici istasyon", "trt verici", "antalya trt verici istasyonu"],
      ipuclari: [
        "Önce alfabeyi iki satır yaz: ilkini A'dan Z'ye, ikincisini Z'den A'ya. Şifreli harfi üstte bul, altındaki harf doğru olandır.",
        "Anonsun son kelimesini ilk kelime yap, sonra kelimelerin sırasını düzelt. GIG, çözülünce üç harfli bir kısaltma çıkıyor.",
        "Bu yer, yayınları bütün şehre gönderen bir istasyon. İkimiz de oraya çıkmayı hiç unutamadık."
      ],
      rozet: "TRT VER[İ]Cİ İ[S]TASYO[N]U",
      dogru: "Doğru. İkinci delil de çözüldü. Yine köşeli parantez içindeki harfleri not et."
    },
    {
      baslik: "Delil 3",
      hikaye: "Üçüncü delil sahilden, Alanya'dan geldi. Bir otelin kayıt defterine kazınmış şifreli bir ad:\n\nZUDGPFZM\n\nDefterin kenarındaki not: \"Anahtar kelimeli şifre (Vigenère). Anahtar kelimeyi bulan çözer.\"",
      gorsel: "",
      soru: "Şifreyi çöz. Çıkan yer, birlikte hiç unutamadığımız tatil yeri.",
      cevaplar: ["numa port", "numaport", "numa port otel", "numa port hotel"],
      ipuclari: [
        "Anahtar kelimeyi bulmadan çözemezsin. Anahtar, orada içip çok sevdiğimiz bir içeceğin adı.",
        "İçecek bir kokteyl. Dokuz harfli, bir şişenin üstünde bir tuz çemberi, bir limon dilimi... Margarita.",
        "Anahtar MARGARITA. Harflerini şifreli harflerin altına sırayla yaz (anahtarın ilk 8 harfi yeter). Her şifreli harften, altındaki anahtar harfin sırası kadar GERİYE git. Sıra: A=0, B=1, C=2... M=12. İnternette 'Vigenère çözücü' de kullanabilirsin."
      ],
      rozet: "[N]UMA PORT",
      dogru: "Doğru. Son yer de bulundu. Üç delilin harfleri artık elinde."
    },
    {
      baslik: "Son delil: Kelime",
      hikaye: "Üç delil tamamlandı. Dosyanın mührü ise bir kelimeyle açılıyor.\n\nSayfanın üstündeki \"çözülen deliller\" kutusuna bak. Her delilde köşeli parantez içine alınmış harfler var. Onları delil sırasıyla yan yana yaz. Harfler karışık, yerlerini değiştirince anlamlı bir kelime çıkacak.",
      gorsel: "",
      soru: "Çıkan kelime nedir? (Bu kelime zarfın şifresi.)",
      cevaplar: ["seninle"],
      ipuclari: [
        "Sırayla yazınca yedi harf çıkıyor: E L E İ S N N.",
        "Kelime, bir cümleye 'beraber' anlamı katan bir ek taşıyor. Bir zamirle başlıyor.",
        "Sen + ile. Aralarında bir 'n' var."
      ],
      rozet: false,
      dogru: "Doğru. Mühür kırılıyor..."
    }
  ],

  final: {
    baslik: "Dijital zarf",
    mesaj: "BURAYA GÖKTUĞ'UN BERİL İÇİN YAZDIĞI ÖZEL MESAJ GELECEK.\n\nİstediğin kadar satır yazabilirsin.",
    adim: "BURAYA ASIL HAZİNENİN YERİNE GİDECEK METİN GELECEK.",
    sifre: "ÖRNEK-SİFRE"
  }
};
