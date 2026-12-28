# DraBornPS v0.7.3

29 Aralık 2026

## Konsol

- Ana sayfada oyun değiştikçe kapak, başlık, tür, açıklama ve kısayollar birlikte değişir. Oyun seçimi dokunmatik kaydırma, yön tuşları ve oyun kumandasıyla çalışır. Welcome Hub, kişisel bileşenleri ve arka plan ayarlarını korur.
- Games ve Library, DraBornSurvival ve DraBornPlatform ile başlar. İki oyun da konsol içinden açılır. Önceki profillerin puanları ve ayarları korunur.
- Projects sırası DraBornSea → DraBornTranslate → DraBornSeries → DraBornOffice → DraBornOdds → DraBornGames → DraBornGo → DraBornGate → DraBornPark. Portal ve Style’ın bağımsız sayfaları korunur.
- DraBornSurvival ve DraBornTranslate için yeni tanıtım görselleri kullanıldı. İki konsol giriş adresi aynı arayüzü sunar.

## Oyun adresleri

World, Verse, Land, Lands ve Craft artık [DraBornGames](https://www.draborneagle.com/DraBornGames/) altında ayrı klasörlerde. Office, DraBornLand/Office altında açılır. Eski giriş adresleri oda parametreleri ve URL parçalarıyla birlikte yeni sayfalara yönlendirilir.

[Kaynak aktarımı](https://github.com/DrabornEagle/DraBornGames/commit/a6ee8195647f8d2d2f714ca83e596661e0e72c13) dört projenin dosyalarını içerir. DraBornLands için [eski web dağıtımının](https://github.com/DrabornEagle/DrabornEagle_Web/tree/d73f2dc0f678c650d3c37c2332d446e6ff569230/DraBornLands) 40 dosyası kurtarıldı. Ayrı Android projesi, sunucu kodu ve özgün kaynak deposu bu dağıtımda bulunmuyor.

## Geri dönüş noktaları

Her iki depoda da `backup/drabornps-pre-v0.7.3-20261229` dalı oluşturuldu.

- [DrabornEagle_Web · ba04e3b](https://github.com/DrabornEagle/DrabornEagle_Web/commit/ba04e3b1b3e7fc62e43fb10ee75997a624523456)
- [DraBornGames · 8cbe00c](https://github.com/DrabornEagle/DraBornGames/commit/8cbe00ce490327b3eead47a20ca1f7fd48217e33)

## Doğrulama

`node --test scripts/dkd-drabornps.test.mjs` komutu katalog sırasını, bağlantıları, kapakları ve çevrimdışı güncelleme listelerindeki dosyaları denetler.
