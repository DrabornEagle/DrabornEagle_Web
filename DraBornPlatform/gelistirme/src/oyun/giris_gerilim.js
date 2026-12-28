// Geliştirme: gerilim ve sessizlik denetimi. Baştan çerçeveden atlayışa (P yok) ya da çatının sonundan rıhtıma
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { botla } from './baslat_bot.js';
baslat({ ...KUR, hazirOnce: o => botla(o, { hizi: 9, bekle: 0.1, kaydet: false }) });
