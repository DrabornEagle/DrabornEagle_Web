// Tek dosya sürümünde gömülü, web sürümünde bağımsız ve önbelleğe alınabilir.
import { inflateSync } from 'fflate';

export async function oku(kaynak) {
  if (typeof kaynak !== 'string') return kaynak;
  const cevap = await fetch(kaynak);
  if (!cevap.ok) throw new Error(`${cevap.status} • ${kaynak}`);
  return new Uint8Array(await cevap.arrayBuffer());
}

export async function ac(kaynak) {
  const veri = await oku(kaynak);
  let akis;
  try {
    akis = new DecompressionStream('deflate-raw');
  } catch {
    // Eski Safari ve Firefox sürümleri deflate-raw biçimini desteklemiyor.
    return inflateSync(veri);
  }
  return new Uint8Array(await new Response(new Blob([veri]).stream().pipeThrough(akis)).arrayBuffer());
}
