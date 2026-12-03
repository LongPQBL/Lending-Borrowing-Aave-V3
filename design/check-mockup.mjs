import { chromium } from '../ui/node_modules/playwright/index.mjs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try {
 for (const pageName of ['dashboard','markets','asset','liquidations','activity','supply','repay','faucet','emode','liquidation-modal']) {
  const page=await browser.newPage({viewport:{width:320,height:844}});
  await page.goto(pathToFileURL(resolve('design/mockup.html')).href+'?page='+pageName,{waitUntil:'load'});
  const result=await page.evaluate(()=>({body:document.documentElement.scrollWidth, viewport:innerWidth}));
  assert.ok(result.body<=result.viewport,`${pageName} overflows: ${JSON.stringify(result)}`);
  await page.close();
 }
 const page=await browser.newPage({viewport:{width:1440,height:900}});await page.goto(pathToFileURL(resolve('design/mockup.html')).href);
 const color=await page.locator('.stat small').first().evaluate(el=>getComputedStyle(el).color);
 const components=color.match(/\d+/g).map(Number).map(x=>{const v=x/255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4});const luminance=0.2126*components[0]+0.7152*components[1]+0.0722*components[2];assert.ok(1.05/(luminance+0.05)>=4.5,'stat labels need at least 4.5:1 contrast on white');
 console.log('PASS: mockup layouts at 320px and readable stat labels');
} finally { await browser.close(); }
