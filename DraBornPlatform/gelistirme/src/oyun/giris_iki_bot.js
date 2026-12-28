import { baslat } from './baslat.js'; import { botla } from './baslat_bot.js';
import { bolumTahta } from './bolum_tahta.js'; import { bolumSinif } from './bolum_sinif.js'; import { Cizgi3B } from './cizgi3b.js';
import * as gok from '../sahne/gok.js'; import * as sinif from '../sahne/sinif.js'; import * as tahta from '../nesne/tahta.js'; import * as tebesir from '../nesne/tebesir.js'; import * as sokak from '../sahne/sokak.js'; import * as bogaz from '../sahne/bogaz.js';
baslat({ moduller: { gok, sinif, sokak, bogaz, tahta, tebesir }, bolumler: [bolumTahta, bolumSinif], C3: Cizgi3B, hazirOnce: o => { botla(o); } });
