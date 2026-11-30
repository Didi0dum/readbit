function createSegmenter(lang) {
  try {
    return new Intl.Segmenter(lang || undefined, { granularity: 'word' });
  } catch {
    return new Intl.Segmenter(undefined, { granularity: 'word' });
  }
}

export function countWords(text, lang) {
  return [...createSegmenter(lang).segment(text)].filter((segment) => segment.isWordLike).length;
}
