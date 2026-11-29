import { pickReadingAlternate, BLINK } from '../../utils/bunny.js';

const BUNNY_ALT = {
  idle: 'Bunny dozing — no text on the page',
  start: 'Bunny opening the book',
  read: 'Bunny reading behind the book',
  end: 'Bunny almost done — ears perked up',
  done: 'Bunny finished the book, happy',
  error: 'Bunny confused — page cannot be read',
};

const BLINK_MS = 150;

const bunny = document.getElementById('bunny');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let shownPhase = null;
let swapTimer = null;

function randomInterval() {
  return 6000 + Math.random() * 3000;
}

function showReadingBase() {
  bunny.src = '/bunny/read.svg';
  swapTimer = setTimeout(showReadingAlternate, randomInterval());
}

function showReadingAlternate() {
  const name = pickReadingAlternate(Math.random(), Math.random());
  bunny.src = `/bunny/reading/${name}.svg`;
  swapTimer = setTimeout(showReadingBase, name === BLINK ? BLINK_MS : randomInterval());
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
