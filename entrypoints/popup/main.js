import { getBunnyPhase } from '../../utils/phase.js';
import { setupSettings, showWpm } from './settings.js';
import { setupCalibration, resetCalibration } from './calibration.js';

const BUNNY_ALT = {
  idle: 'Bunny dozing — no text on the page',
  start: 'Bunny opening the book',
  read: 'Bunny reading behind the book',
  end: 'Bunny almost done — ears perked up',
  done: 'Bunny finished the book, happy',
  error: 'Bunny confused — page cannot be read',
};

const bunny = document.getElementById('bunny');
const reading = document.getElementById('reading');
const progressGroup = document.getElementById('progress-group');
const noText = document.getElementById('no-text');
const cantRead = document.getElementById('cant-read');
const countAgain = document.getElementById('count-again');

function showBunny(phase) {
  bunny.src = `/bunny/${phase}.svg`;
  bunny.alt = BUNNY_ALT[phase];
  bunny.dataset.phase = phase;
}

function render(stats) {
  const phase = getBunnyPhase(stats);
  showBunny(phase);

  const hasArticle = phase !== 'idle' && phase !== 'error';
  reading.hidden = !hasArticle;
  progressGroup.hidden = !hasArticle;
  noText.hidden = phase !== 'idle';
  cantRead.hidden = phase !== 'error';
  countAgain.hidden = phase === 'error';
}

function getMockStats() {
  const params = new URLSearchParams(location.search);
  if (import.meta.env.DEV && params.get('mock') === 'error') return null;
  if (import.meta.env.DEV && params.get('mock') === 'idle') {
    return { readable: false, words: 0, progress: 0 };
  }
  const progress = import.meta.env.DEV ? Number(params.get('progress') ?? 40) : 40;
  return { readable: true, words: 1840, progress };
}

function showScreen(id) {
  for (const screen of document.querySelectorAll('.screen')) {
    screen.hidden = screen.id !== id;
  }
  if (id === 'calibration-screen') resetCalibration();
}

for (const button of document.querySelectorAll('[data-show]')) {
  button.addEventListener('click', () => showScreen(button.dataset.show));
}

render(getMockStats());
setupSettings();
setupCalibration({
  onSave(wpm) {
    showWpm(wpm);
    showScreen('settings-screen');
  },
});
