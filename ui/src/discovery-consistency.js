// Ensure the scan did not mix RPC providers or span a confirmed-block reorganization.
export async function withConsistentAnchor(readStateBlock, readLogBlock, scan) {
  const [stateBefore, logsBefore] = await Promise.all([readStateBlock(), readLogBlock()]);
  if (!stateBefore?.hash || !logsBefore?.hash) throw new Error('Confirmed block anchor is unavailable.');
  if (stateBefore.hash.toLowerCase() !== logsBefore.hash.toLowerCase()) throw new Error('State and event RPCs report a different block; retry the scan.');
  const result = await scan();
  const [stateAfter, logsAfter] = await Promise.all([readStateBlock(), readLogBlock()]);
  if (!stateAfter?.hash || !logsAfter?.hash || stateAfter.hash.toLowerCase() !== stateBefore.hash.toLowerCase() || logsAfter.hash.toLowerCase() !== stateBefore.hash.toLowerCase()) throw new Error('Confirmed block changed during scan; retry the scan.');
  return result;
}
