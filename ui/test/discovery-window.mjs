import assert from 'node:assert/strict';
import {discoveryWindow} from '../src/discovery-window.js';
assert.deepEqual(discoveryWindow(300000n,100000n),{from:199988n,to:299988n});
assert.deepEqual(discoveryWindow(100010n,100000n),{from:100000n,to:99998n});
assert.deepEqual(discoveryWindow(0n,100000n),{from:100000n,to:0n});
console.log('PASS: discovery uses confirmed bounded blocks');
