export const BLINK = 'read-04-blink';
export const DOZING = 'read-08-dozing';
export const DOZE_AFTER_MS = 3 * 60 * 1000;

export const READING_ALTERNATES = [
  'read-02-look-left',
  'read-03-look-right',
  'read-05-ear-tilt',
  'read-07-tilted-book',
  'read-09-heart',
  'read-10-smile',
  'read-11-glasses',
  'read-13-sweat',
  'read-14-thinking',
  'read-15-plot-twist',
  'read-16-wink',
  'read-17-peek',
  'read-18-chill',
  'read-19-mug',
  'read-20-lean',
];

export function pickReadingSwap(chance, choice, previous) {
  if (chance < 0.45) return BLINK;

  const index = Math.floor(choice * READING_ALTERNATES.length);
  if (READING_ALTERNATES[index] !== previous) return READING_ALTERNATES[index];
  return READING_ALTERNATES[(index + 1) % READING_ALTERNATES.length];
}

export function isDozing(msSinceScroll) {
  return msSinceScroll >= DOZE_AFTER_MS;
}
