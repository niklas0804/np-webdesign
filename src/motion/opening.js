/**
 * Einstieg von /welten (Blueprint D, Kurskorrektur 11. Oktober 2026): Der Werkplan steht von Anfang an. Er ruht kurz, dann wächst die Zelle
 * von Welt 01 auf Viewport-Größe (t00). Den Hero und die Expansion gibt es hier nicht mehr, sie gehören der Startseite.
 * Die echte Welt liegt dabei schon verdeckt unter der Bühne. Am Ende zeigt die Zelle ein Abbild ihres ersten Blicks an genau derselben
 * Stelle; dann verschwindet die Bühne und die Welt scrollt normal weiter (vorher schob sie sich mit demselben Bild noch einmal herein).
 * Gepinnte Szene, folgt dem Scrollen 1:1 (Scrub). Nur in den Modi desktop und mobile.
 */
import { gsap, ScrollTrigger, $, $$, mode } from './base.js';

/** Mobil: oberer Versatz des Zellenausschnitts in Viewport-px, gleicher Wert wie in scripts/render-previews.cjs */
const FOCUS_M = 120;
/** Mobil: Größe der Aufnahme des Vorschaubilds (scripts/render-previews.cjs) */
const SHOT_M = { w: 390, h: 844 };

export function initOpening() {
  const sec = $('#opening');
  const stage = $('[data-stage]');
  const wp = $('[data-werkplan]');
  /** Der Werkplan ist nach dem Wegscrollen nicht mehr bedienbar; die Hauptüberschrift (H1) bleibt für Hilfstechnik erhalten */
  const setInert = (on) => wp.querySelectorAll('.wp-cells, .wp-statement').forEach((e) => { if (e.inert !== on) e.inert = on; }); // nur bei Wechsel: jedes Setzen berechnet Stile neu
  if (!sec || !stage || !wp) return;

  const grid = $('.wp-grid', wp);
  const centre = $('[data-wp-center]', wp);
  const statement = $('[data-wp-statement]', wp);
  const cells = $$('.wp-cell', wp);
  const cursor = $('[data-wp-cursor]', wp);

  // Der Werkplan steht sofort und ist bedienbar, bis die Zelle zu wachsen beginnt
  gsap.set(wp, { autoAlpha: 1 });

  // Der Cursor im zehnten Platz blinkt sechsmal, sobald die Szene im Bild ist (und noch einmal bei jedem Wiedereintritt)
  if (cursor) {
    ScrollTrigger.create({
      trigger: sec, start: 'top bottom', end: 'bottom top',
      onToggle: (self) => { cursor.classList.remove('is-blink'); if (self.isActive) { void cursor.offsetWidth; cursor.classList.add('is-blink'); } },
    });
  }

  const world1 = document.getElementById($('[data-grow]', sec).dataset.anchor);
  const build = () => {
    // Zielgeometrie im Endzustand messen: Rahmen der Zelle 01, Startform der Wachstums-Maske (t00)
    gsap.set(grid, { clearProps: 'transform' });
    const sr = stage.getBoundingClientRect();
    const frameEl = $('.wp-cell .wp-frame', wp); // erste Zelle = erste sichtbare Welt
    const fr = frameEl.getBoundingClientRect();
    const barH = $('.wp-bar', frameEl).getBoundingClientRect().height;
    const top = fr.top - sr.top + barH;
    const left = fr.left - sr.left; const right = sr.right - fr.right; const bottom = sr.bottom - fr.bottom; // Abstände der Zelle zum Bühnenrand
    // Mobil zeigt die Zelle den Streifen ab FOCUS_M (scripts/render-previews.cjs): die Ebene startet entsprechend nach oben versetzt
    // Der Kopf der Welt steht senkrecht mittig: Bei anderer Bildschirmhöhe rückt das Bild um die halbe Differenz, damit es sich mit dem Abbild deckt
    let focus = 0;
    if (mode === 'mobile') {
      const k = sr.width / SHOT_M.w; const h = SHOT_M.h * k;
      const kopf = [...world1.children].find((e) => e.offsetHeight > 0); // auf kleinen Handys höher als der Bildschirm
      const dy = (Math.max(wp.offsetHeight, kopf ? kopf.offsetHeight : 0) - h) / 2;
      gsap.set($('.grow-art img', stage), { height: h, top: dy, bottom: 'auto' });
      focus = FOCUS_M * k + dy;
    }
    const s = fr.width / sr.width;
    // Jede Lage relativ zum umgebenden Fenster; alle laufen mit derselben Kurve auf 0, deshalb passen sie in jedem Zwischenbild zusammen
    return { aussen: { x: -right, y: -bottom }, innen: { x: right + left, y: bottom + top }, art: { x: 0, y: -focus * s, s } };
  };
  let g = build();

  // ---- t00 · Werkplan → Welt 01: Die Zelle wächst auf Viewport-Größe (Blueprint F, Übergang 1) ----
  const grow = $('[data-grow]', sec);
  const cell1 = $('.wp-cell', wp);
  const others = cells.filter((c) => c !== cell1);
  const rest = [centre, statement, ...others, $('.wp-caption', cell1)].filter(Boolean);
  const H = () => wp.offsetHeight; // 100 svh; die Bühne selbst ist 100 lvh hoch
  const css = (name) => parseFloat(getComputedStyle(sec).getPropertyValue(name));
  const art = $('.grow-art', grow);
  const [aussen, innen] = $$('.grow-fenster', grow);

  // Abbild des ersten Blicks, aufgenommen bevor die Weltmodule animieren: echter Satz in jeder Fenstergröße, anders als ein festes Bild
  const welt = document.createElement('div');
  welt.className = `${world1.className} grow-welt`;
  welt.inert = true;
  [...world1.children].filter((e) => e.offsetTop < stage.offsetHeight).forEach((e) => {
    const k = e.cloneNode(true); // die Weltmodule suchen deshalb section.wNN, nicht dieses Abbild
    [k, ...k.querySelectorAll('*')].forEach((n) => ['id', 'for', 'name', 'role', 'aria-live', 'aria-labelledby'].forEach((a) => n.removeAttribute(a)));
    welt.append(k);
  });
  art.prepend(welt);
  const bild = $('picture', art);

  gsap.set(grow, { autoAlpha: 0 });
  const done = (on) => stage.classList.toggle('is-done', on);
  const tlB = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: sec,
      start: () => 'top+=' + ((css('--expansion') + css('--plan')) / 100) * H() + ' top',
      end: () => '+=' + (css('--grow') / 100) * H(),
      scrub: true,
      invalidateOnRefresh: true,
      onRefreshInit: () => { g = build(); },
      onRefresh: () => { const p = tlB.progress(); tlB.progress(1, true).progress(p, true); },
      onUpdate: (self) => { if (self.progress > 0) setInert(true); },
      onLeave: () => done(true),
      onEnterBack: () => done(false),
      onLeaveBack: () => setInert(false),
    },
  });
  // Die Zelle wächst als Ausschnitt von ihrer Form auf den ganzen Viewport, die übrigen Rahmen treten zurück. Nur transform und opacity.
  const W = { duration: 0.92, ease: 'sine.inOut', immediateRender: true };
  // Vor dem Start der Szene bleibt die Ebene unsichtbar (autoAlpha 0 bei Zeit 0), danach deckt sie die Zelle exakt
  tlB.fromTo(grow, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.001, immediateRender: true }, 0)
     .fromTo(aussen, { x: () => g.aussen.x, y: () => g.aussen.y }, { x: 0, y: 0, force3D: true, ...W }, 0)
     .fromTo(innen, { x: () => g.innen.x, y: () => g.innen.y }, { x: 0, y: 0, force3D: true, ...W }, 0)
     .fromTo(art, { x: () => g.art.x, y: () => g.art.y, scale: () => g.art.s, transformOrigin: '0 0' }, { x: 0, y: 0, scale: 1, force3D: true, ...W }, 0)
     // Das Vorschaubild der Zelle geht früh in das Abbild über
     .fromTo(bild, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25, immediateRender: true }, 0.05)
     .fromTo(rest, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3 }, 0)
     .fromTo($('.wp-bar', cell1), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 0)
     .set({}, {}, 1);

  // Tastatur: Bekommt etwas in der noch verdeckten Welt den Fokus, erst die Bühne freigeben (sonst läge der Fokus unsichtbar darunter)
  world1.addEventListener('focusin', () => { const end = tlB.scrollTrigger.end; if (window.scrollY < end) window.scrollTo(0, Math.ceil(end) + 1); });

  // Koordinate am Cursor (nur Desktop, Maus)
  const coord = $('[data-wp-coord]');
  if (coord && mode === 'desktop') {
    const pad = (n) => String(Math.max(0, Math.round(n))).padStart(4, '0');
    wp.addEventListener('pointermove', (e) => {
      coord.textContent = `x ${pad(e.clientX)} · y ${pad(e.clientY)}`;
      coord.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 16}px)`;
      coord.classList.add('is-on');
    });
    wp.addEventListener('pointerleave', () => coord.classList.remove('is-on'));
  }
}
