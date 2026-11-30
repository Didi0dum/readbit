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
  showWpmError(false);
}

function onWpmInput() {
  const wpm = parseWpm(wpmInput.value);
  if (wpm === null) return;

  lastValidWpm = wpm;
  showWpmError(false);
  saveSettings({ wpm });
}

function onWpmChange() {
  if (parseWpm(wpmInput.value) === null) showWpmError(true);
}

function showWpmError(visible) {
  wpmErrorText.textContent =
    `Enter a whole number from ${MIN_WPM} to ${MAX_WPM}. ` +
    `We’ll keep your last valid value, ${lastValidWpm}.`;
  wpmField.classList.toggle('invalid', visible);
  wpmInput.ariaInvalid = visible ? 'true' : null;
  wpmHelp.hidden = visible;
  wpmError.hidden = !visible;
}

function onBadgeSwitchClick() {
  const showBadge = badgeSwitch.ariaChecked !== 'true';
  showBadgeSwitch(showBadge);
  saveSettings({ showBadge });
}

function showBadgeSwitch(on) {
  badgeSwitch.ariaChecked = String(on);
  badgeHelp.textContent = on ? 'e.g. “8m” on the icon' : 'Off';
}
