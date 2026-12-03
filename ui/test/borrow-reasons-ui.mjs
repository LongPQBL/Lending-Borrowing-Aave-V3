import { chromium } from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
  const page=await browser.newPage();
  await page.goto(process.env.DEMO_UI_URL||'http://127.0.0.1:5173/',{waitUntil:'networkidle'});
  await page.getByText('dETH',{exact:true}).first().waitFor({timeout:30000});
  await page.getByRole('button',{name:'Borrow',exact:true}).first().click();
  assert.match(await page.locator('#borrow-reason').innerText(),/connect a wallet/i,'disconnected borrow modal explains zero available capacity');
  console.log('PASS: borrow modal explains unavailable borrowing');
} finally { await browser.close(); }
