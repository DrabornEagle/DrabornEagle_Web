// DraBornCraft Pixel'in son GitHub yayınındaki paketleri indirir, SHA-256 ile doğrular ve
// DraBornCraft-Pixel/ klasörünü onlarla değiştirir. Doğrulanmayan yayın siteye yazılmaz.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'https://github.com/DrabornEagle/DraBornCraft-Pixel/releases/';
const target = fileURLToPath(new URL('../DraBornCraft-Pixel/', import.meta.url));
const read = async url => { const r = await fetch(url, { signal: AbortSignal.timeout(120000) }); if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`); return Buffer.from(await r.arrayBuffer()); };
const list = await fetch(BASE + 'latest/download/manifest.json', { signal: AbortSignal.timeout(60000) });
if (list.status === 404) { console.log('Oyun deposunda henüz yayın yok, klasör olduğu gibi kaldı'); process.exit(0); }
if (!list.ok) throw new Error(`manifest.json: HTTP ${list.status}`);
const { game } = await list.json();
const current = existsSync(target + 'version.json') ? JSON.parse(readFileSync(target + 'version.json', 'utf8')).build : '';
if (current >= game.build) { console.log('Zaten güncel', current); process.exit(0); }
const work = mkdtempSync(join(tmpdir(), 'pixel-')), out = join(work, 'site');
for (const pack of game.packs) {
  if (!pack.url.startsWith(BASE + 'download/') || !/^[a-z0-9]+$/.test(pack.name)) throw new Error('Beklenmeyen paket adresi');
  const zip = await read(pack.url), hash = createHash('sha256').update(zip).digest('hex');
  if (hash !== pack.sha256 || zip.length !== pack.size) throw new Error(`${pack.name} paketi doğrulanamadı`);
  const file = join(work, pack.name + '.zip'); writeFileSync(file, zip); execFileSync('unzip', ['-q', '-o', file, '-d', out]);
}
if (JSON.parse(readFileSync(join(out, 'version.json'), 'utf8')).build !== game.build) throw new Error('Yapı numarası uyuşmuyor');
if (!/rel="canonical" href="https:\/\/www\.draborneagle\.com\/DraBornCraft-Pixel\/"/.test(readFileSync(join(out, 'index.html'), 'utf8'))) throw new Error('Giriş sayfası beklenen sayfa değil');
rmSync(target, { recursive: true, force: true }); cpSync(out, target, { recursive: true }); rmSync(work, { recursive: true, force: true });
console.log(`DraBornCraft Pixel ${game.version} (${game.build}) kopyalandı`);
