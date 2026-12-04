import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const b=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
 const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.addInitScript(()=>{window.ethereum={on(){},request:async({method})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return ['0x0000000000000000000000000000000000000001'];if(method==='eth_chainId')return '0x14a34';throw Error('Unsupported '+method)}}});
 await p.goto(process.env.DEMO_UI_URL||'http://127.0.0.1:5173/',{waitUntil:'networkidle'});await p.locator('#assets-supply .position-row').first().waitFor({timeout:30000});
 await p.locator('#connect').click();await p.locator('#connect-provider').click();await p.locator('#connect').filter({hasText:'0x0000'}).waitFor({timeout:30000});
 await p.locator('#assets-supply [data-action=Supply]').first().click();const amount=p.locator('#amount'),error=p.locator('#amount-error');
 assert.ok(await error.isHidden(),'empty field should have no error');
 await amount.fill('abc');assert.match(await error.innerText(),/valid amount/i);assert.equal(await amount.getAttribute('aria-invalid'),'true');assert.ok(await p.locator('#submit').isDisabled());
 await amount.fill('0');assert.match(await error.innerText(),/greater than zero/i);
 await amount.fill('1');assert.match(await error.innerText(),/wallet balance/i);assert.ok(await p.locator('#submit').isDisabled());
 await amount.fill('');assert.ok(await error.isHidden());assert.equal(await amount.getAttribute('aria-invalid'),'false');
 assert.equal(await p.getByRole('button',{name:/Supply APY: /}).count(),1,'supply APY has explanation');
 await p.locator('#close').click();await p.goto((process.env.DEMO_UI_URL||'http://127.0.0.1:5173/')+'#asset-0',{waitUntil:'networkidle'});await p.locator('#asset-position').waitFor({timeout:30000});
 for(const term of ['Max LTV','Liquidation threshold','Liquidation penalty'])assert.ok(await p.getByRole('button',{name:new RegExp('^'+term+': ')}).count()>0,`${term} has an explanation`);
 console.log('PASS: amount validation and reserve terms expose clear feedback');
}finally{await b.close()}
