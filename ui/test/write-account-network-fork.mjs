import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {createPublicClient,createWalletClient,http,parseEther,parseUnits} from 'viem';
import {generatePrivateKey,privateKeyToAccount} from 'viem/accounts';
import {baseSepolia} from 'viem/chains';
import {readFile} from 'node:fs/promises';
const rpc=process.env.BASE_SEPOLIA_RPC||'';
if(process.env.DEMO_FORK_TEST!=='1'||!['127.0.0.1','localhost','[::1]'].includes(new URL(rpc).hostname)) throw Error('This test requires an explicit local fork');
const url=process.env.DEMO_UI_URL||'http://127.0.0.1:5173/';
const transport=http(rpc),pub=createPublicClient({chain:baseSepolia,transport}),actor=privateKeyToAccount(generatePrivateKey()),wallet=createWalletClient({account:actor,chain:baseSepolia,transport});
const pool='0xd338733D4caF463Bf3d6cCa66eF0E6380A65979a',eth='0xb86B745addB839296a84E21390f9479971c02751',usd='0x7f694cEd11Ac412347f141AE91B715d01C5Dc4b8';
const tokenAbi=JSON.parse(await readFile(new URL('../src/token.json',import.meta.url))),poolAbi=JSON.parse(await readFile(new URL('../src/pool.json',import.meta.url)));
await pub.request({method:'anvil_setBalance',params:[actor.address,'0xDE0B6B3A7640000']});
async function send(address,abi,functionName,args=[]){await pub.simulateContract({account:actor.address,address,abi,functionName,args});const hash=await wallet.writeContract({address,abi,functionName,args,gas:3000000n});const receipt=await pub.waitForTransactionReceipt({hash});assert.equal(receipt.status,'success')}
for(const [token,amount] of [[eth,parseEther('1')],[usd,parseUnits('100',6)]]){await send(token,tokenAbi,'faucet');await send(token,tokenAbi,'approve',[pool,amount]);await send(pool,poolAbi,'supply',[token,amount,actor.address,0])}
await send(pool,poolAbi,'borrow',[usd,parseUnits('1',6),2,0,actor.address]);
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
try{
  for(const action of ['Supply','Borrow','Repay','Withdraw','Collateral','E-Mode'])for(const change of ['account','network']){
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    await page.addInitScript(({account})=>{let chain='0x14a34',currentAccount=account,chainHandler,accountHandler;window.sentTransactions=0;window.chainSwitches=0;window.accountReturned=false;window.accountGateEntered=false;window.pauseAccountCheck=false;window.releaseAccountCheck=()=>{};window.changeNetwork=()=>{chain='0x1';chainHandler?.(chain)};window.changeAccount=()=>{currentAccount='0x0000000000000000000000000000000000000001';accountHandler?.([currentAccount])};window.ethereum={on:(event,fn)=>{if(event==='chainChanged')chainHandler=fn;if(event==='accountsChanged')accountHandler=fn},request:async({method})=>{if(method==='eth_requestAccounts')return [currentAccount];if(method==='eth_accounts'){if(window.pauseAccountCheck){window.accountGateEntered=true;await new Promise(resolve=>window.releaseAccountCheck=resolve);window.pauseAccountCheck=false;window.accountReturned=true}return [currentAccount]}if(method==='eth_chainId')return chain;if(method==='wallet_switchEthereumChain'){window.chainSwitches++;chain='0x14a34';return null}if(method==='eth_sendTransaction'){window.sentTransactions++;throw Error('Unexpected wallet submission')}throw Error('Unsupported '+method)}}},{account:actor.address});
    try{
      await page.goto(url,{waitUntil:'networkidle'});await page.getByRole('button',{name:'Connect wallet'}).click();await page.locator('#connect-provider').click();
      if(action==='E-Mode'){await page.getByRole('button',{name:'Manage E-Mode',exact:true}).click();await page.locator('input[name=emode][value="1"]').check()}
      else if(action==='Collateral'){await page.locator('#your-supplies .position-row').filter({hasText:'dETH'}).getByRole('switch',{name:'dETH collateral',checked:true}).click()}
      else {const container=action==='Supply'?'#assets-supply':action==='Borrow'?'#assets-borrow':action==='Repay'?'#your-borrows':'#your-supplies',symbol=action==='Repay'||action==='Borrow'?'dUSD':'dETH';await page.locator(`${container} .position-row`).filter({hasText:symbol}).getByRole('button',{name:action,exact:true}).click();await page.locator('#amount').fill('0.01')}
      await page.locator('#submit').click();await page.getByText(/Review complete/).waitFor({timeout:30000});await page.evaluate(()=>window.pauseAccountCheck=true);await page.locator('#submit').click();try{await page.waitForFunction(()=>window.accountGateEntered,null,{timeout:10000})}catch(e){console.error(action,change,await page.locator('#status').innerText());throw e}await page.evaluate(mode=>{if(mode==='account')window.changeAccount();else window.changeNetwork();window.releaseAccountCheck()},change);await page.waitForFunction(mode=>mode==='network'?window.chainSwitches>=2:window.accountReturned,change,{timeout:30000});await page.waitForTimeout(1000);assert.equal(await page.evaluate(()=>window.sentTransactions),0,`${action}: ${change} change must prevent wallet submission`);
      console.log(`PASS: ${action} blocks wallet submission after ${change} change`);
    }finally{await page.close()}
  }
}finally{await browser.close()}
