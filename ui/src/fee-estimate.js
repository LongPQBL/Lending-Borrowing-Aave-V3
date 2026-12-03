export async function estimateFee(total, execution) {
  try { return {value: await total(), includesL1: true}; }
  catch {
    try { return {value: await execution(), includesL1: false}; }
    catch { return null; }
  }
}
