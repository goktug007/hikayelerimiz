/*
  GİZLİ DOSYA: 24032025  -  İÇERİK DOSYASI
  Yazıları, cevapları ve görsel adlarını değiştirebilirsin; dosyanın yapısını (süslü parantez, virgül, tırnak) bozma.
  Yazının içinde çift tırnak kullanacaksan başına \ koy.  Yeni satır için \n yaz.
  [[Böyle]] yazdığın kısım karartılmış görünür, dokununca açılır.
  "ipuclari": sırayla açılan ipuçları. "rozet": çözülünce "çözülen deliller" listesinde görünecek yazı (boş bırakırsan ilk cevap yazılır, listede görünmesin dersen false yaz).
  "gorsel": depoya yüklediğin görselin adı (depo herkese açıktır, görseller de açık olur).
*/
window.DOSYA = {
  ad: "GİZLİ DOSYA: 24032025",

  giris: {
    baslik: "Vaka dosyası açıldı",
    hikaye: [
      "Gece geç saatti. Masanın üstünde mühürlü bir dosya duruyordu ve kapağında sadece bir sayı yazıyordu: 24032025.",
      "İçinde bir hazinenin yerini gösteren üç delil var. Delillerin hepsi tek bir kişinin gözünden geçince anlam kazanıyor: Dedektif Beril.",
      "Dosyanın bazı satırları karartılmış. [[Karartılmış satırlara dokunarak açabilirsin.]] Hazırsan soruşturmayı başlat."
    ],
    dugme: "Soruşturmayı başlat"
  },

  yanlis: "Bu cevap dosyayla uyuşmuyor. Tekrar dene, dedektif.",

  asamalar: [
    {
      baslik: "Delil 1",
      hikaye: "Gece yarısı telgraf hattından kesik bir mesaj düştü. Operatör kenara bir not almış:\n\n\"Her harf, Türk alfabesinde kendisinden üç sonraki harfle değiştirilmiş.\nAlfabe: ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ\"\n\nMesaj: HĞPĞT",
      gorsel: "",
      soru: "Mesajın çözülmüş hali nedir?",
      cevaplar: ["fener"],
      ipuclari: [
        "Şifreli her harften alfabede üç harf GERİYE git.",
        "Kelime, denizde karanlıkta gemilere yol gösteren yapının adı."
      ],
      rozet: "FENER",
      dogru: "Doğru. Telgraf çözüldü. Birinci delil dosyaya işlendi."
    },
    {
      baslik: "Delil 2",
      hikaye: "Hazine kasası boşaltılmış. Üç kişi sorgulandı, ifadeleri tutanağa geçti:\n\nBahçıvan: \"Bunu Aşçı yaptı.\"\nAşçı: \"Hayır, Kurye yaptı.\"\nKurye: \"Ben yapmadım.\"\n\nTutanağın altına kırmızı kalemle bir not düşülmüş: [[Üçünden tam olarak biri yalan söylüyor.]]",
      gorsel: "",
      soru: "Suçlu kim? (Mesleğini yaz.)",
      cevaplar: ["aşçı"],
      ipuclari: [
        "Her şüpheliyi sırayla suçlu say ve kaç kişinin yalan söylediğini say. Yalan söyleyenin tam bir kişi olması gerekiyor.",
        "Bahçıvan suçluysa iki kişi yalan söylemiş olur. Kurye suçluysa da öyle."
      ],
      rozet: "AŞÇI",
      dogru: "Doğru. Tutanaktaki yalan ortaya çıktı. İkinci delil dosyada."
    },
    {
      baslik: "Delil 3",
      hikaye: "Kasanın kapağı dört haneli bir kodla kapalı. Kapağın içine kazınmış not şöyle:\n\nBirinci hane: Birinci delildeki kelimenin harf sayısı.\nİkinci hane: İkinci delildeki suçlunun mesleğinin harf sayısı.\nSon iki hane: Dosya numarasındaki rakamların toplamı.\n\nDosya numarası: 24032025",
      gorsel: "",
      soru: "Kasa kodu nedir? (Dört rakamı yan yana yaz.)",
      cevaplar: ["5418"],
      ipuclari: [
        "Sayfanın üstündeki \"çözülen deliller\" kutusu önceki cevapları gösteriyor.",
        "2+4+0+3+2+0+2+5 işlemini yap."
      ],
      rozet: false,
      dogru: "Doğru. Kasa açıldı. Mühür kırılıyor."
    }
  ],

  final: {
    baslik: "Dijital zarf",
    mesaj: "BURAYA GÖKTUĞ'UN BERİL İÇİN YAZDIĞI ÖZEL MESAJ GELECEK.\n\nİstediğin kadar satır yazabilirsin.",
    adim: "BURAYA HAZİNE AVININ SON AŞAMASINA GEÇİRECEK METİN GELECEK.",
    sifre: "ÖRNEK-SİFRE"
  }
};
