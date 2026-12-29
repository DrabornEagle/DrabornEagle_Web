# Devam

Son güncelleme: 2026-12-29

## Durum

- DraBornRun `/DraBornRun/` adresinde yayında (yapı 261229.0944), 83 dosya özetiyle doğrulandı.
- `drabornrun-web-sync.yml` oyun deposundaki `dist/` klasörünü kopyalar. Her saatin 27. dakikasına kurulu, ama GitHub geciktirebilir (benzer DraBornSurvival akışı yaklaşık 8 saatte bir çalışıyor).
- Eşitleme 2026-12-29 10:41 UTC'de elle başlatıldı: 83 dosya doğrulandı, "Zaten güncel". Hemen eşitlemek için Actions, "DraBornRun web sync", "Run workflow".
- DraBornPS Games ve DraBornGames artık DraBornSurvival, DraBornRun, DraBornRunner ve DraBornPlatform ile başlıyor. İki yeni konsol kapağı `DraBornPS/assets/wallpapers/` altında.
- `CLAUDE.md` ve bu dosya oluşturuldu.
- DraBornRun gizlilik, koşullar, hesap silme ve destek sayfaları `DraBornGames/DraBornRun/` klasöründe. `DraBornRun/` içine konmaz: eşitleme siler ve o adres telefonda uygulamayı açar. Oyun, Ayarlar sayfasından bunlara bağlanır.
- Hesap silme formu doğrudan oyun sunucusuna gider (giriş, sonra silme); yerel sunucuda uçtan uca denendi.

## Sırada

- Bu dal `main` ile birleşince dört sayfanın açıldığını kontrol et; Google Play formlarına bu adresler girilecek.
- Google Play'e ilk yüklemeden sonra Play uygulama imzalama anahtarının SHA-256 özetini `.well-known/assetlinks.json` içindeki `com.draborneagle.run` kaydına ekle (eskisini silmeden).
- `drabornrun-web-sync` akışının zamanlanmış ilk çalışmasını kontrol et.
- İlk oyun güncellemesinde akışın siteye yazma ve yayınlama adımını doğrula; bu adım henüz çalışmadı.
