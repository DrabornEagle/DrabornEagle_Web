// Ayrı iş parçacığı: sokağın ağları (yaklaşık 1 sn'lik saf hesap) sınıf kurulurken yanda kurulur.
import { kurulum } from '../sahne/sokak/kurulum.js';
const k = kurulum(), B = new Set(), g = new Set(), gez = o => { if (!o || typeof o !== 'object' || g.has(o)) return; g.add(o); if (ArrayBuffer.isView(o)) { B.add(o.buffer); return; } for (const v of Object.values(o)) gez(v); }; gez(k); postMessage(k, [...B]);
