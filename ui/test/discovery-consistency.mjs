import assert from 'node:assert/strict';
import { withConsistentAnchor } from '../src/discovery-consistency.js';
const block=hash=>async()=>({hash});
assert.equal(await withConsistentAnchor(block('0xaaa'),block('0xaaa'),async()=>42),42);
await assert.rejects(withConsistentAnchor(block('0xaaa'),block('0xbbb'),async()=>42),/different block/i);
let n=0;await assert.rejects(withConsistentAnchor(async()=>({hash:++n===1?'0xaaa':'0xbbb'}),block('0xaaa'),async()=>42),/changed/i);
await assert.rejects(withConsistentAnchor(block(null),block(null),async()=>42),/unavailable/i);
console.log('PASS: liquidation discovery rejects inconsistent or reorganized block anchors');
