function createSegmenter(lang) {
  try {
    return new Intl.Segmenter(lang || undefined, { granularity: 'word' });
  } catch {
    return new Intl.Segmenter(undefined, { granularity: 'word' });
  }
}

export function countWords(text, lang) {
  let count = 0;
  for (const segment of createSegmenter(lang).segment(text)) {
    if (segment.isWordLike) count += 1;
  }
  return count;
}
