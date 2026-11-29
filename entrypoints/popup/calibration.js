import { countWords } from '../../utils/words.js';
import { measureWpm, MIN_WPM, MAX_WPM } from '../../utils/wpm.js';
import { formatTimer } from '../../utils/format.js';
import { loadSettings, saveSettings } from '../../utils/settings.js';

const sample = document.getElementById('sample');
const sampleWords = document.getElementById('sample-words');
const timer = document.getElementById('timer');
const startButton = document.getElementById('start');
const doneButton = document.getElementById('done');
const result = document.getElementById('result');
const resultTitle = document.getElementById('result-title');
const resultMeta = document.getElementById('result-meta');
const saveButton = document.getElementById('save');
const tryAgainButton = document.getElementById('try-again');

const words = countWords(sample.textContent, 'en');
let startedAt = null;
let timerInterval = null;
let measuredWpm = null;

export function setupCalibration({ onSave }) {
  sampleWords.textContent = `${words} words`;
  startButton.addEventListener('click', start);
  doneButton.addEventListener('click', finish);
  tryAgainButton.addEventListener('click', resetCalibration);
  saveButton.addEventListener('click', async () => {
    await saveSettings({ wpm: measuredWpm });
    onSave(measuredWpm);
    resetCalibration();
  });
}

export function resetCalibration() {
  clearInterval(timerInterval);
  startedAt = null;
  measuredWpm = null;
  timer.textContent = formatTimer(0);
  startButton.disabled = false;
  doneButton.disabled = true;
  result.hidden = true;
  sample.scrollTop = 0;
}

function start() {
  startedAt = performance.now();
  timerInterval = setInterval(() => {
    timer.textContent = formatTimer(performance.now() - startedAt);
  }, 100);
  startButton.disabled = true;
  doneButton.disabled = false;
  result.hidden = true;
}

async function finish() {
  const ms = performance.now() - startedAt;
  clearInterval(timerInterval);
  timer.textContent = formatTimer(ms);
  doneButton.disabled = true;
  startButton.disabled = false;

  const wpm = measureWpm(words, ms);
  const seconds = (ms / 1000).toFixed(1);
  const { wpm: previousWpm } = await loadSettings();

  if (wpm > MAX_WPM || wpm < MIN_WPM) {
    measuredWpm = null;
    resultTitle.textContent = wpm > MAX_WPM ? 'That was too fast — try again' : 'That was too slow — try again';
    saveButton.hidden = true;
  } else {
    measuredWpm = wpm;
    resultTitle.textContent = `You read ~${wpm} wpm`;
    saveButton.hidden = false;
  }
  resultMeta.textContent = `${words} words in ${seconds} s. Previously: ${previousWpm} wpm.`;
  result.hidden = false;
}
