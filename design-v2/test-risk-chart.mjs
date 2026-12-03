import assert from 'node:assert/strict';
import {chromium} from '../ui/node_modules/playwright/index.mjs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {for(const width of [992,1067,1440]) for(const state of ['default','warning','liquidatable','no-debt']){
 const p=await b.newPage({viewport:{width,height:900}});await p.goto(`${pathToFileURL(resolve('design-v2/prototype.html')).href}?page=dashboard&state=${state}`);
 const g=await p.locator('.risk-body').evaluate(root=>{const bar=root.querySelector('.bar').getBoundingClientRect();return {bar:{left:bar.left,width:bar.width},labels:[...root.querySelectorAll('.risk-labels span')].map(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom,point:parseFloat(e.style.getPropertyValue('--point')),value:e.querySelector('b').textContent}}),ticks:[...root.querySelectorAll('.tick')].map(e=>{const r=e.getBoundingClientRect();return r.left+r.width/2})}});
 for(let i=0;i<g.labels.length;i++){const l=g.labels[i];assert.ok(Math.abs(l.point-parseFloat(l.value))<.1,'label value matches position');assert.ok(Math.abs(g.ticks[i]-(g.bar.left+g.bar.width*l.point/100))<2,'marker matches value');for(let j=0;j<i;j++){const x=g.labels[j];assert.ok(l.right<=x.left||x.right<=l.left||l.bottom<=x.top||x.bottom<=l.top,'labels overlap')}}
 await p.close();
 }console.log('PASS: three risk labels match markers and do not overlap at three desktop widths across four position states');}finally{await b.close()}
