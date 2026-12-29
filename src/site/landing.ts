// What moves on the landing: the explorer of ships and the leagues. Ported from Shackles of War (see LICENSE next to this file).
export {}; // a module: its names are its own
const $ = <E extends HTMLElement>(selector: string) => document.querySelector<E>(selector)!;
const calm = matchMedia('(prefers-reduced-motion: reduce)'), small = matchMedia('(max-width: 960px)');

// --- ships ---

type Ship = { art: string; tier: number; name: string; faction: string; rarity: string; abilities: string[]; facts: [string, string][]; stats: { name: string; text: string; share: number }[] };
const cards = [...document.querySelectorAll<HTMLButtonElement>('[data-ship]')], ships = cards.map((card) => JSON.parse(card.dataset.ship!) as Ship);
const showcase = $('[data-ship-detail]'), art = $('[data-detail-art]'), image = $<HTMLImageElement>('[data-detail-image]'), tall = $<HTMLSourceElement & HTMLElement>('[data-detail-image-mobile]');
const search = $<HTMLInputElement>('[data-ship-search]'), scroll = $('[data-roster-scroll]'), roster = $('[data-ships-grid]');
const MOVES = ['is-animating-exit-next', 'is-animating-exit-prev', 'is-animating-enter-next', 'is-animating-enter-prev'];
let ship = 0, way: 'next' | 'prev' = 'next', settle = 0;

const node = (tag: string, text = '', className = '') => Object.assign(document.createElement(tag), { textContent: text, className });

function describe({ tier, name, faction, rarity, abilities, facts, stats }: Ship) {
  showcase.dataset.rarity = String(tier);
  $('[data-detail-faction]').textContent = faction;
  $('[data-detail-name]').textContent = name;
  $('[data-detail-rarity]').textContent = rarity;
  $('[data-detail-abilities]').replaceChildren(...abilities.map((line) => node('li', line)));
  $('[data-detail-facts]').replaceChildren(...facts.map(([label, value]) => { const row = node('div'); row.append(node('dt', label), node('dd', value)); return row; }));
  $('[data-detail-stats]').replaceChildren(...stats.map(({ name: label, text, share }) => {
    const row = node('div'), bar = node('i');
    bar.style.setProperty('--share', String(share));
    row.append(node('dt', label), node('dd', text), bar);
    return row;
  }));
}

function choose(index: number, towards = index >= ship ? 1 : -1) {
  if (index === ship) return;
  ship = index;
  way = towards > 0 ? 'next' : 'prev';
  const chosen = ships[index]!;
  describe(chosen);
  clearTimeout(settle);
  art.classList.remove(...MOVES, 'is-unavailable');
  if (!calm.matches) { art.classList.add(`is-animating-exit-${way}`); showcase.classList.add('is-transitioning'); }
  image.alt = chosen.name;
  tall.srcset = `/assets/site/ships/${chosen.art}_mobile.webp`; // first, so that a phone never asks for the wide one
  image.src = `/assets/site/ships/${chosen.art}_desktop.webp`;
  cards.forEach((card, i) => { card.classList.toggle('is-active', i === index); card.setAttribute('aria-pressed', String(i === index)); });
  reveal(cards[index]!);
}

/** Moves only the list, never the page. */
function reveal(card: HTMLElement) {
  if (card.hidden) return;
  const a = card.getBoundingClientRect(), b = scroll.getBoundingClientRect();
  scroll.scrollTop += Math.min(0, a.top - b.top) || Math.max(0, a.bottom - b.bottom);
  scroll.scrollLeft += Math.min(0, a.left - b.left) || Math.max(0, a.right - b.right);
}

image.addEventListener('load', () => {
  if (!showcase.classList.contains('is-transitioning')) return;
  art.classList.remove(...MOVES);
  showcase.classList.remove('is-transitioning');
  art.classList.add(`is-animating-enter-${way}`);
  showcase.classList.add('is-copy-entering');
  settle = window.setTimeout(() => { art.classList.remove(...MOVES); showcase.classList.remove('is-copy-entering'); }, 380);
});
image.addEventListener('error', () => {
  art.classList.remove(...MOVES);
  showcase.classList.remove('is-transitioning');
  art.classList.add('is-unavailable');
});

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();
function filter() {
  const wanted = plain(search.value).trim();
  cards.forEach((card, i) => { card.hidden = !plain(`${ships[i]!.name} ${ships[i]!.faction}`).includes(wanted); });
  const shown = cards.filter((card) => !card.hidden).length;
  $('[data-roster-count]').textContent = `${shown} / ${cards.length}`;
  $('[data-roster-empty]').hidden = shown > 0;
}

cards.forEach((card, i) => card.addEventListener('click', () => choose(i)));
document.querySelectorAll<HTMLElement>('[data-ship-step]').forEach((b) => b.addEventListener('click', () => {
  const by = Number(b.dataset.shipStep);
  choose((ship + by + ships.length) % ships.length, by);
}));
document.querySelectorAll<HTMLElement>('[data-fleet-link]').forEach((a) => a.addEventListener('click', () => choose(ships.findIndex((s) => s.art === a.dataset.fleetLink))));
search.addEventListener('input', () => { filter(); scroll.scrollTop = scroll.scrollLeft = 0; });
$('[data-clear-search]').addEventListener('click', () => { search.value = ''; filter(); search.focus({ preventScroll: true }); });
roster.addEventListener('keydown', (e) => {
  const shown = cards.filter((card) => !card.hidden), at = shown.indexOf(document.activeElement as HTMLButtonElement);
  const columns = small.matches ? 1 : getComputedStyle(roster).gridTemplateColumns.split(' ').length;
  const to = ({ ArrowLeft: at - 1, ArrowRight: at + 1, ArrowUp: at - columns, ArrowDown: at + columns, Home: 0, End: shown.length - 1 } as Record<string, number>)[e.key];
  if (at < 0 || to === undefined) return;
  e.preventDefault();
  shown[Math.max(0, Math.min(shown.length - 1, to))]!.focus();
});
/** On a phone the list is part of the showcase, which fills the screen. */
const settleBrowser = () => (small.matches ? showcase : $('[data-ship-browser-home]')).append($('[data-ship-browser]'));
small.addEventListener('change', settleBrowser);
settleBrowser();
describe(ships[0]!);
filter();

// --- leagues ---

type League = { name: string; lore: string; art: string; style: string; range: string; fill: number };
const picks = [...document.querySelectorAll<HTMLButtonElement>('[data-league]')], stage = $('[data-ranked-stage]'), rail = $('[data-ranked-rail]');
let league = picks.length - 1, switching = 0;

function center(pick: HTMLElement, smooth: boolean) {
  const a = pick.getBoundingClientRect(), b = rail.getBoundingClientRect();
  rail.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
}

function pick(index: number, smooth = true) {
  league = index;
  const { name, lore, art: emblem, style, range, fill } = JSON.parse(picks[index]!.dataset.league!) as League;
  stage.style.cssText = style;
  $<HTMLImageElement>('[data-ranked-badge]').src = emblem;
  $('[data-ranked-title]').textContent = name;
  $('[data-ranked-lore]').textContent = lore;
  $('[data-ranked-range]').textContent = range;
  $('[data-ranked-counter]').textContent = `${index + 1} / ${picks.length}`;
  $('[data-ranked-fill]').style.transform = `scaleX(${fill})`;
  picks.forEach((p, i) => { p.classList.toggle('is-active', i === index); p.setAttribute('aria-selected', String(i === index)); });
  center(picks[index]!, smooth);
  if (!smooth || calm.matches) return;
  stage.classList.remove('is-switching');
  void stage.offsetWidth; // starts the animation again
  stage.classList.add('is-switching');
  clearTimeout(switching);
  switching = window.setTimeout(() => stage.classList.remove('is-switching'), 340);
}
const step = (by: number) => pick((league + by + picks.length) % picks.length);

let drag: { x: number; from: number; moved: boolean } | null = null, dragged = false;
picks.forEach((p, i) => p.addEventListener('click', () => { if (!dragged) pick(i); }));
document.querySelectorAll<HTMLElement>('[data-ranked-step]').forEach((b) => b.addEventListener('click', () => step(Number(b.dataset.rankedStep))));
rail.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  e.preventDefault();
  step(e.key === 'ArrowLeft' ? -1 : 1);
  picks[league]!.focus({ preventScroll: true });
});
rail.addEventListener('pointerdown', (e) => {
  dragged = false;
  if (e.pointerType === 'mouse' && e.button === 0) drag = { x: e.clientX, from: rail.scrollLeft, moved: false };
});
window.addEventListener('pointermove', (e) => {
  if (!drag) return;
  drag.moved ||= Math.abs(e.clientX - drag.x) >= 6;
  if (drag.moved) { rail.classList.add('is-dragging'); rail.scrollLeft = drag.from + drag.x - e.clientX; }
});
for (const end of ['pointerup', 'pointercancel'] as const) window.addEventListener(end, () => {
  dragged = !!drag?.moved; // the click that follows a drag chooses nothing
  drag = null;
  rail.classList.remove('is-dragging');
});
stage.addEventListener('pointermove', (e) => {
  const r = stage.getBoundingClientRect();
  stage.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
  stage.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
});
center(picks[league]!, false);
window.addEventListener('load', () => center(picks[league]!, false)); // the faces may have changed its width
