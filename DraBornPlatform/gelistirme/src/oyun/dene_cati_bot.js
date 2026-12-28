// Çatı bölümünü gerçek oyun çekirdeğiyle robota oynat.
import { baslat } from './baslat.js'; import { botla } from './baslat_bot.js'; import { bolumCati } from './bolum_cati.js'; import { Cizgi3B } from './cizgi3b.js';
import * as gok from '../sahne/gok.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js'; import * as sinif from '../sahne/sinif.js'; import * as tahta from '../nesne/tahta.js'; import * as tebesir from '../nesne/tebesir.js';
document.getElementById('perde')?.remove();
baslat({ moduller: { gok, sinif, sokak, bogaz, tahta, tebesir }, bolumler: [o => { const B = bolumCati(o), X = window.DENE?.X; if (X) { B.basla = B.duraklar.find(d => d.X >= X); const eb = B.basladi; B.basladi = () => { eb(); B.tehlikeX = X - 9; }; } return B; }], C3: Cizgi3B, hazirOnce: o => { botla(o, { kaydet: false }); } });
