import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const dkdRepo = new URL('../', import.meta.url);
const dkdSource = new URL('DraBornPS/index.html', dkdRepo);
const dkdTarget = new URL('index.html', dkdRepo);
const dkdRawHtml = await readFile(dkdSource, 'utf8');
const dkdVersion = dkdRawHtml.match(/data-dkd-version="([0-9.]+)"/)?.[1];
if (!dkdVersion) throw new Error('DraBornPS entry point must declare its version.');
const dkdSupportPreloadPath = `js/support-preload.js?v=${dkdVersion}`;
const dkdSupportPreload = `  <script src="${dkdSupportPreloadPath}"></script>\n`;
const dkdVersionScript = "  <script>document.querySelectorAll('.dkd-version').forEach(el=>el.textContent='v'+document.documentElement.dataset.dkdVersion);</script>";
const dkdHtml = dkdRawHtml.includes('js/support-preload.js')
 ? dkdRawHtml
 : dkdRawHtml.replace(dkdVersionScript, `${dkdSupportPreload}${dkdVersionScript}`);
const dkdBaseScript = /<script id="dkd-console-base">[\s\S]*?<\/script>/;
const dkdRootHtml = dkdHtml.replace(dkdBaseScript, '<base href="./DraBornPS/">');

if (!dkdBaseScript.test(dkdHtml) || !dkdHtml.includes("dkdBase.href = '/DraBornPS/'")) {
 throw new Error('DraBornPS entry point must declare its version and shared asset base.');
}
if (!dkdHtml.includes(dkdSupportPreloadPath)) {
 throw new Error('DraBornPS Support instant preloader injection failed.');
}

if (process.argv.includes('--check')) {
 if (await readFile(dkdTarget, 'utf8') !== dkdRootHtml) throw new Error('Root entry point is out of sync with DraBornPS.');
 console.log('DraBornPS root synchronization verified.');
} else {
 await writeFile(dkdSource, dkdHtml);
 await writeFile(dkdTarget, dkdRootHtml);
 console.log(`DraBornPS synchronized to ${fileURLToPath(dkdTarget)} with instant Support preload.`);
}
