# DrabornEagle_Web

www.draborneagle.com statik sitesi. GitHub Pages `main` dalından yayınlar.

## Oturum kuralı

Oturum başında DEVAM.md dosyasını oku. Her iş bitince DEVAM.md'yi güncelle ve commit et.

## Yapı

- Her klasör bir sayfa ya da oyundur; `index.html` giriş dosyasıdır.
- `DraBornGames/index.html`: oyun koleksiyonu, elle yazılan kartlar.
- `scripts/`: site haritası, arama kimliği, denetimler ve testler.
- `.github/workflows/`: Pages yayını (`dkd_company_pages.yml`) ve oyun depolarından eşitleme.
- `.well-known/assetlinks.json`: Android uygulama bağlantıları.

## Komutlar

```bash
node --test scripts/*.test.mjs
node scripts/dkd-search-structured-data.mjs
node scripts/dkd-search-sitemap.mjs          # günceller; --check yalnız denetler
python3 -m http.server 8080                  # yerel önizleme
```

Sitenin ortak bir build adımı yoktur. Sığ klonda site haritası tarihleri yanlış çıkabilir, commit etmeden farkına bak.

## Kurallar

- Eşitlenen klasörleri burada elle düzenleme (ör. `DraBornRun/`, `DraBornCraft-Pixel/`). Kaynak deposunda değiştir, eşitleme üzerine yazar.
- Yeni sayfayı `scripts/dkd-search-sitemap.mjs` listesine ekle; sayfanın kendi canonical adresi olsun.
- Oyun kartında mevcut `dkd-` sınıflarını kullan. Metinler Türkçe. İlk altı kartın sırası DraBornSurvival, DraBornCraft-Pixel, DraBornCraft2D, DraBornRun, DraBornRunner ve DraBornPlatform. DraBornPS ile DraBornGames aynı sırayı kullanır.
- `assetlinks.json` içindeki diğer uygulama kayıtlarını koru.
- Şifre, anahtar ya da kullanıcı verisi ekleme.
