import assert from 'node:assert/strict';
import {riskState} from '../src/risk-state.js';
assert.equal(riskState(0,75,80),'safe');
assert.equal(riskState(74,75,80),'safe');
assert.equal(riskState(75,75,80),'warning');
assert.equal(riskState(80,75,80),'danger');
assert.equal(riskState(100,0,0),'danger');
console.log('PASS: LTV risk boundaries');
