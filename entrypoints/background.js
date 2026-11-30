import { defineBackground } from 'wxt/utils/define-background';
import { browser } from 'wxt/browser';
import { GET_STATS, PAGE_STATS } from '../utils/messages.js';
import { loadSettings } from '../utils/settings.js';
import { formatBadge } from '../utils/format.js';

const action = browser.action ?? browser.browserAction;

function tabKey(tabId) {
  return `tab:${tabId}`;
}

async function updateBadge(tabId, page) {
  const settings = await loadSettings();
  const text = settings.showBadge && page.readable ? formatBadge(page.words / settings.wpm) : '';
  await action.setBadgeBackgroundColor({ color: '#F2B880' });
  await action.setBadgeTextColor({ color: '#2E2433' });
  await action.setBadgeText({ tabId, text });
}

async function savePageStats(tabId, message) {
  const page = { readable: message.readable, words: message.words };
  await browser.storage.session.set({ [tabKey(tabId)]: page });
  await updateBadge(tabId, page);
}

async function updateAllBadges() {
  const stored = await browser.storage.session.get(null);
  const updates = Object.entries(stored)
    .filter(([key]) => key.startsWith('tab:'))
    .map(([key, page]) => updateBadge(Number(key.slice(4)), page).catch(() => browser.storage.session.remove(key)));
  await Promise.all(updates);
}

async function refreshFromTab(tabId) {
  try {
    const stats = await browser.tabs.sendMessage(tabId, { type: GET_STATS });
    await savePageStats(tabId, stats);
  } catch {
    return;
  }
}

async function forgetTab(tabId) {
  await browser.storage.session.remove(tabKey(tabId));
}

async function clearTab(tabId) {
  await forgetTab(tabId);
  await action.setBadgeText({ tabId, text: '' });
}

export default defineBackground(() => {
  browser.runtime.onMessage.addListener((message, sender) => {
    if (message.type === PAGE_STATS && sender.tab) savePageStats(sender.tab.id, message);
  });

  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'sync' && changes.settings) updateAllBadges();
  });

  browser.tabs.onUpdated.addListener((tabId, changeInfo) => {
    if (changeInfo.status === 'loading') clearTab(tabId);
    if (changeInfo.status === 'complete') refreshFromTab(tabId);
  });

  browser.tabs.onRemoved.addListener(forgetTab);
});
