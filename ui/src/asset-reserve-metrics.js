export function reserveUtilization(debt, liquidity) {
  const total = debt + liquidity;
  if (total === 0n) return 'N/A';
  const basisPoints = (debt * 10000n + total / 2n) / total;
  return `${basisPoints / 100n}.${String(basisPoints % 100n).padStart(2, '0')}%`;
}
