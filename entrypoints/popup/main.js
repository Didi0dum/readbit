import { browser } from 'wxt/browser';
import { getBunnyPhase } from '../../utils/phase.js';
import { isDozing } from '../../utils/bunny.js';
import { GET_STATS, PAGE_STATS } from '../../utils/messages.js';
import { loadSettings } from '../../utils/settings.js';
import { formatReadingTime, formatWordsLine, formatProgress } from '../../utils/format.js';
import { showBunny } from './bunny.js';
import { setupSettings, showWpm } from './settings.js';
import { setupCalibration, resetCalibration } from './calibration.js';

const reading = document.getElementById('reading');
const time = document.getElementById('time');
const wordsLine = document.getElementById('words');
const progressBar = document.getElementById('progress');
const progressFill = document.getElementById('progress-fill');
const progressLabel = document.getElementById('progress-label');
const progressGroup = document.getElementById('progress-group');
const noText = document.getElementById('no-text');
const cantRead = document.getElementById('cant-read');

let currentTabId = null;
let currentStats = null;

function showReading(stats, wpm) {
  const minutes = stats.words / wpm;
  const minutesLeft = minutes * (1 - stats.progress / 100);
  time.textContent = formatReadingTime(minutes);
  wordsLine.textContent = formatWordsLine(stats.words, wpm);
  progressFill.style.width = `${stats.progress}%`;
  progressBar.setAttribute('aria-valuenow', String(Math.round(stats.progress)));
  progressLabel.textContent = formatProgress(stats.progress, minutesLeft);
}

async function render(stats) {
  const phase = getBunnyPhase(stats);
  showBunny(phase, stats !== null && isDozing(stats.msSinceScroll));
  if (stats?.readable) {
    const { wpm } = await loadSettings();
    showReading(stats, wpm);
  }

  const hasArticle = phase !== 'idle' && phase !== 'error';
  reading.hidden = !hasArticle;
  progressGroup.hidden = !hasArticle;
  noText.hidden = phase !== 'idle';
  cantRead.hidden = phase !== 'error';
}

async function getStats() {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  currentTabId = tab.id;
  try {
    const stats = await browser.tabs.sendMessage(tab.id, { type: GET_STATS });
    return stats ?? null;
  } catch {
    return null;
  }
}

async function update() {
  currentStats = await getStats();
  await render(currentStats);
}

function onPageStats(message, sender) {
  if (message.type !== PAGE_STATS || sender.tab?.id !== currentTabId) return;
  currentStats = {
    readable: message.readable,
    words: message.words,
    progress: message.progress,
    msSinceScroll: message.msSinceScroll,
  };
  render(currentStats);
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.hidden = screen.id !== id;
  });
  if (id === 'main-screen') render(currentStats);
  if (id === 'calibration-screen') resetCalibration();
}

document.querySelectorAll('[data-show]').forEach((button) => {
  button.addEventListener('click', () => showScreen(button.dataset.show));
});

setupSettings();
setupCalibration({
  onSave(wpm) {
    showWpm(wpm);
    showScreen('settings-screen');
  },
});

browser.runtime.onMessage.addListener(onPageStats);
update();
