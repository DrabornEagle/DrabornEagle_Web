# Devam

Son güncelleme: 2026-12-30

## Durum

- DraBornCraft Pixel `/DraBornCraft-Pixel/` klasöründe, Sürümü oyun deposundan eşitleme getirir. Kaynağı `DrabornEagle/DraBornCraft-Pixel` deposu, burada elle düzenlenmez.
- `draborncraft-pixel-web-sync.yml` oyun deposunun son GitHub yayınını indirir, SHA-256 ile doğrular ve klasörü yeniler. GitHub zamanlayıcısı akışı saatlerce atladığı için sitedeki diğer akışlar bitince de çalışır, elle de açılır. Yayın yokken hiçbir şeye dokunmaz. İlk yayın oyun deposunda Actions, "Yayın", "Run workflow" ile açılır.
- DraBornPS ve DraBornGames sıralamasında ikinci oyun DraBornCraft-Pixel. Kapağı `DraBornPS/assets/wallpapers/dkd-craft-umbrax.webp`.
- DraBornCraft2D v0.1 `/DraBornCraft2D/` klasöründe. Kaynağı `DrabornEagle/DraBornCraft2D` deposu, burada elle düzenlenmez.
- `draborncraft2d-web-sync.yml` oyun deposunun `live` dalını kopyalar (her saatin 41. dakikası, ya da elle). `live` dalı 2026-12-30'da oluştu.
- DraBornPS ve DraBornGames sıralamasında üçüncü oyun DraBornCraft2D. Kapağı `DraBornPS/assets/wallpapers/dkd-craft2d-gokyutan.webp`.
- `assetlinks.json` içine `com.draborneagle.craft2d` kaydı eklendi.
- DraBornGames'teki DraBornCraft kartının kapağı `DraBornPS/assets/wallpapers/dkd-craft-pixel.webp`, kart Pixel oyununa yönlenir.
- `DraBornCraft2D-Pixel` ayrı bir oyundur, bu işte dokunulmadı.

- Run, Runner ve Platform artık DraBornGames altında. Run eşitlemesi DraBornGames/DraBornRun/dist içinden yapılır. Bilgi sayfaları ve ortak dosyalar eşitleme dışında tutulur.

- DraBornRun v0.2 `/DraBornRun/` adresinde yayında (yapı 261229.1119).
- `drabornrun-web-sync.yml` oyun deposundaki `DraBornRun/dist/` klasörünü kopyalar. Her saatin 27. dakikasına kurulu, ama GitHub geciktirebilir (benzer DraBornSurvival akışı yaklaşık 8 saatte bir çalışıyor).
- Eşitleme 2026-12-29 11:25 UTC'de elle başlatıldı; yeni yapıyı siteye yazdı ve Pages yayınını başlattı, ikisi de başarılı. Hemen eşitlemek için Actions, "DraBornRun web sync", "Run workflow".
- DraBornPS Games ve DraBornGames artık DraBornSurvival, DraBornCraft-Pixel, DraBornCraft2D, DraBornRun, DraBornRunner ve DraBornPlatform ile başlıyor. İki yeni konsol kapağı `DraBornPS/assets/wallpapers/` altında.
- `CLAUDE.md` ve bu dosya oluşturuldu.
- DraBornRun gizlilik, koşullar, hesap silme ve destek sayfaları `DraBornGames/DraBornRun/` klasöründe, dördü de yayında açılıyor. `DraBornRun/` içine konmaz: eşitleme siler ve o adres telefonda uygulamayı açar. Oyun, Ayarlar sayfasından bunlara bağlanır.
- Hesap silme formu doğrudan oyun sunucusuna gider (giriş, sonra silme); yerel sunucuda uçtan uca denendi.

## Sırada

- DraBornCraft2D Google Play'e yüklenirse Play imza anahtarının SHA-256 özetini `assetlinks.json` kaydına ekle.

- Google Play'e ilk yüklemeden sonra Play uygulama imzalama anahtarının SHA-256 özetini `.well-known/assetlinks.json` içindeki `com.draborneagle.run` kaydına ekle (eskisini silmeden).
- `drabornrun-web-sync` akışının zamanlanmış ilk çalışmasını kontrol et.
