import assert from 'node:assert/strict';
import {reconcilePending} from '../src/activity-reconcile.js';
const events=[{hash:'0x1',state:'Pending'},{hash:'0x2',state:'Pending'},{hash:'0x3',state:'Pending'},{hash:'0x4',state:'Success'}];
let requested=[];
const updated=await reconcilePending(events,async hash=>{requested.push(hash);if(hash==='0x1')return {status:'success'};if(hash==='0x2')return {status:'reverted'};throw Error('not yet mined')});
assert.deepEqual(events.map(x=>x.state),['Success','Failed','Pending','Success']);
assert.deepEqual(requested,['0x1','0x2','0x3']);assert.equal(updated,true);
console.log('PASS: pending activity reconciles receipts');
