/** Content script → background and popup, whenever the stats change. Payload: `readable`, `words`, `progress`, `msSinceScroll`. */
export const PAGE_STATS = 'page:stats';

/** Popup or background → content script. Reply: `{ readable, words, progress, msSinceScroll }`, progress 0–100. */
export const GET_STATS = 'stats:get';
