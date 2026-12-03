export async function reconcilePending(entries, getReceipt) {
  let changed = false;
  await Promise.all(entries.filter(entry => entry.state === 'Pending' && entry.hash).map(async entry => {
    try {
      const receipt = await getReceipt(entry.hash);
      if (receipt?.status === 'success' || receipt?.status === 'reverted') {
        entry.state = receipt.status === 'success' ? 'Success' : 'Failed';
        entry.reconciled = true;
        changed = true;
      }
    } catch { /* A missing receipt may mean the transaction is still pending. */ }
  }));
  return changed;
}
