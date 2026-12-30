import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const context = {DKD:{}};
for (const name of ['catalog','dkd-games','projects']) {
  runInNewContext(read('DraBornPS/js/' + name + '.js').toString(), context);
}
const {DKD} = context;
const names = array => Array.from(array, entry=>entry.title);

test('The home carousel and games portal start with Survival, Craft-Pixel, Craft2D, Run, Runner and Platform', () => {
  const order = ['DraBornSurvival','DraBornCraft-Pixel','DraBornCraft2D','DraBornRun','DraBornRunner','DraBornPlatform'];
  const games = DKD.catalog.slice(0,order.length);
  assert.deepEqual(names(games), order);
  assert.deepEqual(Array.from(games, game=>game.id),Array.from(DKD.featuredGames.slice(0,order.length)));
  assert.equal(new Set(DKD.catalog.map(game=>game.id)).size, DKD.catalog.length);
  for (const game of games) {
    assert.ok(game.external && game.installed);
    const prefix = ['drabornsurvival','draborncraft-pixel','draborncraft2d'].includes(game.id) ? '/' : '/DraBornGames/';
    assert.equal(game.externalUrl, prefix + game.title + '/');
    assert.ok(read('.' + game.externalUrl + 'index.html').length);
    const art = DKD.artMap[game.art];
    assert.ok(read(art.startsWith('/') ? '.' + art : 'DraBornPS/' + art).length);
  }
  const portal = read('DraBornGames/index.html').toString();
  const links = Array.from(portal.matchAll(/class="dkd-art-link" href="([^"]+)"/g), match=>match[1]);
  assert.deepEqual(links.slice(0,order.length),Array.from(games,game=>game.externalUrl));
  assert.equal(new Set(links).size,links.length);
  for (const name of ['World','Verse','Land','Lands','Craft','Land/Office']) {
    assert.ok(links.includes('./DraBorn'+name+'/'));
  }
  for (const link of links) {
    assert.ok(existsSync(new URL(link.startsWith('/') ? '.'+link+'index.html' : 'DraBornGames/'+link+'index.html', root)),link);
  }
});

test('Projects opens on Sea and uses the requested order, covers and destinations', () => {
  assert.deepEqual(names(DKD.projects), ['Sea','Translate','Series','Office','Odds','Games','Go','Gate','Park'].map(name=>'DraBorn'+name));
  assert.equal(DKD.projectSelection,DKD.projects[0].id);
  for (const project of DKD.projects) {
    assert.ok(read('DraBornPS/'+project.image).length,project.title);
    assert.ok(project.web || project.play || project.android,project.title);
  }
  assert.equal(new URL(DKD.projects[3].web).pathname, '/DraBornGames/DraBornLand/Office/');
});

for (const [path, manifest] of [
  ['DraBornSurvival','version'], ['DraBornGames/DraBornPlatform','version'],
  ['DraBornGames/DraBornRun','version'], ['DraBornGames/DraBornRunner','manifest'],
  ['DraBornGames/DraBornVerse','client'], ['DraBornGames/DraBornLands','version']
]) {
  test(path + ' matches the offline updater manifest', () => {
    const {files} = JSON.parse(read(path+'/'+manifest+'.json'));
    assert.ok(files['index.html']);
    for (const [file,expected] of Object.entries(files)) {
      const data=read(path+'/'+file);
      const hash = createHash('sha256').update(data).digest('hex');
      assert.equal(hash, expected.h ?? expected.sha256 ?? expected, file);
      const size = expected.s ?? expected.size;
      if (size !== undefined) assert.equal(data.length,size,file);
    }
  });
}

test('DraBornCraft2D follows Craft-Pixel and matches its patch list', () => {
  assert.equal(DKD.catalog[2].id, 'draborncraft2d');
  assert.equal(DKD.catalog[2].externalUrl, '/DraBornCraft2D/');
  assert.ok(read('DraBornPS/' + DKD.artMap.craft2d).length);
  const links = Array.from(read('DraBornGames/index.html').toString().matchAll(/class="dkd-art-link" href="([^"]+)"/g), match=>match[1]);
  assert.equal(links[2], '/DraBornCraft2D/');
  const {files, build} = JSON.parse(read('DraBornCraft2D/manifest.json'));
  assert.ok(files.length > 50);
  assert.ok(read('DraBornCraft2D/index.html').toString().includes(`__BUILD="${build}"`));
  for (const {p, h, s} of files) {
    const data = read('DraBornCraft2D/' + p);
    assert.equal(createHash('sha256').update(data).digest('hex'), h, p);
    assert.equal(data.length, s, p);
  }
});

test('DraBornCraft Pixel is second in both lists and its synced copy is complete', () => {
  assert.equal(DKD.catalog[1].id, 'draborncraft-pixel');
  assert.equal(DKD.catalog[1].externalUrl, '/DraBornCraft-Pixel/');
  assert.ok(read('DraBornPS/' + DKD.artMap[DKD.catalog[1].art]).length);
  const links = Array.from(read('DraBornGames/index.html').toString().matchAll(/class="dkd-art-link" href="([^"]+)"/g), match=>match[1]);
  assert.equal(links[1], '/DraBornCraft-Pixel/');
  assert.match(JSON.parse(read('DraBornCraft-Pixel/version.json')).build, /^\d{6}\.\d{4}$/);
  const page = read('DraBornCraft-Pixel/index.html').toString();
  for (const [, file] of page.matchAll(/(?:src|href)="\.\/([^"?#]+)"/g)) assert.ok(read('DraBornCraft-Pixel/' + file).length, file);
});
