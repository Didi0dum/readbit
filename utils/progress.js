export function computeProgress({ scrollY, viewportHeight, top, height }) {
  const scrollable = height - viewportHeight;
  if (scrollable <= 0) return 0;

  const percent = ((scrollY - top) / scrollable) * 100;
  return Math.min(100, Math.max(0, percent));
}
