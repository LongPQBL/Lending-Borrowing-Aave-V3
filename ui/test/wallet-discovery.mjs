import assert from 'node:assert/strict';
import {createWalletDiscovery} from '../src/wallet-discovery.js';
class FakeWindow extends EventTarget { ethereum=null }
const win=new FakeWindow(), a={request:async()=>[]}, b={request:async()=>[]};
let requestCount=0;win.addEventListener('eip6963:requestProvider',()=>requestCount++);
const changes=[];const discovery=createWalletDiscovery(win,()=>changes.push(discovery.list()));
assert.equal(requestCount,1,'request is emitted on initialization');
assert.deepEqual(discovery.list(),[]);
const announce=(uuid,name,provider,icon='data:image/png;base64,AA==')=>win.dispatchEvent(new CustomEvent('eip6963:announceProvider',{detail:{info:{uuid,name,rdns:'org.test',icon},provider}}));
announce('a','Wallet A',a);announce('b','Wallet B',b);announce('a','Duplicate',b);
assert.deepEqual(discovery.list().map(x=>x.name),['Wallet A','Wallet B']);
win.ethereum=a;assert.equal(discovery.list().length,2,'legacy reference does not duplicate announced provider');
win.ethereum={request:async()=>[]};assert.equal(discovery.list().length,3,'distinct legacy injected provider remains selectable');
announce('bad','invalid',{});assert.equal(discovery.list().length,3,'invalid provider ignored');
announce('c','<img onerror=alert(1)>',{request:async()=>[]},'https://example.invalid/icon');
assert.equal(discovery.list().at(-2).icon,'','external icon ignored');
discovery.request();assert.equal(requestCount,2);assert.ok(changes.length>=3);
console.log('PASS: EIP-6963 discovery, deduplication, fallback and icon validation');
