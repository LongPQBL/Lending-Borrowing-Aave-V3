import assert from 'node:assert/strict';
import { amountField } from '../src/amount-field.js';
for (const action of ['Supply','Withdraw','Borrow','Repay']) {
 const html=amountField({action,symbol:'dUSD',usd:true});
 assert.match(html,/id="amount"/);assert.match(html,/id="amount-usd"/);assert.match(html,/id="bound"/);assert.match(html,/id="max"/);assert.match(html,/id="percent"/);
 assert.ok(html.indexOf('id="amount"') < html.indexOf('id="amount-usd"'));
 assert.ok(html.indexOf('id="bound"') < html.indexOf('id="max"'));
 assert.equal(html.includes('id="source"'),action==='Repay');
 for (const p of [25,50,75]) assert.match(html,new RegExp(`data-percent="${p}"`));
}
assert.ok(!amountField({action:'Supply',symbol:'<img>',usd:false}).includes('<img>'));
console.log('PASS: unified amount field with safe token, source, percent and max controls');
