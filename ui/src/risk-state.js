export function riskState(current, max, threshold) {
  if (current >= threshold && current > 0) return 'danger';
  if (current >= max && current > 0) return 'warning';
  return 'safe';
}
