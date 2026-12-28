// Geliştirme: açılış sözü ve ilk kafa (robotla)
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js';
baslat({ ...KUR, hazirOnce: o => { botla(o, { ilkBekle: 3.2 }); } });
