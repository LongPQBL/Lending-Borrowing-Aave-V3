// Preserve complete block coverage while adapting to provider range and response limits.
function isRangeError(error) {
  const message = [error?.message, error?.details, error?.shortMessage].filter(Boolean).join(' ');
  return error?.code === -32614 || /(?:block|log|query).{0,40}(?:range|span|too (?:large|wide|many))|(?:range|span).{0,40}(?:limit|too (?:large|wide)|exceed)|(?:response|result).{0,30}(?:too large|limit|size)|\b413\b/i.test(message);
}
export async function getLogsAdaptive(getLogs, filter, initialSize = 2000n) {
  let {fromBlock, toBlock} = filter;
  if (typeof fromBlock !== 'bigint' || typeof toBlock !== 'bigint' || typeof initialSize !== 'bigint' || initialSize < 1n) throw new TypeError('Expected bigint block range and positive chunk size');
  let size = initialSize;
  const result = [];
  while (fromBlock <= toBlock) {
    const end = fromBlock + size - 1n < toBlock ? fromBlock + size - 1n : toBlock;
    try {
      result.push(...await getLogs({...filter, fromBlock, toBlock: end}));
      fromBlock = end + 1n;
    } catch (error) {
      if (!isRangeError(error) || size === 1n) throw error;
      size = size / 2n || 1n;
    }
  }
  return result;
}
