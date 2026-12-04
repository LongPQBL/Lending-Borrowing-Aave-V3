import assert from 'node:assert/strict';
import {collateralChangeSafety} from '../src/collateral-safety.js';

const account = [1300n * 10n ** 8n, 100n * 10n ** 8n, 0n, 8000n];
assert.equal(collateralChangeSafety({account, weightedCollateral: 1040n * 10n ** 8n, removedCollateral: 900n * 10n ** 8n, enable: false}).allowed, true);
assert.equal(collateralChangeSafety({account, weightedCollateral: 1040n * 10n ** 8n, removedCollateral: 1000n * 10n ** 8n, enable: false}).allowed, false);
assert.equal(collateralChangeSafety({account, weightedCollateral: 1040n * 10n ** 8n, removedCollateral: 1000n * 10n ** 8n, enable: true}).allowed, true);
assert.equal(collateralChangeSafety({account: [1300n, 0n], weightedCollateral: 0n, removedCollateral: 0n, enable: false}).allowed, true);
console.log('PASS: collateral review blocks projected liquidation');
