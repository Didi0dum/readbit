export const DOZING = 'read-08-dozing';
export const BLINK = 'read-04-blink';

export const READING_ALTERNATES = [
  'read-02-look-left',
  'read-03-look-right',
  'read-04-blink',
  'read-05-ear-tilt',
  'read-06-wide-eyes',
  'read-07-tilted-book',
  'read-09-heart',
  'read-10-smile',
];

export function pickReadingAlternate(dozingChance, choice) {
  if (dozingChance < 1 / 15) return DOZING;
  return READING_ALTERNATES[Math.floor(choice * READING_ALTERNATES.length)];
}
