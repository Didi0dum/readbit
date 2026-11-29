/** Popup → content script. Reply: `{ readable, words, progress }`. */
export const GET_STATS = 'stats:get';

/** Popup → content script: count the words again. Reply: same as `GET_STATS`. */
export const RECOUNT = 'stats:recount';
