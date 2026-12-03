import assert from 'node:assert/strict';
import {estimateFee} from '../src/fee-estimate.js';
assert.deepEqual(await estimateFee(async()=>42n,async()=>9n),{value:42n,includesL1:true});
assert.deepEqual(await estimateFee(async()=>{throw Error('unavailable')},async()=>9n),{value:9n,includesL1:false});
assert.equal(await estimateFee(async()=>{throw Error()},async()=>{throw Error()}),null);
console.log('PASS: total and fallback network fee estimates');
