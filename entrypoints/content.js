import { defineContentScript } from 'wxt/utils/define-content-script';
import { browser } from 'wxt/browser';
import { isProbablyReaderable, Readability } from '@mozilla/readability';
import { countWords } from '../utils/words.js';
import { computeProgress } from '../utils/progress.js';
import { GET_STATS, PAGE_STATS } from '../utils/messages.js';

let article = { readable: false, words: 0 };
let firstBlock = null;
let lastBlock = null;
let furthestProgress = 0;
let countedUrl = '';
let countedTextLength = 0;
let scrollTimer = null;
let lastScrollAt = Date.now();

function parseArticle() {
  if (!isProbablyReaderable(document)) return null;
  return new Readability(document.cloneNode(true)).parse();
}

function normalize(text) {
  return text.replace(/\s+/g, ' ').trim();
}

const TEXT_BLOCKS = 'p, pre, blockquote';

function findTextBlocks(articleHtml) {
  const extracted = new DOMParser().parseFromString(articleHtml, 'text/html');
  const texts = new Set([...extracted.querySelectorAll(TEXT_BLOCKS)].map((block) => normalize(block.textContent)));
  texts.delete('');

  const matching = [...document.querySelectorAll(TEXT_BLOCKS)].filter((block) => texts.has(normalize(block.textContent)));
  return [matching[0] ?? null, matching.at(-1) ?? null];
}

function textBox() {
  if (firstBlock?.isConnected && lastBlock?.isConnected) {
    const top = firstBlock.getBoundingClientRect().top + window.scrollY;
    const bottom = lastBlock.getBoundingClientRect().bottom + window.scrollY;
    if (bottom > top) return { top, height: bottom - top };
  }
  return { top: 0, height: document.documentElement.scrollHeight };
}

function measureProgress() {
  const { top, height } = textBox();
  return computeProgress({ scrollY: window.scrollY, viewportHeight: window.innerHeight, top, height });
}

function pageChanged() {
  return location.href !== countedUrl || document.documentElement.textContent.length !== countedTextLength;
}

function count() {
  if (location.href !== countedUrl) furthestProgress = 0;
  countedUrl = location.href;
  countedTextLength = document.documentElement.textContent.length;

  const parsed = parseArticle();
  const words = parsed ? countWords(parsed.textContent, document.documentElement.lang) : 0;
  article = { readable: words > 0, words };
  [firstBlock, lastBlock] = parsed ? findTextBlocks(parsed.content) : [null, null];
}

function currentStats() {
  return { ...article, progress: Math.round(furthestProgress), msSinceScroll: Date.now() - lastScrollAt };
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
  lastScrollAt = Date.now();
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
