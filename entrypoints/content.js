import { defineContentScript } from 'wxt/utils/define-content-script';
import { browser } from 'wxt/browser';
import { isProbablyReaderable, Readability } from '@mozilla/readability';
import { countWords } from '../utils/words.js';
import { computeProgress } from '../utils/progress.js';
import { GET_STATS, PAGE_STATS } from '../utils/messages.js';

let article = { readable: false, words: 0 };
let furthestProgress = 0;
let countedUrl = '';
let countedTextLength = 0;
let scrollTimer = null;

function readArticle() {
  if (!isProbablyReaderable(document)) return { readable: false, words: 0 };

  const parsed = new Readability(document.cloneNode(true)).parse();
  if (!parsed) return { readable: false, words: 0 };

  const words = countWords(parsed.textContent, document.documentElement.lang);
  return { readable: words > 0, words };
}

function measureProgress() {
  const articles = document.querySelectorAll('article');
  let top = 0;
  let height = document.documentElement.scrollHeight;

  if (articles.length === 1) {
    const rect = articles[0].getBoundingClientRect();
    top = rect.top + window.scrollY;
    height = rect.height;
  }

  return computeProgress({ scrollY: window.scrollY, viewportHeight: window.innerHeight, top, height });
}

function pageChanged() {
  return location.href !== countedUrl || document.documentElement.textContent.length !== countedTextLength;
}

function count() {
  if (location.href !== countedUrl) furthestProgress = 0;
  countedUrl = location.href;
  countedTextLength = document.documentElement.textContent.length;
  article = readArticle();
}

function currentStats() {
  return { ...article, progress: Math.round(furthestProgress) };
}

function refresh() {
  const before = currentStats();
  if (pageChanged()) count();
  furthestProgress = Math.max(furthestProgress, measureProgress());

  const stats = currentStats();
  const changed =
    stats.readable !== before.readable ||
    stats.words !== before.words ||
    stats.progress !== before.progress;
  if (changed) browser.runtime.sendMessage({ type: PAGE_STATS, ...stats });
  return stats;
}

function onScroll() {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(refresh, 300);
}

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    refresh();
    window.addEventListener('scroll', onScroll, { passive: true });

    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === GET_STATS) sendResponse(refresh());
    });
  },
});
