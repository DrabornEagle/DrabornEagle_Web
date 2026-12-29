# Devam

Son güncelleme: 2026-12-29

## Durum

- DraBornCraft v0.1 `/DraBornCraft/` klasöründe. Kaynağı `DrabornEagle/DraBornCraft` deposudur; burada elle düzenleme. `draborncraft-web-sync.yml` her saatin 41. dakikasına kurulu (GitHub geciktirebilir), hemen eşitlemek için Actions, "DraBornCraft web sync", "Run workflow".
- `/DraBornCraft/` artık gerçek bir sayfa: `dkd-legacy-games.mjs`, `vercel.json` ve `games-sync.yml` içindeki eski yönlendirme ve kopyalama kaldırıldı. `dkd-search-identity.mjs` bu sayfayı olduğu gibi bırakır, çünkü launcher dosyayı özetinden doğrular.
- DraBornCraft 2D Pixel ayrı bir oyundur, `/DraBornCraft2D-Pixel/` klasöründe durur. `/DraBornGames/DraBornCraft/` ona yönlendirir. DraBornGames sayfasında ikisinin de kartı var.
- Run, Runner ve Platform artık DraBornGames altında. Run eşitlemesi DraBornGames/DraBornRun/dist içinden yapılır. Bilgi sayfaları ve ortak dosyalar eşitleme dışında tutulur.

- DraBornRun v0.2 `/DraBornRun/` adresinde yayında (yapı 261229.1119).
- `drabornrun-web-sync.yml` oyun deposundaki `DraBornRun/dist/` klasörünü kopyalar. Her saatin 27. dakikasına kurulu, ama GitHub geciktirebilir (benzer DraBornSurvival akışı yaklaşık 8 saatte bir çalışıyor).
- Eşitleme 2026-12-29 11:25 UTC'de elle başlatıldı; yeni yapıyı siteye yazdı ve Pages yayınını başlattı, ikisi de başarılı. Hemen eşitlemek için Actions, "DraBornRun web sync", "Run workflow".
- DraBornPS Games ve DraBornGames artık DraBornSurvival, DraBornRun, DraBornRunner ve DraBornPlatform ile başlıyor. İki yeni konsol kapağı `DraBornPS/assets/wallpapers/` altında.
- `CLAUDE.md` ve bu dosya oluşturuldu.
- DraBornRun gizlilik, koşullar, hesap silme ve destek sayfaları `DraBornGames/DraBornRun/` klasöründe, dördü de yayında açılıyor. `DraBornRun/` içine konmaz: eşitleme siler ve o adres telefonda uygulamayı açar. Oyun, Ayarlar sayfasından bunlara bağlanır.
- Hesap silme formu doğrudan oyun sunucusuna gider (giriş, sonra silme); yerel sunucuda uçtan uca denendi.

## Sırada

- `draborncraft-web-sync` akışının ilk çalışmasını kontrol et.
- Google Play'e ilk yüklemeden sonra Play uygulama imzalama anahtarının SHA-256 özetini `.well-known/assetlinks.json` içindeki `com.draborneagle.run` kaydına ekle (eskisini silmeden).
- `drabornrun-web-sync` akışının zamanlanmış ilk çalışmasını kontrol et.
