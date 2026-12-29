// Generate aliases only in the Pages output. The repository stores one copy of each game.
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
for (const name of ['DraBornRun','DraBornRunner','DraBornPlatform','DraBornWorld','DraBornVerse','DraBornLand','DraBornLand/Office','DraBornLands','DraBornCraft']) {
  const path = '/DraBornGames/' + name + '/';
  const previous = new URL(name + '/', root);
  await readFile(new URL('.' + path + 'index.html', root));
  await mkdir(previous, {recursive:true});
  const file = new URL('index.html', previous);
  const old = await readFile(file, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return '';
  });
  if (old && !old.includes('data-dkd-moved')) throw new Error('Existing page at ' + name);
  await writeFile(file, `<!doctype html><html lang="tr" data-dkd-moved><meta charset="utf-8">
<meta name="robots" content="noindex,follow"><meta name="viewport" content="width=device-width">
<title>DraBornGames</title><link rel="canonical" href="https://www.draborneagle.com${path}">
<script>location.replace("${path}" + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${path}"></noscript>
<a href="${path}">${name} oyununa geç</a></html>`);
  if (!['DraBornLand','DraBornCraft','DraBornRun'].includes(name)) {
    await copyFile(new URL('dkd-retire-game-worker.js', import.meta.url), new URL('sw.js', previous));
  }
}
