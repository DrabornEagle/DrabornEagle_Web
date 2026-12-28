// Fizik için sadece silginin boyutları ve dinlenme konumu gerekir.
import { Vector3 } from 'three';
import { OLUK } from './dunya.js';
export const SILGI = { en: 0.15, boy: 0.055, yuk: 0.042 };                       // m (uzun kenar, kısa kenar, kalınlık)
export const SILGI_YERI = new Vector3(0.98, OLUK.y + SILGI.yuk / 2, 0.092);                // olukta durduğu yer (orta noktası)
