export function borrowCapacity(asset, availableValue) {
  if (!asset.enabled || !asset.eligible || asset.price <= 0n) return 0n;
  const valueLimit = availableValue * 10n ** BigInt(asset.decimals) / asset.price;
  const capRemaining = asset.borrowCap === 0n ? asset.liquidity : asset.borrowCap > asset.totalDebt ? asset.borrowCap - asset.totalDebt : 0n;
  return [valueLimit, asset.liquidity, capRemaining].reduce((a, b) => a < b ? a : b);
}

// Reasons describe the current estimate; the contract remains authoritative at execution.
export function borrowUnavailableReason(asset, availableValue) {
  if (!asset.connected) return 'Connect a wallet to view your borrowing power.';
  if (!asset.enabled) return 'Borrowing is unavailable for this reserve.';
  if (!asset.eligible) return 'This asset is not borrowable in your active E-Mode category.';
  if (asset.price <= 0n) return 'Borrowing is unavailable because the asset price is unavailable.';
  if (asset.liquidity <= 0n) return 'There is no available pool liquidity for this asset.';
  if (asset.borrowCap > 0n && asset.totalDebt >= asset.borrowCap) return 'The reserve borrow cap has been reached.';
  if (availableValue <= 0n) return 'You have no available borrowing power. Supply eligible collateral or repay debt.';
  if (borrowCapacity(asset, availableValue) === 0n) return 'Your available borrowing power is below this asset’s smallest unit.';
  return '';
}
