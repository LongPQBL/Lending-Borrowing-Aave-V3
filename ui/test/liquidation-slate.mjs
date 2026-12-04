import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.goto((process.env.DEMO_UI_URL||'http://127.0.0.1:5173/')+'#liquidations',{waitUntil:'networkidle'});
 const input=page.locator('#borrower');await input.waitFor();
 assert.equal(await input.evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(25, 32, 40)','borrower input must use the dark Slate surface');
 console.log('PASS: liquidation lookup uses dark Slate input');
} finally {await browser.close()}
