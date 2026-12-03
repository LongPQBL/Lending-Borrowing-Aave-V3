import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
  const page=await browser.newPage();
  await page.addInitScript(() => { window.ethereum={on(){},request:async({method})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return ['0x0000000000000000000000000000000000000001'];if(method==='eth_chainId')return '0x14a34';throw Error('Unsupported '+method)}}; });
  await page.goto(process.env.DEMO_UI_URL||'http://127.0.0.1:5173/',{waitUntil:'networkidle'});
  await page.getByText('dETH',{exact:true}).first().waitFor({timeout:30000});
  await page.getByRole('button',{name:'Borrow',exact:true}).first().click();
  assert.match(await page.locator('#borrow-reason').innerText(),/connect a wallet/i,'disconnected borrow modal explains zero available capacity');
  await page.locator('#close').click();
  await page.getByRole('button',{name:'Connect wallet'}).click();
  await page.locator('#connect-provider').click();
  await page.waitForFunction(()=>document.querySelector('#overview .stat strong')?.textContent!=='—',{timeout:30000});
  await page.getByRole('button',{name:'Borrow',exact:true}).first().click();
  assert.match(await page.locator('#borrow-reason').innerText(),/borrowing power/i);
  await page.locator('#amount').fill('1');
  assert.match(await page.locator('#preview').innerText(),/exceeds the estimated maximum/i,'out-of-bounds amount must not show an executable projected health factor');
  console.log('PASS: borrow modal explains unavailable borrowing');
} finally { await browser.close(); }
