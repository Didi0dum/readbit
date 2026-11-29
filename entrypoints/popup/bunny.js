import { pickReadingSwap, BLINK, DOZING } from '../../utils/bunny.js';

const BUNNY_ALT = {
  idle: 'Bunny dozing — no text on the page',
  start: 'Bunny opening the book',
  read: 'Bunny reading behind the book',
  end: 'Bunny almost done — ears perked up',
  done: 'Bunny finished the book, happy',
  error: 'Bunny confused — page cannot be read',
  dozing: 'Bunny dozing off over the book',
};

const BLINK_MS = 180;

const bunny = document.getElementById('bunny');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let shownPose = null;
let swapTimer = null;
let previousSwap = null;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function showReadingBase() {
  bunny.src = '/bunny/read.svg';
  swapTimer = setTimeout(showReadingSwap, randomBetween(1500, 3000));
}

function showReadingSwap() {
  const name = pickReadingSwap(Math.random(), Math.random(), previousSwap);
  if (name !== BLINK) previousSwap = name;
  bunny.src = `/bunny/reading/${name}.svg`;
  swapTimer = setTimeout(showReadingBase, name === BLINK ? BLINK_MS : randomBetween(1500, 2500));
}

export function showBunny(phase, dozing) {
  const pose = phase === 'read' && dozing ? 'dozing' : phase;
  if (pose === shownPose) return;
  shownPose = pose;
  clearTimeout(swapTimer);

  bunny.alt = BUNNY_ALT[pose];
  bunny.dataset.phase = phase;
  bunny.hidden = false;

  if (pose === 'dozing') {
    bunny.src = `/bunny/reading/${DOZING}.svg`;
  } else if (phase === 'read' && !reducedMotion.matches) {
    showReadingBase();
  } else {
    bunny.src = `/bunny/${phase}.svg`;
  }
}
