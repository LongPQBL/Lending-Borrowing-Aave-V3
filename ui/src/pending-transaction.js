export async function waitForReceiptSafely(hash, wait) {
  try { return await wait(hash); }
  catch {
    const error = new Error(`Transaction ${hash} was submitted and remains pending or its receipt is unavailable. Check Activity or the block explorer before retrying.`);
    error.pendingHash = hash;
    throw error;
  }
}
