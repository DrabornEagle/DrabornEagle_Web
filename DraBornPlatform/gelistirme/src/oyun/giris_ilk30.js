// Geliştirme: ilk 30 saniye, robotla (yalnız tahta ve sınıf)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js';
baslat({ ...KUR, hazirOnce: o => { botla(o, { bekle: 1.6 }); } });
