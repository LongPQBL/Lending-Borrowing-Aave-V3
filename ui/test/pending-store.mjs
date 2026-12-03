import assert from 'node:assert/strict';
import {savePending,listPending,removePending} from '../src/pending-store.js';
const map=new Map(),storage={setItem:(k,v)=>map.set(k,v),getItem:k=>map.get(k)??null,removeItem:k=>map.delete(k),key:i=>[...map.keys()][i],get length(){return map.size}};
const a={hash:'0x1',account:'0xabc',action:'supply',state:'Pending'},b={hash:'0x2',account:'0xabc',action:'borrow',state:'Pending'};
savePending(storage,a);savePending(storage,b);assert.deepEqual(listPending(storage),[a,b]);removePending(storage,a.hash);assert.deepEqual(listPending(storage),[b]);
assert.throws(()=>savePending({setItem(){throw Error('quota')}},a),/quota/);
console.log('PASS: independently stored pending transactions');
