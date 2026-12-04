export function collateralChangeSafety({account, weightedCollateral, removedCollateral, enable}) {
  if (enable || !account || account[1] === 0n) return {allowed: true};
  const projected = weightedCollateral > removedCollateral ? weightedCollateral - removedCollateral : 0n;
  return {allowed: projected >= account[1]};
}
