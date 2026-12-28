#!/usr/bin/env node
// Kaynak girişi ve çıktı HTML'i. --web ile büyük dosyalar ayrı, varsayılan tek dosya.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const [giris, cikti] = process.argv.slice(2);
const web = process.argv.includes('--web');
const kok = import.meta.dirname;
const hedef = path.dirname(path.resolve(cikti));
const arayuz = path.join(kok, 'src/oyun/arayuz');
const ana = path.resolve(giris) === path.join(kok, 'src/oyun/giris.js');
const ayar = {
  bundle: true, write: false, format: 'iife', target: 'es2020',
  loader: { '.bin': 'binary', '.webp': 'binary', '.jpg': 'binary', '.png': 'binary', '.m4a': 'binary', '.mp3': 'binary', '.glb': 'binary', '.glsl': 'text', '.json': 'json' },
  minify: process.argv.includes('--kucult'), legalComments: 'none',
  nodePaths: [path.join(kok, 'node_modules')],
  define: { 'process.env.NODE_ENV': '"production"', 'process.env.TEB_DIL': '"tr"' }
};
const isci = {
  name: 'isci', setup(b) {
    b.onResolve({ filter: /^isci:/ }, q => ({ path: path.resolve(q.resolveDir, q.path.slice(5)), namespace: 'isci' }));
    b.onLoad({ filter: /.*/, namespace: 'isci' }, async q => {
      const y = await esbuild.build({ ...ayar, entryPoints: [q.path], minify: true });
      return { contents: y.outputFiles[0].text, loader: 'text' };
    });
  }
};
// Siteye kökün tamamı taşınıyor. Aynı veriyi farklı adlarla iki kez kopyalama.
const harici = {
  name: 'dosya-adresleri', setup(b) {
    b.onLoad({ filter: /\.(bin|m4a)$/ }, q => {
      if (q.path.endsWith('sonda.bin')) return; // Isik kurucusu bu küçük dokuyu eşzamanlı okur.
      const url = './' + path.relative(hedef, q.path).split(path.sep).join('/');
      return { contents: url, loader: 'text' };
    });
  }
};
function gom(js) {
  return js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
}
const derle = async (g, sec = {}) => (await esbuild.build({ ...ayar, entryPoints: [g], ...sec })).outputFiles[0].text;
const oyun = await esbuild.build({
  ...ayar, entryPoints:[path.resolve(giris)], plugins:web?[isci,harici]:[isci],
  ...(web && {splitting:true, format:'esm', outdir:hedef, entryNames:'tebesir', chunkNames:'paketler/[name]-[hash]'})
});
const js = oyun.outputFiles[0].text;
fs.mkdirSync(hedef, { recursive: true });
const oku = f => fs.readFileSync(path.join(arayuz, f), 'utf8');
let html = ana ? oku('index.html') : oku('../deneme.html');
if (ana) {
  const css = await derle(path.join(arayuz, 'stil.css'), { loader: { '.woff2': 'dataurl' } });
  const kapak = await derle(path.join(arayuz, 'kapak.js'), { loader: { '.webp': 'dataurl' } });
  html = html.replace('/*STIL*/', () => css).replace('/*KAPAK*/', () => gom(kapak));
}
const lisans = ['LICENSE', 'LICENSE-three', 'LICENSE-fflate', 'LICENSE-PatrickHand']
  .map(ad => fs.readFileSync(path.resolve(kok, '..', ad), 'utf8')).join('\n').replaceAll('--', '—');
html = html.replace('<!doctype html>', () => '<!doctype html>\n<!--\n' + lisans + '\n-->\n');
if (web) {
  const surum = createHash('sha256').update(js).digest('hex').slice(0, 12);
  const dizin=path.join(hedef,'paketler');
  fs.mkdirSync(dizin,{recursive:true});
  const yeni=new Set(oyun.outputFiles.map(f=>f.path));
  for(const f of oyun.outputFiles) fs.writeFileSync(f.path,f.contents);
  for(const ad of fs.readdirSync(dizin)) {
    const yol=path.join(dizin,ad);
    if (/^(?:chunk|ucboyut)-[0-9A-Z]{8}\.js$/.test(ad) && !yeni.has(yol)) fs.unlinkSync(yol);
  }
  const onYukle=[...js.matchAll(/from\s*["'](\.\/paketler\/[^"']+\.js)["']/g)]
    .map(m=>'<link rel="modulepreload" href="'+m[1]+'">').join('\n  ');
  html=html.replace('</head>',()=>onYukle+'\n</head>');
  html = html.replace('<script>/*KOD*/</script>', '<script type="module" src="./tebesir.js?v=' + surum + '" onerror="ileti(\'Oyun dosyası indirilemedi. Bağlantını kontrol et.\')"></script>');
} else {
  html = html.replace('/*KOD*/', () => gom(js));
}
fs.writeFileSync(cikti, html);
console.log(cikti, Buffer.byteLength(html), 'bayt', web ? '+ tebesir.js ' + Buffer.byteLength(js) + ' bayt' : '');
