import assert from 'node:assert/strict';
import {waitForReceiptSafely} from '../src/pending-transaction.js';
assert.deepEqual(await waitForReceiptSafely('0x123',async()=>({status:'success'})),{status:'success'});
await assert.rejects(()=>waitForReceiptSafely('0x123',async()=>{throw Error('RPC offline')}),error=>error.pendingHash==='0x123' && /pending/i.test(error.message));
console.log('PASS: unknown receipt remains pending');
