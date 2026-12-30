// Public discovery pages only: exclude private app routes, retired pages,
// aliases and exports that declare a different canonical URL.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { dkdAssertStructuredData } from './dkd-search-structured-data.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://www.draborneagle.com';
const directories = [
  '', 'DogancanKartal', 'Hakkimizda', 'Support', 'DraBornGames',
  'DraBornGames/LastMile', 'DraBornGames/shifterror', 'DraBornQuiz', 'DraBornGarage',
  'DraBornGate', 'DraBornGames/DraBornLand/Office',
  'DraBornGames/DraBornWorld', 'DraBornGames/DraBornVerse', 'DraBornGames/DraBornLand',
  'DraBornGames/DraBornLands', 'DraBornCraft2D', 'DraBornCraft2D-Pixel', 'DraBornCraft-Pixel', 'DraBornSurvival', 'DraBornGames/DraBornRun', 'DraBornGames/DraBornRun/info', 'DraBornGames/DraBornRun/privacy',
  'DraBornGames/DraBornRun/terms', 'DraBornGames/DraBornRun/account-deletion', 'DraBornGames/DraBornRun/support', 'DraBornSea', 'DraBornNews', 'DraBornOdds',
  'DraBornOdds/App', 'DraBornPark', 'DraBornPortal', 'DraBornPortal/App',
  'DraBornSeries', 'DraBornStyle', 'DraBornBuy', 'DraBornZikir', 'DraBornAPK', 'draborngo', 'DraBornChalk',
  'DraBornStudio', 'DraBornStudio/Coconut-app', 'DraBornStudio/Banana-edits', 'DraBornStudio/clipboard-app'
];
const sitemapPath = resolve(root, 'sitemap.xml');
const previous = existsSync(sitemapPath) ? readFileSync(sitemapPath, 'utf8') : '';
const previousDates = new Map([...previous.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .map(match => [match[1], match[2]]));
const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let boundaries = new Set();
try {
  const shallow = resolve(root, git(['rev-parse', '--git-path', 'shallow']));
  if (existsSync(shallow)) boundaries = new Set(readFileSync(shallow, 'utf8').trim().split(/\s+/));
} catch { /* Exported source archives may not include .git. */ }

const excludesIndexing = directive => /\b(?:noindex|none)\b/i.test(directive);

function assertIndexablePage(html, url) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] ?? '';
  const canonicals = [...head.matchAll(/<link\b(?=[^>]*\srel\s*=\s*["']canonical["'])[^>]*\shref\s*=\s*["']([^"']+)["']/gi)];
  if (canonicals.length !== 1 || canonicals[0][1] !== url) {
    throw new Error(`Expected one self-referencing canonical: ${url}`);
  }
  const robots = [...head.matchAll(/<meta\b(?=[^>]*\sname\s*=\s*["'](?:robots|googlebot)["'])[^>]*\scontent\s*=\s*["']([^"']*)["']/gi)];
  if (robots.some(([, directive]) => excludesIndexing(directive))) {
    throw new Error(`Sitemap page forbids indexing: ${url}`);
  }
  if (/<meta\b(?=[^>]*\shttp-equiv\s*=\s*["']refresh["'])(?=[^>]*\scontent\s*=\s*["'][^"']*;\s*url\s*=)/i.test(head)) {
    throw new Error(`Sitemap page uses a refresh redirect: ${url}`);
  }
  dkdAssertStructuredData(html, url);
}

function modifiedAt(sources, url) {
  try {
    // Actual local/export changes are significant; never stamp unchanged URLs
    // with the sitemap generation date.
    if (git(['diff', 'HEAD', '--name-only', '--', ...sources])) return new Date().toISOString().slice(0, 10);
    const line = git(['log', '-1', '--format=%H %cI', '--', ...sources]);
    const [sha, timestamp] = line.split(' ');
    // A shallow boundary looks like an initial commit touching every file.
    // It is not reliable evidence of when those files were last modified.
    if (sha && !boundaries.has(sha)) return new Date(timestamp).toISOString().slice(0, 10);
  } catch { /* Keep an existing verified date when Git history is unavailable. */ }
  return previousDates.get(url);
}

const entries = directories.map(directory => {
  const url = `${origin}/${directory ? directory + '/' : ''}`;
  const file = directory ? `${directory}/index.html` : 'index.html';
  if (!existsSync(resolve(root, file))) throw new Error(`Missing public page: ${file}`);
  assertIndexablePage(readFileSync(resolve(root, file), 'utf8'), url);
  const sources = directory ? [directory] : ['index.html', 'DraBornPS/index.html', 'DraBornPS/js', 'DraBornPS/css', 'DraBornPS/games'];
  return { url, lastmod: modifiedAt(sources, url) };
});
if (new Set(entries.map(entry => entry.url)).size !== entries.length) throw new Error('Duplicate sitemap URL.');

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + entries.map(({ url, lastmod }) => `  <url>\n    <loc>${url}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ''}  </url>\n`).join('')
  + '</urlset>\n';

if (process.argv.includes('--check')) {
  if (previous !== xml) throw new Error('Sitemap is out of date. Run node scripts/dkd-search-sitemap.mjs.');
} else writeFileSync(sitemapPath, xml);

if (process.argv.includes('--check-live')) {
  // Run after deployment: redirects, errors and conflicting canonicals must
  // not silently turn a valid XML file into an inaccurate discovery list.
  const queue = [...entries];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let entry; (entry = queue.shift());) {
      const response = await fetch(entry.url, { signal: AbortSignal.timeout(25000), redirect: 'manual' });
      if (response.status !== 200) throw new Error(`${entry.url}: HTTP ${response.status}`);
      if (excludesIndexing(response.headers.get('x-robots-tag') ?? '')) throw new Error(`${entry.url}: HTTP indexing excluded`);
      assertIndexablePage(await response.text(), entry.url);
      console.log(`200 indexable ${entry.url}`);
    }
  }));
}
console.log(`${entries.length} public canonical URLs: sitemap ${process.argv.includes('--check') ? 'verified' : 'updated'}.`);
