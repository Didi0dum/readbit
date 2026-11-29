import { browser } from 'wxt/browser';

export const DEFAULT_SETTINGS = { wpm: 230, showBadge: true };

export async function loadSettings() {
  const { settings } = await browser.storage.sync.get('settings');
  return { ...DEFAULT_SETTINGS, ...settings };
}

export async function saveSettings(changes) {
  const settings = await loadSettings();
  await browser.storage.sync.set({ settings: { ...settings, ...changes } });
}
