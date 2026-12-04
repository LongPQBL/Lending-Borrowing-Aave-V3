// Capture real rendered states using an isolated account on a local Base Sepolia fork.
// No screenshots from this script represent a live wallet or a live transaction.
import {chromium} from 'playwright';
import {createPublicClient,createWalletClient,http,parseAbi,parseUnits} from 'viem';
import {baseSepolia} from 'viem/chains';
import {generatePrivateKey,privateKeyToAccount} from 'viem/accounts';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const rpc=new URL(process.env.BASE_SEPOLIA_RPC||'http://127.0.0.1:8545');
if(!['127.0.0.1','localhost','[::1]'].includes(rpc.hostname))throw Error('Desktop capture requires a local fork');
const ui=process.env.DEMO_UI_URL||'http://127.0.0.1:5174/';
if(!['127.0.0.1','localhost','[::1]'].includes(new URL(ui).hostname))throw Error('Desktop capture requires a local UI');
const transport=http(rpc.href),publicClient=createPublicClient({chain:baseSepolia,transport});
if(await publicClient.getChainId()!==84532)throw Error('Expected Base Sepolia fork');
const actor=privateKeyToAccount(generatePrivateKey()).address;await publicClient.request({method:'anvil_setBalance',params:[actor,'0x56BC75E2D63100000']});await publicClient.request({method:'anvil_impersonateAccount',params:[actor]});
const wallet=createWalletClient({account:actor,chain:baseSepolia,transport});
const tokenAbi=parseAbi(['function faucet()','function approve(address,uint256) returns (bool)']);
const poolAbi=parseAbi(['function supply(address,uint256,address,uint16)','function borrow(address,uint256,uint256,uint16,address)']);
const eth='0xb86B745addB839296a84E21390f9479971c02751',usd='0x7f694cEd11Ac412347f141AE91B715d01C5Dc4b8',pool='0xd338733D4caF463Bf3d6cCa66eF0E6380A65979a';
for(const request of [{address:eth,abi:tokenAbi,functionName:'faucet'},{address:usd,abi:tokenAbi,functionName:'faucet'},{address:eth,abi:tokenAbi,functionName:'approve',args:[pool,parseUnits('1',18)]},{address:eth,abi:poolAbi,functionName:'supply',args:[eth,parseUnits('1',18),actor,0],address:pool},{address:pool,abi:poolAbi,functionName:'borrow',args:[usd,parseUnits('100',6),2,0,actor]},{address:usd,abi:tokenAbi,functionName:'approve',args:[pool,parseUnits('10',6)]},{address:pool,abi:poolAbi,functionName:'supply',args:[usd,parseUnits('10',6),actor,0]}]){const hash=await wallet.writeContract({...request,gas:1000000n});const receipt=await publicClient.waitForTransactionReceipt({hash});if(receipt.status!=='success')throw Error(`Fork fixture ${request.functionName} failed`)}
const out=resolve('../design-v14-review/live-desktop');await mkdir(out,{recursive:true});const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});const captures=[];
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.addInitScript(({actor,rpc})=>{window.ethereum={request:async({method,params=[]})=>{if(method==='eth_requestAccounts'||method==='eth_accounts')return [actor];if(method==='eth_chainId')return '0x14a34';if(method==='wallet_switchEthereumChain'||method==='wallet_addEthereumChain')return null;if(method==='eth_sendTransaction'){const response=await fetch(rpc,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params})});const data=await response.json();if(data.error)throw Error(data.error.message);return data.result}throw Error('Capture provider does not support '+method)},on(){}}},{actor,rpc:rpc.href});
 const snap=async(name,description,fullPage=false)=>{await page.screenshot({path:resolve(out,name+'.png'),fullPage});captures.push({name,description})};
 await page.goto(ui,{waitUntil:'networkidle'});await page.locator('#assets-supply .position-row').first().waitFor({timeout:30000});await snap('dashboard-disconnected','Dashboard before wallet connection',true);
 await page.getByRole('button',{name:'Connect wallet'}).first().click();await snap('wallet-options','Wallet chooser using a synthetic injected provider');await page.locator('#connect-provider').click();await page.locator('#your-supplies .position-row').first().waitFor({timeout:30000});await snap('dashboard-position','Dashboard with a local-fork supply and borrow position',true);
 await page.getByRole('button',{name:'Faucet',exact:true}).click();await snap('faucet','Testnet faucet');await page.locator('#close').click();
 for(const [name,locator] of [['supply','#assets-supply [data-action="Supply"]'],['borrow','#assets-borrow [data-action="Borrow"]'],['withdraw','#your-supplies [data-action="Withdraw"]'],['repay','#your-borrows [data-action="Repay"]']]){
  await page.locator(locator).first().click();await snap(name,`${name} transaction form`);
  await page.locator('#amount').fill(name==='repay'?'1':'0.1');await snap(name+'-amount',`${name} with an entered amount`);
  if(name==='supply'){await page.locator('input[name=supply-emode][value="1"]').check();await snap('supply-emode-change','Supply with another E-Mode category selected');await page.locator('input[name=supply-emode][value="0"]').check()}
  if(name==='repay'){await page.locator('#source-trigger').click();await snap('repay-source-menu','Repayment source menu');await page.locator('[data-source=atoken]').click();await snap('repay-atoken','Repay with the supplied aToken as source')}
  await page.locator('#close').click()
 }
 await page.locator('#your-supplies [role="switch"]').first().click();await snap('collateral','Collateral management');await page.locator('#close').click();
 await page.locator('#manage-emode').click();await snap('emode','E-Mode management');await page.locator('#close').click();
 for(const [hash,name,description,selector] of [['markets','markets','Market overview','.market-card'],['asset-0','asset-detail','Asset detail','#asset-position'],['liquidations','liquidations','Liquidations page','#borrower'],['activity','activity','Activity page','#activity-results']]){await page.evaluate(hash=>location.hash=hash,hash);await page.locator(selector).first().waitFor({timeout:30000});if(name==='asset-detail'){await snap('asset-loading','Asset detail while historical APY loads',true);await page.waitForFunction(()=>[...document.querySelectorAll('[data-apy-history]')].every(el=>!el.textContent.includes('Loading historical')),null,{timeout:60000})}await snap(name,description,true)}
 await page.evaluate(()=>location.hash='dashboard');await page.locator('#assets-supply .position-row').first().waitFor();await page.locator('#assets-supply [data-action="Supply"]').first().click();await page.locator('#amount').fill('0.1');await page.locator('#submit').click();await page.getByText(/Review complete/).waitFor({timeout:30000});await snap('supply-review','Supply reviewed on the local fork');await page.locator('#submit').click();try{await page.waitForFunction(()=>/Approval confirmed|Transaction confirmed|Error|error|reverted/.test(document.querySelector('#status')?.textContent||''),null,{timeout:90000})}catch(error){console.error('Supply capture status:',await page.locator('#status').innerText());throw error}if((await page.locator('#status').innerText()).includes('Approval confirmed')){await snap('supply-approval','Supply token approval confirmed on the local fork');await page.locator('#submit').click();await page.getByText(/Transaction confirmed/).waitFor({timeout:90000})}if(await page.locator('#status a').count()!==1)throw Error('Confirmed transaction must offer a concise explorer link');if(!(await page.locator('#done').isVisible()))throw Error('Confirmed transaction must offer a clear Done action');await snap('supply-confirmed','Supply transaction confirmed on the local fork');await page.locator('#done').click();if(await page.locator('#modal').evaluate(dialog=>dialog.open))throw Error('Done must close the completed transaction modal');
 await writeFile(resolve(out,'manifest.json'),JSON.stringify({viewport:'1440 × 900',source:'Application rendered against a local Base Sepolia fork',fixture:'Synthetic fork wallet provider and local-fork position',captures},null,2)+'\n');
 console.log(`Captured ${captures.length} real UI states in ${out}`);
}finally{await browser.close();await publicClient.request({method:'anvil_stopImpersonatingAccount',params:[actor]})}
