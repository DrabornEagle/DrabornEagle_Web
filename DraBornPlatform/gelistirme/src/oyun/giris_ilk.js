// Geliştirme: kafayı çizip ilk boşlukta bekleyen oyuncu; yol gösteren kesikli çizgi tahtada nasıl duruyor
import { baslat } from './baslat.js'; import { KUR } from './kur.js'; import { Bot } from './bot.js';
baslat({ ...KUR, hazirOnce: o => { const b = new Bot(o, {}), tik = o.tik.bind(o); b.ilkBekle = 1.0; b.kopru = () => null; o.tik = dt => { if (o.asama !== 'oyna') b.adim(Math.min(0.05, dt)); tik(dt); }; } });
