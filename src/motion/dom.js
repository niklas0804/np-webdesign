/** Kleine DOM-Helfer ohne GSAP, damit Unterseiten das Menü laden können, ohne die Animationsbibliothek mitzuziehen. */
export const root = document.documentElement;
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
