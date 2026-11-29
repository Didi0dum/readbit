import { pickReadingSwap, BLINK } from '../../utils/bunny.js';

const BUNNY_ALT = {
  idle: 'Bunny dozing — no text on the page',
  start: 'Bunny opening the book',
  read: 'Bunny reading behind the book',
  end: 'Bunny almost done — ears perked up',
  done: 'Bunny finished the book, happy',
  error: 'Bunny confused — page cannot be read',
};

const BLINK_MS = 180;

const bunny = document.getElementById('bunny');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let shownPhase = null;
let swapTimer = null;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function showReadingBase() {
  bunny.src = '/bunny/read.svg';
  swapTimer = setTimeout(showReadingSwap, randomBetween(1500, 3000));
}

function showReadingSwap() {
  const name = pickReadingSwap(Math.random(), Math.random());
  bunny.src = `/bunny/reading/${name}.svg`;
  swapTimer = setTimeout(showReadingBase, name === BLINK ? BLINK_MS : randomBetween(1500, 2500));
}

export function showBunny(phase) {
  if (phase === shownPhase) return;
  shownPhase = phase;
  clearTimeout(swapTimer);

  bunny.alt = BUNNY_ALT[phase];
  bunny.dataset.phase = phase;
  bunny.hidden = false;

  if (phase === 'read' && !reducedMotion.matches) {
    showReadingBase();
  } else {
    bunny.src = `/bunny/${phase}.svg`;
  }
}
