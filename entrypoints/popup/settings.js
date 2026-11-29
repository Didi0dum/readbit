import { parseWpm, MIN_WPM, MAX_WPM } from '../../utils/wpm.js';
import { loadSettings, saveSettings } from '../../utils/settings.js';

const wpmInput = document.getElementById('wpm');
const wpmField = document.getElementById('wpm-field');
const wpmHelp = document.getElementById('wpm-help');
const wpmError = document.getElementById('wpm-error');
const wpmErrorText = document.getElementById('wpm-error-text');
const badgeSwitch = document.getElementById('badge-switch');
const badgeHelp = document.getElementById('badge-help');

let lastValidWpm;

export async function setupSettings() {
  const settings = await loadSettings();
  showWpm(settings.wpm);
  showBadgeSwitch(settings.showBadge);

  wpmInput.addEventListener('input', onWpmInput);
  wpmInput.addEventListener('change', onWpmChange);
  badgeSwitch.addEventListener('click', onBadgeSwitchClick);
}

export function showWpm(wpm) {
  lastValidWpm = wpm;
  wpmInput.value = String(wpm);
  hideWpmError();
}

function onWpmInput() {
  const wpm = parseWpm(wpmInput.value);
  if (wpm === null) return;

  lastValidWpm = wpm;
  hideWpmError();
  saveSettings({ wpm });
}

function onWpmChange() {
  if (parseWpm(wpmInput.value) === null) showWpmError();
}

function showWpmError() {
  wpmErrorText.textContent =
    `Enter a whole number from ${MIN_WPM} to ${MAX_WPM}. ` +
    `We’ll keep your last valid value, ${lastValidWpm}.`;
  wpmField.classList.add('invalid');
  wpmInput.setAttribute('aria-invalid', 'true');
  wpmHelp.hidden = true;
  wpmError.hidden = false;
}

function hideWpmError() {
  wpmField.classList.remove('invalid');
  wpmInput.removeAttribute('aria-invalid');
  wpmHelp.hidden = false;
  wpmError.hidden = true;
}

function onBadgeSwitchClick() {
  const showBadge = badgeSwitch.getAttribute('aria-checked') !== 'true';
  showBadgeSwitch(showBadge);
  saveSettings({ showBadge });
}

function showBadgeSwitch(on) {
  badgeSwitch.setAttribute('aria-checked', String(on));
  badgeHelp.textContent = on ? 'e.g. “8m” on the icon' : 'Off';
}
