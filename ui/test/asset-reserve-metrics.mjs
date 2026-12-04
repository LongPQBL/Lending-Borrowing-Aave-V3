import assert from 'node:assert/strict';
import {reserveUtilization} from '../src/asset-reserve-metrics.js';
assert.equal(reserveUtilization(25n,110n),'18.52%');
assert.equal(reserveUtilization(0n,0n),'N/A');
assert.equal(reserveUtilization(0n,10n),'0.00%');
assert.equal(reserveUtilization(10n,0n),'100.00%');
console.log('PASS: utilization uses debt and available liquidity safely');
