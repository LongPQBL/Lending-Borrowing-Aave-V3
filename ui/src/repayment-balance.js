// Read the reserve at the mined receipt's block, not from potentially stale UI state.
export async function repaymentBalanceAtConfirmation(readReserve, {asset, account, blockNumber}) {
  if (typeof blockNumber !== 'bigint') return null;
  try {
    const reserve = await readReserve({asset, account, blockNumber});
    return typeof reserve?.[2] === 'bigint' && reserve[2] >= 0n ? reserve[2] : null;
  } catch {
    return null;
  }
}
