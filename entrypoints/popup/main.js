import { getBunnyPhase } from '../../utils/phase.js';

const BUNNY_ALT = {
  idle: 'Bunny dozing — no text on the page',
  start: 'Bunny opening the book',
  read: 'Bunny reading behind the book',
  end: 'Bunny almost done — ears perked up',
  done: 'Bunny finished the book, happy',
  error: 'Bunny confused — page cannot be read',
};

const MOCK_STATS = { readable: true, words: 1840, progress: 40 };

const bunny = document.getElementById('bunny');

function showBunny(phase) {
  bunny.src = `/bunny/${phase}.svg`;
  bunny.alt = BUNNY_ALT[phase];
  bunny.dataset.phase = phase;
}

let phase = getBunnyPhase(MOCK_STATS);
if (import.meta.env.DEV) {
  phase = new URLSearchParams(location.search).get('phase') ?? phase;
}
showBunny(phase);
