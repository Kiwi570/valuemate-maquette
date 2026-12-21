/* Textes écrits côte à côte (fr, en) dans _suivi/textes/*.mjs, versés dans donnees/textes/<langue>.json. */
import fs from 'node:fs'; import { pathToFileURL } from 'node:url'; import path from 'node:path';
const out = { fr: {}, en: {} };
const poser = (o, cle, v) => { const p = cle.split('.'); const d = p.pop(); let n = o; for (const k of p) n = n[k] ||= {}; n[d] = v; };
for (const f of fs.readdirSync('_suivi/textes').sort()) { const m = (await import(pathToFileURL(path.resolve('_suivi/textes', f)).href)).default; for (const [k, [a, b]] of Object.entries(m)) { if (/'/.test(a)) console.log('apostrophe droite :', k); poser(out.fr, k, a); poser(out.en, k, b.replace(/(\w)'(\w)/g, '$1’$2')); } }
for (const l of ['fr', 'en']) fs.writeFileSync(`donnees/textes/${l}.json`, JSON.stringify(out[l], null, 2) + '\n');
