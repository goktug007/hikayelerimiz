/*
  GİZLİ DOSYA: 24032025  -  İÇERİK DOSYASI
  Yazıları, cevapları, ipuçlarını değiştirebilirsin; dosyanın yapısını (süslü ve köşeli parantez, virgül, tırnak) bozma.
  Yazının içinde çift tırnak kullanacaksan başına \ koy.  Yeni satır için \n yaz.
  [[Böyle]] yazdığın kısım karartılmış görünür, dokununca açılır.
  ipuclari: sırayla açılan ipuçları.  detayIpucu: 3 yanlış cevaptan sonra çıkan "Detaylı ipucu" düğmesinin içeriği.
  rozet: çözülünce "çözülen deliller" listesinde görünen yazı (false yazarsan görünmez).  harf: sadece son delilde rozetin yanında görünen not.
  ilerlemeKaydi: true ise sayfa yenilenince kaldığı yerden devam eder, false ise her yenilemede baştan başlar.
  gorsel: depoya yüklediğin görselin adı (depo herkese açıktır, görseller de açık olur).
*/
window.DOSYA = {
  "ad": "GİZLİ DOSYA: 24032025",
  "ilerlemeKaydi": true,
  "giris": {
    "baslik": "Vaka dosyası açıldı",
    "hikaye": [
      "Gece geç saatti. Masanın üstünde mühürlü bir dosya duruyordu ve kapağında sadece bir sayı yazıyordu: 24032025.",
      "Dosyada on delil var. Hazineyi saklayan kişi her sayfaya sadece iki kişinin bildiği bir iz bırakmış. Dosyayı çözebilecek tek kişi: Dedektif Beril.",
      "Bazı satırlar karartılmış. [[Karartılmış satırlara dokunarak açabilirsin.]] Hazırsan soruşturmayı başlat."
    ],
    "dugme": "Soruşturmayı başlat"
  },
  "yanlis": "Bu cevap dosyayla uyuşmuyor. Tekrar dene, dedektif.",
  "asamalar": [
    {
      "baslik": "Delil 1",
      "hikaye": "Dosyanın ilk sayfasında kırmızı kalemle çevrilmiş tek bir şifre var. Başka açıklama yok, sadece kenara düşülmüş bir not:\n\nPHOWHP\n\nNot: \"Latin alfabesi, 26 harf. Her harf, kendisinden üç sonraki harfle değiştirilmiş.\"",
      "gorsel": "",
      "soru": "Şifreyi çöz ve çıkan kelimeyi yaz.",
      "cevaplar": [
        "meltem",
        "meltem caddesi"
      ],
      "ipuclari": [
        "Şifreli her harften alfabede üç harf GERİYE git. P'den üç geri: M.",
        "Çıkan kelime aynı zamanda yaz akşamları denizden esen serin rüzgârın adı.",
        "Her şey bir caddede başladı. Caddenin adı rüzgârın adıyla aynı."
      ],
      "rozet": "MELTEM",
      "harf": "[1→13]",
      "dogru": "Doğru. İlk delil dosyaya işlendi."
    },
    {
      "baslik": "Delil 2",
      "hikaye": "İkinci sayfada, daktiloyla basılmış tek bir satır var. Satırın altında kısa bir not:\n\nRHGZHBLMF EVIRXR GIG\n\nNot: \"Alfabe tersten yazılmış: A=Z, B=Y, C=X... Kelimelerin sırası da ters çevrilmiş.\"",
      "gorsel": "",
      "soru": "Satırı çöz ve çıkan adı yaz.",
      "cevaplar": [
        "trt verici istasyonu",
        "trt verici istasyon",
        "trt verici",
        "antalya trt verici istasyonu"
      ],
      "ipuclari": [
        "Önce alfabeyi iki satır yaz: ilkini A'dan Z'ye, ikincisini Z'den A'ya. Şifreli harfi üstte bul, altındaki harf doğru olandır.",
        "Satırın son kelimesini ilk kelime yap, sonra kelimelerin sırasını düzelt. GIG, çözülünce üç harfli bir kısaltma çıkıyor.",
        "Bu yer, yayınları bütün şehre gönderen bir istasyon. İkimiz de oraya çıkmayı hiç unutamadık."
      ],
      "rozet": "TRT VERİCİ İSTASYONU",
      "harf": "[4→7] [18→12]",
      "dogru": "Doğru. İkinci delil de dosyaya işlendi."
    },
    {
      "baslik": "Delil 3",
      "hikaye": "Üçüncü sayfa bir sayı dizisi:\n\n14 21 13 1   16 15 18 20\n\nSayfanın altına küçük bir not iliştirilmiş: \"Her sayı, alfabedeki bir harfin sırası. A=1, B=2, C=3 ... Z=26. Üç boşluk iki kelimeyi ayırıyor.\"",
      "gorsel": "",
      "soru": "Sayıları harfe çevir ve çıkan adı yaz.",
      "cevaplar": [
        "numa port",
        "numaport",
        "numa port otel",
        "numa port hotel"
      ],
      "ipuclari": [
        "Sayıyı alfabedeki sırasıyla harfe çevir: A=1, B=2... 14, alfabenin 14. harfi.",
        "Sayıları tek tek harfe çevirip yan yana yaz. Üç boşluk, iki kelime çıkacağını söylüyor.",
        "Orada margarita içmiştik ve çok sevmiştik."
      ],
      "rozet": "NUMA PORT",
      "harf": "[7→11]",
      "dogru": "Doğru. Üçüncü delil de dosyaya işlendi."
    },
    {
      "baslik": "Delil 4",
      "hikaye": "Dördüncü sayfa, eski bir telsiz kayıt kâğıdı. Üzerinde sadece nokta ve çizgiler var:\n\n-.-. . -. -. . - / -.- --- -.-- ..-\n\nKâğıdın kenarında bir tablo duruyor:\n\nA .-   B -...   C -.-.   D -..   E .   F ..-.   G --.\nH ....   I ..   J .---   K -.-   L .-..   M --   N -.\nO ---   P .--.   Q --.-   R .-.   S ...   T -   U ..-\nV ...-   W .--   X -..-   Y -.--   Z --..\n\nNot: \"Harfler boşlukla, kelimeler / işaretiyle ayrılmış.\"",
      "gorsel": "",
      "soru": "Sinyali çöz ve çıkan adı yaz.",
      "cevaplar": [
        "cennet koyu"
      ],
      "ipuclari": [
        "Bu Mors alfabesi. Tablodan her nokta-çizgi grubunu bir harfe çevir.",
        "İlk grup -.-. : tabloda C. Eğik çizgiden önce bir kelime, sonra bir kelime daha var.",
        "Çıkan ilk kelime bir cennetin adı. Burası bizim koyumuz."
      ],
      "rozet": "CENNET KOYU",
      "harf": "[9→9]",
      "dogru": "Doğru. Dördüncü delil dosyada."
    },
    {
      "baslik": "Delil 5",
      "hikaye": "Beşinci sayfada eski bir cep telefonunun tuş vuruşları gibi sayı grupları var:\n\n77 88 444 222 55 0 222 44 444 66 2\n\nNot: \"Tuş takımı: 2=ABC 3=DEF 4=GHI 5=JKL 6=MNO 7=PQRS 8=TUV 9=WXYZ. Bir tuşa kaç kez basıldıysa, o tuştaki o sıradaki harf yazılmış. 0 = boşluk.\"",
      "gorsel": "",
      "soru": "Tuş vuruşlarını çöz ve çıkan adı yaz.",
      "cevaplar": [
        "quick china",
        "quickchina"
      ],
      "ipuclari": [
        "Örnek: 77, 7 tuşuna iki kez basmak. 7 tuşunda P-Q-R-S var, ikinci harf Q.",
        "Her grup bir harf. 88: 8 tuşu (T-U-V) ikinci harf U. Sıfır, iki kelimeyi ayırıyor.",
        "İkinci kelime bir ülkenin adı. Burası ikimizin en sevdiği restoran."
      ],
      "rozet": "QUICK CHINA",
      "harf": "[3→4] [8→8]",
      "dogru": "Doğru. Beşinci delil de çözüldü."
    },
    {
      "baslik": "Delil 6",
      "hikaye": "Altıncı sayfada bir tarih etiketi var ama rakamlar tuhaf:\n\nGÜN: 10000\nAY: 110\n\nNot: \"Bu sayılar sadece 0 ve 1 kullanıyor.\"",
      "gorsel": "",
      "soru": "Tarihi yaz. (Gün ve ay.)",
      "cevaplar": [
        "16 haziran",
        "haziran 16",
        "16.06",
        "16/06",
        "16 06",
        "16 6",
        "1606",
        "16.6",
        "16/6"
      ],
      "ipuclari": [
        "Bu, ikilik sayı sistemi. Sağdan sola her basamak 1, 2, 4, 8, 16 değerinde. 1 olan basamakları topla.",
        "10000 = 16. 110 = 4 + 2 = 6.",
        "Yılın altıncı ayı, yazın ilk ayı. Bu, motoru aldığımız gün."
      ],
      "rozet": "16 HAZİRAN",
      "harf": "",
      "dogru": "Doğru. Altıncı delil dosyaya işlendi."
    },
    {
      "baslik": "Delil 7",
      "hikaye": "Yedinci sayfa, zikzak çizgilerle dolu bir kâğıt. Harfler iki satıra dağıtılmış, sonra satırlar arka arkaya yazılmış:\n\nSOGPBPNEU\n\nNot: \"Zikzak (iki raylı) şifre: Yazı harf harf bir üst, bir alt satıra yerleştirilmiş. Önce üst satır, sonra alt satır okunmuş. Örnek: ASKIM yazısında üst satır A-K-M, alt satır S-I. Şifre: AKMSI. Boşluklar silinmiş.\"",
      "gorsel": "",
      "soru": "Şifreyi çöz ve çıkan adı yaz.",
      "cevaplar": [
        "sponge pub",
        "spongepub"
      ],
      "ipuclari": [
        "Şifrenin ilk yarısı üst satır, ikinci yarısı alt satır. Yarıyı bulmak için harf sayısını ikiye böl, tek sayıysa üst satır bir fazladır.",
        "Üst satırdan bir, alttan bir harf alarak sırayla birleştir. Boşlukları kendin koy.",
        "Burası ilk Halloween'i kutladığımız yer."
      ],
      "detayIpucu": "Şifre 9 harf. İlk 5 harf (SOGPB) üst satır, son 4 harf (PNEU) alt satır. Sırayla üstten bir, alttan bir harf alıp yan yana yaz: S-P, O-N, G-E, P-U, B. Çıkan dokuz harf iki kelime: 6 harf + 3 harf.",
      "rozet": "SPONGE PUB",
      "harf": "[1→1] [6→6]",
      "dogru": "Doğru. Yedinci delil çözüldü."
    },
    {
      "baslik": "Delil 8",
      "hikaye": "Sekizinci sayfadan bir arşiv kartı çıktı. Kartın üstünde sadece sayı çiftleri var:\n\n4-1   3-4   2-11   5-10   1-1   3-2   1-2\n\nKartın arkasındaki not: \"Her çift: delil numarası - harf sırası. Sayfanın üstündeki 'çözülen deliller' kutusundaki cevaplardan o harfi al. Boşluklar sayılmaz.\"",
      "gorsel": "",
      "soru": "Çıkan harfleri sırayla yan yana yaz. Hangi ad çıkıyor?",
      "cevaplar": [
        "casa mue",
        "casamue"
      ],
      "ipuclari": [
        "4-1: dördüncü delilin cevabının 1. harfi. 3-4: üçüncü delilin cevabının 4. harfi. Böyle devam et.",
        "Çıkan yedi harf iki kelime oluşturuyor: 4 harf ve 3 harf.",
        "Birlikte gittiğimiz bir restoranın adı."
      ],
      "detayIpucu": "İlk çift 4-1: dördüncü delilin cevabı CENNET KOYU, ilk harfi C. İkinci çift 3-4: NUMA PORT, dördüncü harf A. Üçüncü çift 2-11: TRT VERİCİ İSTASYONU, boşlukları saymadan 11. harf. Aynı şekilde devam et.",
      "rozet": "CASA MUE",
      "harf": "[7→2] [3→5]",
      "dogru": "Doğru. Sekizinci delil dosyada."
    },
    {
      "baslik": "Delil 9",
      "hikaye": "Dokuzuncu sayfadaki şifre anahtar kelimeli bir yöntemle yazılmış (Vigenère):\n\nYECVS XMQL\n\nNot: \"Anahtar kelime, bu dosyanın ilk delilinde çözdüğün kelime. Harflerin sayısı: A=0, B=1, C=2 ... Z=25. Anahtarın harflerini şifrenin altına sırayla, gerekirse tekrar ederek yaz. Her şifreli harften, altındaki anahtar harfin sayısı kadar GERİYE git (sayı eksiye düşerse alfabenin sonundan devam et). Örnek: şifre SFX, anahtar ABC. S-0=S, F-1=E, X-2=V. Çözüm: SEV. Boşluklar atlanır, anahtar sadece harflerde ilerler.\"",
      "gorsel": "",
      "soru": "Şifreyi çöz ve çıkan adı yaz.",
      "cevaplar": [
        "marco lama",
        "marcolama"
      ],
      "ipuclari": [
        "Anahtar kelime, birinci delilin cevabı. Şifrenin altına tekrar tekrar yaz.",
        "Şifrenin ilk beş harfi bir kelime, son dört harfi diğer kelime.",
        "Birlikte gittiğimiz, en sevdiğimiz tatlıcının adı."
      ],
      "detayIpucu": "Anahtar MELTEM: M=12, E=4, L=11, T=19, E=4, M=12. Şifreli harften bu sayıyı çıkar. İlk harf: Y(24) - 12 = 12 = M. İkinci harf: E(4) - 4 = 0 = A. Üçüncü harf: C(2) - 11 = -9, alfabenin sonundan devam: R. Böyle devam et.",
      "rozet": "MARCO LAMA",
      "harf": "[5→10]",
      "dogru": "Doğru. Dokuzuncu delil çözüldü."
    },
    {
      "baslik": "Delil 10",
      "hikaye": "Son delil, dosyanın en derin katı. Sayfada tek bir şifre var:\n\nUHOMEGC FNUD\n\nNot: \"Bu şifre iki kat örtülmüş. Önce anahtar kelimeyle yazılmış (Vigenère), sonra alfabe tersine çevrilmiş (A=Z, B=Y...). Anahtar kelime dördüncü delilin cevabı, boşluk olmadan. Çözmek için ters sırayla ilerle: önce alfabeyi tersine çevir, sonra anahtarı geriye çıkar. Daha önce kullandığın iki yöntem de burada.\"",
      "gorsel": "",
      "soru": "İki katı da çöz ve çıkan adı yaz.",
      "cevaplar": [
        "doyaran gölü",
        "doyaran golu",
        "doyaran"
      ],
      "ipuclari": [
        "Önce Atbash: şifrenin her harfini alfabede tersine çevir (A=Z, B=Y, C=X...).",
        "Sonra Vigenère: anahtar CENNETKOYU. Çıkan harflerden anahtar harflerin sayısını çıkar (A=0, B=1...).",
        "Çıkan iki kelimeden ilki 7, ikincisi 4 harfli. İlk kez motorla keşfe çıktığımız yerin adı."
      ],
      "detayIpucu": "Önce ters alfabe: U→F, H→S. Sonra anahtar CENNETKOYU: C=2, E=4. İlk harf: F(5) - 2 = 3 = D. İkinci harf: S(18) - 4 = 14 = O. İlk iki harf DO. Böyle devam et.",
      "rozet": "DOYARAN GÖLÜ",
      "harf": "[7→3]",
      "dogru": "Doğru. On delilin hepsi tamam. Son mühür kaldı."
    },
    {
      "baslik": "Son delil: Mühür",
      "hikaye": "On delil dosyada. Zarfın mührü bir cümleyle açılıyor ve o cümle cevapların içine saklanmış.\n\nSayfanın üstündeki \"çözülen deliller\" kutusuna bak. Her cevabın yanına bu kez küçük notlar eklendi: [a→b]. Anlamı: o cevabın a. harfi (boşluklar sayılmaz), mühür cümlesinin b. harfidir.\n\nBütün harfleri yerlerine diz.",
      "gorsel": "",
      "soru": "Mühür cümlesi nedir? (İki kelime.)",
      "cevaplar": [
        "seni seviyorum",
        "seniseviyorum"
      ],
      "ipuclari": [
        "Toplam 13 harf var: ilk dört harf birinci kelime, sonraki dokuz harf ikinci kelime.",
        "Her not için: cevabın a. harfini bul, cümlede b. sıraya yaz. Örnek: MELTEM [1→13]: MELTEM'in 1. harfi M, cümlenin 13. harfi.",
        "Bu cümle, ikimizin birbirine en çok söylediği şey."
      ],
      "rozet": false,
      "harf": "",
      "dogru": "Doğru. Mühür kırılıyor..."
    }
  ],
  "final": {
    "baslik": "Dijital zarf",
    "mesaj": "BURAYA GÖKTUĞ'UN BERİL İÇİN YAZDIĞI ÖZEL MESAJ GELECEK.\n\nİstediğin kadar satır yazabilirsin.",
    "adim": "BURAYA ASIL HAZİNENİN YERİNE GİDECEK METİN GELECEK.",
    "sifre": "ÖRNEK-SİFRE"
  }
};
