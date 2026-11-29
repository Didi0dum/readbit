import { defineContentScript } from 'wxt/utils/define-content-script';
import { isProbablyReaderable, Readability } from '@mozilla/readability';
import { countWords } from '../utils/words.js';

function readArticle() {
  if (!isProbablyReaderable(document)) return { readable: false, words: 0 };

  const article = new Readability(document.cloneNode(true)).parse();
  if (!article) return { readable: false, words: 0 };

  const words = countWords(article.textContent, document.documentElement.lang);
  return { readable: words > 0, words };
}

export default defineContentScript({
  matches: ['<all_urls>'],
  main() {
    readArticle();
  },
});
