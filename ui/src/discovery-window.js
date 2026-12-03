export function discoveryWindow(head, deployment, confirmations=12n, span=100000n) {
  const to = head > confirmations ? head-confirmations : 0n;
  const start = to > span ? to-span : 0n;
  return {from:start > deployment ? start : deployment, to};
}
