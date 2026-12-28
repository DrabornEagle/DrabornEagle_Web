# DraBornPlatform web sürümü

Bu sürüm, [Avenox Tebeşir](https://github.com/avenoxai/opus-astra-oyunlar/tree/e133627b791d7c398aec366c2af3bad117945919/tebesir-oyunu) projesinin MIT lisanslı kaynakları üzerine kuruludur. Oyun varlıkları ve sesler kaynak projeden gelir. Menü, telefon kontrolleri, hafif çizim modu, yükleme düzeni ve tarayıcı testleri bu uyarlama için eklendi.

| Ek bileşen | Kullanım | Lisans |
|---|---|---|
| Patrick Hand, Fontsource paketi | Türkçe menü ve yardım ekranları | [SIL OFL 1.1](LICENSE-PatrickHand) |
| fflate | Tarayıcının desteklemediği sıkıştırmayı açma | [MIT](LICENSE-fflate) |
| Playwright | Geliştirme, test ve menü dokularının hazırlanması | Apache-2.0 |

Aşağıdaki not, kaynak projenin ilk sürümündeki varlıkları ve üretim koşullarını anlatır.

---

# Kaynaklar

Oyunda internetten indirilmiş model, doku, görsel, yazı tipi ya da ses yok. Görüntü kodla çizilir; sınıfın ve sokağın modeli ile ışık haritaları da filmin kendi kodundan çıktı. Üretilen varlıkların hepsi sestir ve hepsi yarışmanın üretim köprüsüyle (`arac/uret.mjs`) yapıldı.

Harcanan toplam: **143,17 kredi** (sınır 1.500), 28 üretim. Son sayım: 27 Aralık 2026, 04:33.

## 1. Kütüphaneler

| Kütüphane | Sürüm | Lisans | Telif satırı | Nerede |
|---|---|---|---|---|
| three.js | 0.188.0 | MIT | Copyright © 2010-2026 three.js authors | Oyunun içinde gömülü |
| esbuild | 0.28.2 | MIT | Copyright (c) 2020 Evan Wallace | Yalnız derleme aracı, oyunun içinde yok |

## 2. Filmden alınanlar

Kaynak: `referans/tebesir/`. Lisans: MIT, Copyright (c) 2026 Avenox. Kopyası `gelistirme/src/`, `gelistirme/bake/` ve `gelistirme/varlik/` içinde.

| Parça | Dosya | Oyunda ne yapıldı |
|---|---|---|
| Sınıf modeli ve ışık haritası | `varlik/sinif.bin`, `varlik/sinif_isik.bin`, `src/sahne/sinif*` | Olduğu gibi. Adamın bastığı yüzeyler modelden ölçüldü (`oyun/bolum_sinif_zemin.json`). |
| Sokak ve ışık haritası | `varlik/sokak_isik.bin`, `src/sahne/sokak*` | Olduğu gibi. Çatı yolu çatı üçgenlerinden çıkarıldı (`oyun/cati_veri.json`). |
| Boğaz: deniz, kıyılar, tekneler | `src/sahne/bogaz*` | Sahnenin parçaları oyuna açıldı. Oyuncunun köprüsü bizim. |
| Gök ve gün ışığı | `src/sahne/gok.js`, `src/cekirdek/isik.js`, `varlik/sonda.bin` | Olduğu gibi. Saati oyundaki yer belirler. |
| Galaksi ve kara delik | `src/sahne/galaksi*` | Filmin sözleri kapatıldı, kamera ve tebeşir oyuna bağlandı, dik ekran düzeltildi. |
| Tahta, tebeşir, silgi, toz | `src/nesne/*` | Tahtaya oyuncunun çizgisi, adamın katmanı ve bölgesel silme eklendi. |
| Tebeşir el yazısı | `src/yazi/*` | Olduğu gibi. Harfler kodla çizilir, yazı tipi yoktur. |
| Çekirdek: ışık, kamera, zaman, desen | `src/cekirdek/*` | Olduğu gibi. |
| Sesler | `varlik/ses/el.m4a`, `saat.m4a`, `gecis_zil.m4a` | Tıklar, saat ve zil. Sınıf havası ile avlu serçeleri `ort_sinif.m4a` içine karıştırıldı. |

## 3. Üstüne yazılanlar

Hepsi `gelistirme/src/oyun/` içinde, bu oyun için yazıldı. Yalnız `dunya.js`, filmin `src/uygulama.js` dosyasından uyarlandı.

| Parça | Dosya |
|---|---|
| Oyun akışı, sayfa, sonuç tahtası | `oyun.js`, `baslat.js`, `kur.js`, `dunya.js`, `bakis.js`, `sonuc.js`, `kalip.html` |
| Çöp adam: kafayı oyuncu çizer, hareketler kodla | `adam.js` |
| Fizik ve yol | `fizik.js`, `hat.js` |
| Çizgi: tahtada ve üç boyutta | `tahta_ciz.js`, `cizgi3b.js` |
| Bölümler | `bolum_tahta.js`, `bolum_sinif.js`, `bolum_cati.js`, `bolum_bogaz.js`, `bolum_uzay.js`, `bolum_son.js` |
| Oyuncunun çizgisinden örülen köprü | `bogaz_kopru.js` |
| Göğe çıkan kafalar, göğün açılması | `bogaz_gok.js`, `bogaz_goge.js` |
| Köprüden geçen arabalar ve lambalar | `bogaz_trafik.js` |
| Yol boyunca yazılan masal | `masal.js` |
| Bölümler arası sıçrama | `sicra.js` |
| Tahtadan çıkarken çerçevede kırılan çizgi | `kopus.js` |
| Takılana yazısız yol çizgisi | `oneri.js` |
| Yüklerken ısıtma ve yan iş parçacığı | `isit.js`, `isci_sokak.js` |
| Ses motoru ve canlı tebeşir sesi | `ses.js` |
| Geliştirme robotu, denemeler ve benzetim (oyunun içinde yok) | `bot.js`, `baslat_bot.js`, `giris_*.js`, `dene_*.js`, `../../sim/` |

## 4. Üretilen sesler

Hepsi yarışmanın üretim köprüsüyle (`arac/uret.mjs`) metinden üretildi. Ham kayıt ve istek `uretim/<no>/` içinde, istek metinleri `gelistirme/varlik/oyunses/KAYNAK.md` içinde. Ham sesler sonra kesildi, süzüldü ve düzeyleri eşitlendi. Dosyalar `gelistirme/varlik/oyunses/` içinde.

### Müzik

| No | Dosya | Ne | Ham süre | Kredi |
|---|---|---|---|---|
| 002 | `m_cati.m4a` | Çatılar: koşan yaylılar, saz, klarnet | 80 sn | 11,63 |
| 004 | `m_tahta.m4a` | Tahta: çello ve müzik kutusu | 60 sn | 8,72 |
| 005 | `m_bogaz.m4a` | Boğaz: yaylılar, kanun, saz, korno | 80 sn | 11,63 |
| 007 | `m_sinif.m4a` | Sınıf: klarnet ve pizzicato yaylılar | 60 sn | 8,72 |
| 011 | `m_uzay.m4a` | Uzay: ağır, derin yaylılar | 60 sn | 8,72 |
| 014 | `m_son.m4a` | Son: tek piyano | 60 sn | 8,72 |
| 027 | `kaybetti.m4a` | Kaybetme, üstüne kodla kanun | 8 sn | 1,17 |
| 028 | `kazandi.m4a` | Kazanma, üstüne kodla kanun | 10 sn | 1,46 |

### Efekt ve ortam

| No | Dosya | Ne | Ham süre | Kredi |
|---|---|---|---|---|
| 001 | `tebesir.m4a` (ilk yarı) | Yavaş çekilen tebeşir | 12 sn | 5,70 |
| 003 | `tebesir.m4a` (ikinci yarı) | Hızlı karalayan tebeşir | 12 sn | 5,70 |
| 006 | `silgi.m4a`, `silgi_geliyor.m4a` içinde | Tahtayı silen keçe silgi | 10 sn | 4,80 |
| 008 | `ort_sinif.m4a` | Boş sınıfın havası | 15 sn | 7,10 |
| 009 | `dokunus.m4a` | Tebeşirin tahtaya değmesi | 5 sn | 2,40 |
| 010 | `kopru.m4a` | Köprünün örülmesi | 6 sn | 2,90 |
| 012 | `ort_cati.m4a` | Çatıda rüzgar ve uzak şehir | 24 sn | 11,40 |
| 013 | `ort_bogaz.m4a` | Gece denizi | 24 sn | 11,40 |
| 015 | `delik.m4a` | Kara delik, üstüne kodla hava emişi | 9 sn | 4,30 |
| 016 | `toz.m4a` | Tebeşir tozu | 2,5 sn | 1,20 |
| 017 | `silgi_geliyor.m4a` | Yaklaşan dev silgi | 5 sn | 2,40 |
| 018 | `vur.m4a` | Silginin tahtaya vurması | 2 sn | 1,00 |
| 019 | `cam.m4a` | Açılan pencere | 4 sn | 1,90 |
| 020 | `cerceve.m4a` | Tahtanın ahşap çerçevesi | 2,5 sn | 1,20 |
| 021 | `yagmur.m4a` | Kiremitte yağmur | 14 sn | 6,70 |
| 022 | `gok.m4a` | Uzak gök gürültüsü | 6 sn | 2,90 |
| 023 | `vapur.m4a` | Vapur düdüğü | 6 sn | 2,90 |
| 024 | `marti.m4a` | Martılar | 6 sn | 2,90 |
| 025 | `kirildi.m4a` | Kırılan tebeşir | 1,5 sn | 0,70 |
| 026 | `kiremit.m4a` | Kiremitte ayak sesi | 6 sn | 2,90 |

Müzik 60,77 kredi, efekt ve ortam 82,40 kredi.

## 5. Kodla yapılan sesler

Kredi harcanmadı.

| Dosya | Nasıl |
|---|---|
| `uyan.m4a`, `sevin.m4a`, `kenar.m4a`, `saskin.m4a`, `dus.m4a`, `kafa.m4a` | Adamın mırıltısı. Filmin tebeşir fiziği kodundan sentezlendi, perdesi elle çizildi. |
| `topla.m4a` | Tebeşir çubuğu ve kanun teli sentezi |
| `damla.m4a`, `gerilim.m4a` | Sentez |
| `ger_kece.m4a`, `ger_tel.m4a`, `nabiz.m4a` | Silgi yaklaşırken: keçe hışırtısı, titreyen tel, hızlanan nabız. Sentez. |
| `vin.m4a`, `pat.m4a` | Silginin oluktan kalkması ve tahtaya konması. Sentez. |
| `kabar.m4a`, `gumbur.m4a`, `ruzgar.m4a` | Çatıdan Boğaz'a sıçrayış, iniş ve büyük uçuştaki rüzgar. Sentez. |
| `ort_uzay.m4a` | Filmin uzay sesi yeniden sentezlendi |
| `zil.m4a` | Filmin zil sesinden kesildi |
| Eldeki tebeşirin sesi | Hazır kayıt çalmaz. Elin hızına ve basıncına göre `tebesir.m4a` taneciklerinden o anda kurulur. |

## 6. Lisans metni (MIT)

three.js, esbuild ve filmin kaynak kodu için, yukarıdaki telif satırlarıyla birlikte geçerlidir:

```text
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```
