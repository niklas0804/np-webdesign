#!/usr/bin/env node
/*
 * Prüfung und Aufnahmen zum Kunden-Test, Fall „Handwerk“ (Storyboard docs/storyboard-kunden-test-handwerk.md) nach docs/screens/phase-3/.
 * Prüft: Umschalter per Tastatur, Zähler am Ende (5 Taps, 4 Wischer gegen 1 Tap), Notdienstnummer über der Daumenzone, Knopf in der Daumenzone,
 * Pause, Rückweg zum Barbershop, Ruhige Ansicht, ohne JavaScript, kein Überlauf ab 320 px, keine Konsolenfehler.
 * Voraussetzung: npm run build, Playwright mit Chromium.  Aufruf:  NODE_PATH=$(npm root -g) node scripts/kundentest-handwerk-shots.cjs
 */
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', 'dist');
const OUT = path.resolve(__dirname, '..', 'docs', 'screens', 'phase-3');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let u = q.url.split('?')[0]; if (u === '/') u = '/index.html';
  const f = path.join(ROOT, u);
  if (fs.existsSync(f) && fs.statSync(f).isFile()) { r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); } else { r.writeHead(404); r.end(); }
});
let failed = 0;
const check = (name, ok, info = '') => { if (!ok) failed += 1; console.log(`${ok ? '✓' : '✗'} ${name}${info !== '' ? ` · ${info}` : ''}`); };
const handy = (width, height) => ({ viewport: { width, height }, isMobile: true, hasTouch: true });
const pc = { viewport: { width: 1440, height: 900 } };

srv.listen(0, async () => {
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const b = await chromium.launch();
  const open = async (name, o) => {
    const c = await b.newContext(o); const p = await c.newPage(); p.errs = [];
    p.on('pageerror', (e) => p.errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') p.errs.push(m.text()); });
    await p.goto(base, { waitUntil: 'load' }); await p.waitForTimeout(1200);
    return p;
  };
  const zumTest = (p) => p.evaluate(() => scrollTo({ top: scrollY + document.querySelector('.kt-fall').getBoundingClientRect().top - 80, behavior: 'instant' }));
  const breite = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  /* Lage von Nummer und Knopf zur Daumenzone, Text innerhalb der Karte */
  const lage = (p) => p.evaluate(() => {
    const f = document.querySelector('[data-fall="handwerk"]'); const r = (s) => f.querySelector(s).getBoundingClientRect();
    return {
      nummerDrueber: r('[data-tel]').bottom <= r('[data-phone="b"] [data-zone]').top, knopfDrin: r('[data-call]').top >= r('[data-phone="m"] [data-zone]').top,
      textFrei: r('.hm-text').bottom <= r('[data-phone="m"] [data-label]').top, zeile: r('.kt-sim').width <= r('.kt-phone').width && f.querySelector('.kt-sim').scrollWidth <= f.querySelector('.kt-sim').clientWidth,
      kopf: [...f.querySelectorAll('[data-count]')].every((e) => e.getBoundingClientRect().right <= e.closest('.kt-phone').getBoundingClientRect().right - 8),
      marke: (() => { const x = r('[data-phone="m"] [data-label]'); const y = r('[data-phone="m"] [data-zone] span'); return x.right <= y.left || x.bottom <= y.top; })(),
      zaehler: [...f.querySelectorAll('[data-count]')].map((e) => e.textContent).join(' | '),
    };
  });
  const lauf = async (name, o, bilder) => {
    const p = await open(name, o); await zumTest(p); await p.waitForSelector('[data-kt][data-ready]'); await p.waitForTimeout(500);
    await p.focus('[value="barbershop"]'); await p.keyboard.press('ArrowRight');
    const t0 = Date.now();
    for (const [t, bild] of bilder) { const w = t - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); await p.screenshot({ path: path.join(OUT, `${bild}.png`) }); }
    const w = 9500 - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w);
    const l = await lage(p);
    check(`${name}: Zähler`, l.zaehler === 'Taps 5 · Scrollen 4 × | Taps 1 · Scrollen 0 ×', l.zaehler);
    check(`${name}: Nummer über, Knopf in der Daumenzone, Texte frei`, l.nummerDrueber && l.knopfDrin && l.textFrei && l.zeile && l.kopf && l.marke, JSON.stringify(l));
    check(`${name}: Auflösung sichtbar`, await p.evaluate(() => +getComputedStyle(document.querySelector('[data-kt-res]')).opacity === 1));
    check(`${name}: kein Überlauf`, (await breite(p)) <= 0);
    await p.click('[data-run="both"]'); await p.waitForTimeout(700); await p.click('[data-pause]');
    const z = () => p.evaluate(() => document.querySelector('[data-fall="handwerk"] [data-fing]').style.transform + document.querySelector('[data-fall="handwerk"] [data-count]').textContent);
    const z1 = await z(); await p.waitForTimeout(1500); check(`${name}: Pause hält an`, z1 === (await z()));
    await p.focus('[value="handwerk"]'); await p.keyboard.press('ArrowLeft'); await p.waitForTimeout(900);
    check(`${name}: zurück zum Barbershop`, await p.evaluate(() => { const [x, y] = ['barbershop', 'handwerk'].map((k) => document.querySelector(`[data-fall="${k}"]`).offsetHeight); return x > 0 && y === 0; }), await p.getAttribute('[data-kt]', 'data-view'));
    check(`${name}: keine Konsolenfehler`, !p.errs.length, p.errs.join(' / '));
    await p.context().close();
  };
  const still = async (name, o, bild) => {
    const p = await open(name, o); await p.check('[value="handwerk"]', { force: true }); await zumTest(p); await p.waitForTimeout(400);
    const l = await lage(p);
    check(`${name}: Standbild`, l.nummerDrueber && l.knopfDrin && l.textFrei && l.kopf && l.marke && l.zaehler.startsWith('Taps 5'), JSON.stringify(l));
    check(`${name}: kein Überlauf`, (await breite(p)) <= 0);
    if (bild) await (await p.$('.kt-demo')).screenshot({ path: path.join(OUT, `${bild}.png`) });
    await p.context().close();
  };
  await Promise.all([
    lauf('Handy 390', handy(390, 844), [[1300, 'mobil-390-kunden-test-handwerk-1-start'], [5250, 'mobil-390-kunden-test-handwerk-2-nummer'], [8200, 'mobil-390-kunden-test-handwerk-3-massarbeit']]),
    lauf('Handy 320', handy(320, 640), [[8200, 'mobil-320-kunden-test-handwerk']]),
    lauf('Computer 1440', pc, [[6400, 'desktop-1440-kunden-test-handwerk']]),
  ]);
  await Promise.all([
    still('Ruhig 1440', { ...pc, reducedMotion: 'reduce' }, 'desktop-1440-kunden-test-handwerk-ruhig'),
    still('Ruhig 390', { ...handy(390, 844), reducedMotion: 'reduce' }),
    still('Ohne JavaScript 390', { ...handy(390, 844), javaScriptEnabled: false }, 'mobil-390-kunden-test-handwerk-ohne-js'),
  ]);
  await b.close(); srv.close();
  console.log(failed ? `\n✗ ${failed} Befunde` : '\n✓ Fall „Handwerk“ ohne Befund'); process.exit(failed ? 1 : 0);
});
