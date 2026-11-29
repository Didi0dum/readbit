/** Content script → background, after every count. Payload: `readable`, `words`. */
export const PAGE_STATS = 'page:stats';

/** Popup or background → content script. Reply: `{ readable, words, progress }`, progress 0–100. */
export const GET_STATS = 'stats:get';

/** Popup → content script: count the words again. Reply: same as `GET_STATS`. */
export const RECOUNT = 'stats:recount';
