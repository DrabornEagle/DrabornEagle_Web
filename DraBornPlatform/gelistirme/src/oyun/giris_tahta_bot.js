import { baslat } from './baslat.js'; import { botla } from './baslat_bot.js';
import { bolumTahta } from './bolum_tahta.js';
import * as gok from '../sahne/gok.js'; import * as sinif from '../sahne/sinif.js'; import * as tahta from '../nesne/tahta.js'; import * as tebesir from '../nesne/tebesir.js';
baslat({ moduller: { gok, sinif, tahta, tebesir }, bolumler: [bolumTahta], hazirOnce: o => { botla(o); } });
