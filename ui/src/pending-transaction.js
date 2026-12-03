export async function waitForReceiptSafely(hash, wait) {
  let receipt;
  try { receipt = await wait(hash); }
  catch {
    const error = new Error(`Transaction ${hash} was submitted and remains pending or its receipt is unavailable. Check Activity or the block explorer before retrying.`);
    error.pendingHash = hash;
    throw error;
  }
  if (!receipt?.transactionHash || receipt.transactionHash.toLowerCase() !== hash.toLowerCase()) {
    const replacement = receipt?.transactionHash || 'unknown';
    const error = new Error(`Transaction ${hash} may have been replaced by ${replacement}. Check your wallet and the block explorer; the original action is not confirmed.`);
    error.pendingHash = hash;
    throw error;
  }
  return receipt;
}
