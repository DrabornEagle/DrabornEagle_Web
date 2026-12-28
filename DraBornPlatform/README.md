# Tebeşir · DraBornPlatform

[Tarayıcıda oyna](https://www.draborneagle.com/DraBornPlatform/) · [Hafif modda aç](https://www.draborneagle.com/DraBornPlatform/?mod=hafif)

Çöp adama bir kafa çizip parmağını kaldır. Koşmaya başlayınca boşlukları köprülerle birleştir, basamaklara rampa çiz. Tebeşir parçalarını topla ve silgiden kaç. Son bölümde sarmalı silerek arkadaşını kurtar.

## Kontroller

- Telefon ve tablette tek parmakla, bilgisayarda fareyle, kalem destekli cihazlarda kalemle çiz.
- Sağ üstten sesi ve duraklatmayı kontrol edebilirsin. Desteklenen tarayıcılarda ana menüden tam ekranı açabilirsin.
- Ayarlarda çizim sesini, ipuçlarını ve çizginin parmağın biraz üstünde görünmesini değiştirebilirsin. Kafa ve silgi doğrudan parmağını izler.
- Klavyede **P** ile duraklat ve devam et. **Esc** duraklatır, **M** sesi açıp kapatır, **T** çizim sesini değiştirir, **F** tam ekranı açıp kapatır. **R** yeniden başlatma onayını açar.
- Tercihler tarayıcıda saklanır. Ekran yönü değişince oyun sürer. Sekmeden ayrılınca oyun duraklar. Sayfayı yenilemek ilerlemeyi sıfırlar.

## Görüntü ayarları

Otomatik seçim telefonlarda, dokunmatik ekranlarda, veri tasarrufunda ve grafik desteği sınırlı cihazlarda **Hafif** modla başlar. Bu mod altı bölümün oyun mantığını ve çizim fiziğini kullanır. Görüntüyü Canvas 2D ile çizer, 3B ışıklandırmayı ve bazı sinematik geçişleri basitleştirir.

Uyumlu bilgisayarlarda **3B** mod WebGL 2 ile çalışır. Sahne verileri bu mod açılınca indirilir. Güçlü telefonlarda ana menüdeki ayarlardan 3B seçilebilir. Bu sürüm daha fazla işlem gücü ve bellek gerektirir. Yükleme uzarsa **Hafif modda aç** seçeneğini kullan.

## Yerel geliştirme

Node.js 22 veya üzeri ve npm ile bu dizinden çalıştır.

```sh
cd gelistirme
npm ci
npm run build
npm test
npx playwright install chromium
npm run test:web
```

Web testi kendine geçici bir yerel HTTP sunucusu açar. Chromium kuruluysa `CHROMIUM_PATH` ile çalıştırılacak tarayıcı seçilebilir. Belirli bir yayını sınamak için `npm run test:web -- https://www.draborneagle.com/DraBornPlatform/` kullanılabilir. Test ilk köprüyü dokunma olaylarıyla geçer. İleri bölümleri ve sonuçları kontrol etmek için oyun durumunu programlı olarak ilerletir.

Elle denemek için `DrabornEagle_Web` kökünden `python3 -m http.server 8080 --bind 127.0.0.1` çalıştır ve [oyun yolunu](http://127.0.0.1:8080/DraBornPlatform/) aç.

- `gelistirme/src/oyun/giris.js` tarayıcı başlangıcını, giriş olaylarını ve oynatma döngüsünü yönetir.
- `gelistirme/src/oyun/arayuz/` menüyü, yardım ekranını ve ayarları içerir.
- `gelistirme/src/oyun/hafif.js` düşük maliyetli çizimi, `ucboyut.js` isteğe bağlı 3B yüklemeyi sağlar.
- `gelistirme/varlik/` oyunda kullanılan ses ve sahne verilerini içerir. Menü dokuları değişirse `gelistirme` altında `node bake/kapak.mjs` ile bunları yeniden üretip derle.
- `npm run build` web için `index.html`, `tebesir.js` ve `paketler/` dosyalarını üretir. Bu dosyaları kaynaklarla ve `gelistirme/varlik/` ile birlikte yayımla. Tüm bağımlılık yolları görelidir.
- `npm run offline` tek dosyalık sürümü `cikti/Tebesir.html` konumuna yazar. Bu yerel çıktı Git'e eklenmez.

## Kaynak ve lisans

Avenox'un [Tebeşir kaynak kodu](https://github.com/avenoxai/opus-astra-oyunlar/tree/e133627b791d7c398aec366c2af3bad117945919/tebesir-oyunu) üzerinden hazırlanmıştır. [MIT lisansı](LICENSE), diğer bileşenlerin lisans dosyaları ve [kaynak notları](KAYNAKLAR.md) bu klasördedir.
