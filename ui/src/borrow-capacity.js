export function borrowCapacity(asset, availableValue) {
  if (!asset.enabled || !asset.eligible || asset.price <= 0n) return 0n;
  const valueLimit = availableValue * 10n ** BigInt(asset.decimals) / asset.price;
  const capRemaining = asset.borrowCap === 0n ? asset.liquidity : asset.borrowCap > asset.totalDebt ? asset.borrowCap - asset.totalDebt : 0n;
  return [valueLimit, asset.liquidity, capRemaining].reduce((a, b) => a < b ? a : b);
}
