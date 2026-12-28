// Erzeugt sw.js mit der Liste aller Dateien und einer Versionskennung aus ihrem Inhalt: node tools/liste.mjs
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
const alle = d => readdirSync(d).flatMap(f => { const p = d + '/' + f; return statSync(p).isDirectory() ? alle(p) : [p]; });
const L = ['index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', ...alle('css'), ...alle('js'), ...alle('vendor')].filter(f => !/LICENSE/.test(f));
const h = createHash('sha256'); for (const f of L) h.update(readFileSync(f));
writeFileSync('sw.js', `/* Automatisch erzeugt von tools/liste.mjs */
const V = 'ki-mathe-${h.digest('hex').slice(0, 10)}';
const DATEIEN = ${JSON.stringify(['./', ...L])};
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(DATEIEN.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ki-mathe-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request))); });
`);
console.log(L.length, 'Dateien');
