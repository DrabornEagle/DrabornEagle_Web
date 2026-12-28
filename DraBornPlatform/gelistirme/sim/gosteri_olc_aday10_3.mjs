#!/usr/bin/env node
// node gelistirme/sim/gosteri.mjs '{"hiz":9}'
import * as esbuild from 'esbuild'; import path from 'node:path'; import { spawnSync } from 'node:child_process';
const D = import.meta.dirname, cikti = path.join(D, '../../gecici/sim/gosteri_olc_aday10_3.cjs'), Y = Object.fromEntries(['.bin', '.webp', '.jpg', '.png', '.m4a', '.mp3', '.glb'].map(u => [u, 'binary'])); Y['.glsl'] = 'text'; Y['.json'] = 'json';
await esbuild.build({ entryPoints: [path.join(D, 'gosteri.js')], bundle: true, outfile: cikti, format: 'cjs', platform: 'node', loader: Y, logLevel: 'error', nodePaths: [path.join(D, '../node_modules')], define: { 'process.env.NODE_ENV': '"production"', 'process.env.TEB_DIL': '"tr"' }, plugins: [{ name: 'vekil', setup(b) { b.onResolve({ filter: /tahta_ciz\.js$/ }, () => ({ path: path.join(D, 'tahta_vekil.js') })); } }] });
spawnSync('node', [cikti], { stdio: 'inherit', cwd: path.join(D, '../..'), env: { ...process.env, NODE_NO_WARNINGS: '1', GOS: process.argv[2] || '{}' } });
