export function getBunnyPhase(stats) {
  if (stats === null) return 'error';
  if (!stats.readable) return 'idle';
  if (stats.progress < 3) return 'start';
  if (stats.progress < 85) return 'read';
  if (stats.progress < 98) return 'end';
  return 'done';
}
