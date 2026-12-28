import { Bot } from './bot.js';
/** Oyunu robotla oynat; kayıt window.durum.kayit içinde birikir */
export function botla(oyun, sec = {}) { const bot = new Bot(oyun, sec), tik = oyun.tik.bind(oyun); oyun.tik = dt => { bot.adim(Math.min(0.05, dt)); tik(dt); oyun.durum.bot = bot.plan ? bot.plan.faz : 'bekle'; oyun.durum.kayit = sec.kaydet === false ? null : bot.kayit; }; return bot; }
