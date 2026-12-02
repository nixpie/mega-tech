// Generator statycznej strony (Jamstack): src/ → docs/  (docs/ publikuje GitHub Pages).
// Bez zależności w czasie działania; esbuild (devDependency) tylko minifikuje CSS/JS.
import { mkdir, rm, cp, readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { site } from './src/data/site.mjs';
import { layout } from './src/components/chrome.mjs';
import home from './src/pages/home.mjs';
import udrp1 from './src/pages/udrp1.mjs';
import steel from './src/pages/steel.mjs';
import contact from './src/pages/contact.mjs';
import notfound from './src/pages/notfound.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'docs');
const NB = ' ';

// ───────────────────────────── typografia polska (tylko węzły tekstowe, nie atrybuty ani <script>)
const nw = (x) => `<span class="nw">${x}</span>`;
function fixText(t, plain) {
  t = t
    .replace(/ - /g, ' – ')                                                        // myślnik zamiast dywizu
    .replace(/(\d) (kW|V|bar|dB|mm|kg|Hz|A|m|h)(?![\p{L}\d])/gu, `$1${NB}$2`)      // liczba + jednostka
    .replace(/(Ø) (\d)/g, `$1${NB}$2`)
    .replace(/\b(SIL|Kat\.|Cat\.|PLe|HL|C32) ?(\d)/g, (m, a, b) => `${a}${NB}${b}`) // „SIL 3”, „Kat. 4” nie łamią się
    .replace(/(\d) × (\d)/g, `$1${NB}×${NB}$2`)
    .replace(/\+48 (\d{3}) (\d{3}) (\d{3})/g, `+48${NB}$1${NB}$2${NB}$3`)         // numer telefonu
    .replace(/(\d{3}) (\d{3}) (\d{2}) (\d{2})(?!\d)/g, `$1${NB}$2${NB}$3${NB}$4`) // NIP
    .replace(/(^|[\s(>„"])([aiouwzAIOUWZ]) (?=\S)/g, `$1$2${NB}`);                  // spójniki jednoliterowe
  if (plain) return t;                                                             // <title>, <option>, <textarea>: tylko tekst
  return t
    .replace(/\b((?:UDRP|GDP|GB|SDCS|WMS|PPH)-\d|Mega-Tech)\b/g, (m) => nw(m))     // oznaczenia modeli i nazwa firmy się nie łamią
    .replace(/(\d{1,2}:\d{2}–\d{1,2}:\d{2}|\d+(?:,\d+)?–\d+(?:,\d+)?)/g, (m) => nw(m)); // zakresy: 6–8, 08:00–16:00
}
function typo(html) {
  let plain = false;
  return html
    .split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/g)
    .map((p, i) => {
      if (i % 2) {
        if (/^<(title|option|textarea)[\s>]/i.test(p)) plain = true;
        else if (/^<\/(title|option|textarea)>/i.test(p)) plain = false;
        return p;
      }
      return fixText(p, plain);
    })
    .join('');
}

// ───────────────────────────── CSS / JS
let esbuild = null;
try {
  esbuild = await import('esbuild');
} catch {
  console.warn('! esbuild niezainstalowany – CSS/JS zostaną skopiowane bez minifikacji (npm install).');
}
async function asset(file, loader, define = {}) {
  const src = await readFile(path.join(SRC, 'assets', file), 'utf8');
  const out = esbuild
    ? (await esbuild.transform(src, { loader, minify: true, define, target: loader === 'js' ? 'es2019' : ['chrome90', 'safari14', 'firefox90'] })).code
    : src;
  await writeFile(path.join(OUT, 'assets', file), out);
  return createHash('sha1').update(out).digest('hex').slice(0, 8);
}
// „5 filarów”: story.js + GSAP + ScrollTrigger w jednym pliku ESM z hashem w nazwie.
// Strona ładuje go dopiero na komputerach z dozwolonym ruchem (patrz main.js); bez esbuilda sekcja zostaje statyczna.
async function storyBundle() {
  if (!esbuild) return '';
  const r = await esbuild.build({
    entryPoints: [path.join(SRC, 'assets', 'story.js')],
    bundle: true, minify: true, format: 'esm', target: ['chrome90', 'safari14', 'firefox90'],
    write: false, legalComments: 'eof', logLevel: 'warning',
  });
  const code = r.outputFiles[0].text;
  const file = `story.${createHash('sha1').update(code).digest('hex').slice(0, 8)}.js`;
  await writeFile(path.join(OUT, 'assets', file), code);
  return file;
}

// ───────────────────────────── budowanie
await rm(OUT, { recursive: true, force: true });
await mkdir(path.join(OUT, 'assets'), { recursive: true });
await cp(path.join(SRC, 'public'), OUT, { recursive: true });
const storyFile = await storyBundle();
const v = {
  css: await asset('main.css', 'css'),
  js: await asset('main.js', 'js', storyFile ? { __STORY_FILE__: JSON.stringify(storyFile) } : {}),
  story: storyFile,
};

const pages = [home, udrp1, steel, contact];
function makeCtx(page) {
  const depth = page.path.split('/').filter(Boolean).length;
  const root = page.absoluteLinks ? site.base : '../'.repeat(depth);
  return { site, page, root, v, href: (p) => (root + p) || './', asset: (p) => `${root}assets/${p}` };
}
async function write(rel, content) {
  const file = path.join(OUT, rel);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

for (const page of [...pages, notfound]) {
  const ctx = makeCtx(page);
  const html = typo(layout(ctx, page, page.render(ctx)));
  await write(page.file || path.join(page.path, 'index.html'), html);
}

await write('.nojekyll', '');
if (site.preview) {
  await write('robots.txt', 'User-agent: *\nDisallow: /\n');
} else {
  await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`);
  const urls = pages.map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`);
  await write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}

// ───────────────────────────── kontrola: linki, obrazy, kotwice, duplikaty id
async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const htmlFiles = (await walk(OUT)).filter((f) => f.endsWith('.html'));
const problems = [];
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
const pageIds = new Map();
for (const f of htmlFiles) pageIds.set(f, new Set(idsOf(await readFile(f, 'utf8'))));

for (const f of htmlFiles) {
  const html = await readFile(f, 'utf8');
  const rel = path.relative(OUT, f);
  const ids = idsOf(html);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) problems.push(`${rel}: zduplikowane id: ${[...new Set(dup)].join(', ')}`);
  const is404 = rel === '404.html';
  const refs = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) refs.push(...m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const ref of refs) {
    if (/^(https?:|mailto:|tel:|data:)/.test(ref)) continue;
    const [pathPart, hash] = ref.split('#');
    const clean = pathPart.split('?')[0];
    let target;
    if (!clean) target = f;
    else if (clean.startsWith('/')) {
      if (!clean.startsWith(site.base)) { problems.push(`${rel}: link poza bazą ${site.base}: ${ref}`); continue; }
      target = path.join(OUT, clean.slice(site.base.length));
    } else target = path.resolve(path.dirname(f), clean);
    if (!existsSync(target)) { problems.push(`${rel}: brak pliku dla "${ref}"`); continue; }
    if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
    if (!existsSync(target)) { problems.push(`${rel}: brak index.html dla "${ref}"`); continue; }
    if (hash && target.endsWith('.html') && !pageIds.get(target)?.has(hash)) problems.push(`${rel}: brak kotwicy #${hash} w ${path.relative(OUT, target)}`);
    void is404;
  }
}

const size = (await walk(OUT)).reduce(async (a, f) => (await a) + (await stat(f)).size, Promise.resolve(0));
console.log(`Zbudowano ${htmlFiles.length} stron → docs/  (${(((await size) / 1024) | 0)} KB)  | css ${v.css} js ${v.js} story ${v.story || '-'} | tryb: ${site.preview ? 'PODGLĄD (noindex)' : 'PRODUKCJA (index)'} | ${site.url}`);
if (problems.length) {
  console.error('\nPROBLEMY:\n - ' + problems.join('\n - '));
  process.exit(1);
}
console.log('Kontrola linków, kotwic i identyfikatorów: OK');
