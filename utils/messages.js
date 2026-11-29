/** Content script → background and popup, whenever the stats change. Payload: `readable`, `words`, `progress`. */
export const PAGE_STATS = 'page:stats';

/** Popup or background → content script. Reply: `{ readable, words, progress }`, progress 0–100. */
export const GET_STATS = 'stats:get';
