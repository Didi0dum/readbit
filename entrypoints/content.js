import { defineContentScript } from 'wxt/utils/define-content-script';
import { browser } from 'wxt/browser';
import { isProbablyReaderable, Readability } from '@mozilla/readability';
import { countWords } from '../utils/words.js';
import { computeProgress } from '../utils/progress.js';
import { GET_STATS, PAGE_STATS, RECOUNT } from '../utils/messages.js';

function readArticle() {
  if (!isProbablyReaderable(document)) return { readable: false, words: 0 };

  const article = new Readability(document.cloneNode(true)).parse();
  if (!article) return { readable: false, words: 0 };

  const words = countWords(article.textContent, document.documentElement.lang);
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

function sendToBackground(article) {
  browser.runtime.sendMessage({ type: PAGE_STATS, ...article });
}

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    let article = readArticle();
    sendToBackground(article);

    browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.type === RECOUNT) {
        article = readArticle();
        sendToBackground(article);
      }
      if (message.type === GET_STATS || message.type === RECOUNT) {
        sendResponse({ ...article, progress: measureProgress() });
      }
    });
  },
});
