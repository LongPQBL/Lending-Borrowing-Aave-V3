import assert from 'node:assert/strict';
const rpc=process.env.BASE_SEPOLIA_RPC,ui=process.env.DEMO_UI_URL;
assert.equal(process.env.DEMO_FORK_TEST,'1','set DEMO_FORK_TEST=1 for fork tests');
for(const value of [rpc,ui]){assert(value,'set BASE_SEPOLIA_RPC and DEMO_UI_URL');const address=new URL(value);assert(['127.0.0.1','localhost','[::1]'].includes(address.hostname),'fork test endpoints must be local');}
console.log('PASS: fork endpoints are local');
