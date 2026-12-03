import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {createServer} from 'node:net';
import {readFile} from 'node:fs/promises';
import {createPublicClient,createWalletClient,http,parseEther,parseUnits,parseAbi,encodeFunctionData} from 'viem';
import {generatePrivateKey,privateKeyToAccount} from 'viem/accounts';
import {baseSepolia} from 'viem/chains';
const source=process.env.BASE_SEPOLIA_RPC||'';
if(process.env.DEMO_FORK_TEST!=='1'||!['127.0.0.1','localhost','[::1]'].includes(new URL(source).hostname)) throw Error('This test requires an explicit local fork');
async function freePort(){const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const port=server.address().port;await new Promise(resolve=>server.close(resolve));return port}
const rpcPort=await freePort(),uiPort=await freePort(),rpc=`http://127.0.0.1:${rpcPort}`,url=`http://127.0.0.1:${uiPort}/`;
const fork=spawn('anvil',['--fork-url',source,'--port',String(rpcPort),'--silent'],{stdio:'ignore'});
let vite,browser;
try{
  const pub=createPublicClient({chain:baseSepolia,transport:http(rpc,{retryCount:0,timeout:1000})});
  let ready=false;for(let i=0;i<100&&!ready;i++){try{await pub.getChainId();ready=true}catch{await new Promise(resolve=>setTimeout(resolve,100))}}if(!ready)throw Error('Isolated fork failed to start');
  const borrower=privateKeyToAccount(generatePrivateKey()),liquidator=privateKeyToAccount(generatePrivateKey()),borrowerWallet=createWalletClient({account:borrower,chain:baseSepolia,transport:http(rpc)});
  const pool='0xd338733D4caF463Bf3d6cCa66eF0E6380A65979a',eth='0xb86B745addB839296a84E21390f9479971c02751',usd='0x7f694cEd11Ac412347f141AE91B715d01C5Dc4b8',oracle='0x140E3262E693BeC20152fA2adF71460a24f31950';
  const tokenAbi=JSON.parse(await readFile(new URL('../src/token.json',import.meta.url))),poolAbi=JSON.parse(await readFile(new URL('../src/pool.json',import.meta.url))),feedAbi=parseAbi(['function owner() view returns (address)','function setPrice(int256)']);
  for(const account of [borrower,liquidator])await pub.request({method:'anvil_setBalance',params:[account.address,'0xDE0B6B3A7640000']});
  async function send(wallet,address,abi,functionName,args=[]){const hash=await wallet.writeContract({address,abi,functionName,args,gas:3000000n});assert.equal((await pub.waitForTransactionReceipt({hash})).status,'success')}
  const liquidatorWallet=createWalletClient({account:liquidator,chain:baseSepolia,transport:http(rpc)});
  await send(borrowerWallet,eth,tokenAbi,'faucet');await send(borrowerWallet,eth,tokenAbi,'approve',[pool,parseEther('1')]);await send(borrowerWallet,pool,poolAbi,'supply',[eth,parseEther('1'),borrower.address,0]);await send(borrowerWallet,pool,poolAbi,'borrow',[usd,parseUnits('500',6),2,0,borrower.address]);await send(liquidatorWallet,usd,tokenAbi,'faucet');
  const owner=await pub.readContract({address:oracle,abi:feedAbi,functionName:'owner'});await pub.request({method:'anvil_impersonateAccount',params:[owner]});await pub.request({method:'anvil_setBalance',params:[owner,'0xDE0B6B3A7640000']});const hash=await pub.request({method:'eth_sendTransaction',params:[{from:owner,to:oracle,data:encodeFunctionData({abi:feedAbi,functionName:'setPrice',args:[600n*10n**8n]}),gas:'0x2dc6c0'}]});assert.equal((await pub.waitForTransactionReceipt({hash})).status,'success');
  const accountData=await pub.readContract({address:pool,abi:poolAbi,functionName:'getUserAccountData',args:[borrower.address]});assert(accountData[5]<10n**18n,'fixture must be liquidatable');
  vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','127.0.0.1','--port',String(uiPort),'--strictPort','--bypass-lock'],{cwd:process.cwd(),env:{...process.env,VITE_RPC_URL:rpc,VITE_LOG_RPC_URL:rpc},stdio:'ignore'});
  ready=false;for(let i=0;i<100&&!ready;i++){try{ready=(await fetch(url)).ok}catch{}if(!ready)await new Promise(resolve=>setTimeout(resolve,100))}if(!ready)throw Error('Isolated UI failed to start');
  browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  for(const change of ['account','network']){
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    await page.addInitScript(({account})=>{let chain='0x14a34',current=account,chainHandler,accountHandler;window.sentTransactions=0;window.chainSwitches=0;window.accountReturned=false;window.accountGateEntered=false;window.pauseAccountCheck=false;window.releaseAccountCheck=()=>{};window.changeNetwork=()=>{chain='0x1';chainHandler?.(chain)};window.changeAccount=()=>{current='0x0000000000000000000000000000000000000001';accountHandler?.([current])};window.ethereum={on:(event,fn)=>{if(event==='chainChanged')chainHandler=fn;if(event==='accountsChanged')accountHandler=fn},request:async({method})=>{if(method==='eth_requestAccounts')return [current];if(method==='eth_accounts'){if(window.pauseAccountCheck){window.accountGateEntered=true;await new Promise(resolve=>window.releaseAccountCheck=resolve);window.pauseAccountCheck=false;window.accountReturned=true}return [current]}if(method==='eth_chainId')return chain;if(method==='wallet_switchEthereumChain'){window.chainSwitches++;chain='0x14a34';return null}if(method==='eth_sendTransaction'){window.sentTransactions++;throw Error('Unexpected wallet submission')}throw Error('Unsupported '+method)}}},{account:liquidator.address});
    try{await page.goto(url,{waitUntil:'networkidle'});await page.getByRole('button',{name:'Connect wallet'}).click();await page.locator('#connect-provider').click();await page.getByRole('link',{name:'Liquidations'}).click();await page.locator('#borrower').fill(borrower.address);await page.locator('#lookup').click();await page.getByRole('button',{name:'Liquidate',exact:true}).click();await page.locator('#liquidation-amount').fill('1000');await page.getByText(/Net received:/).waitFor({timeout:30000});await page.locator('#submit').click();await page.getByText('Review complete. Confirm to open your wallet.').waitFor({timeout:30000});await page.evaluate(()=>window.pauseAccountCheck=true);await page.locator('#submit').click();await page.waitForFunction(()=>window.accountGateEntered,null,{timeout:30000});await page.evaluate(mode=>{if(mode==='account')window.changeAccount();else window.changeNetwork();window.releaseAccountCheck()},change);await page.waitForFunction(mode=>mode==='network'?window.chainSwitches>=2:window.accountReturned,change,{timeout:30000});await page.waitForTimeout(1000);assert.equal(await page.evaluate(()=>window.sentTransactions),0,`liquidation: ${change} change must prevent wallet submission`);console.log(`PASS: Liquidation blocks wallet submission after ${change} change`)}finally{await page.close()}
  }
  const after=await pub.readContract({address:pool,abi:poolAbi,functionName:'getUserAccountData',args:[borrower.address]});assert.equal(after[1],accountData[1],'no liquidation must alter the borrower debt');
}finally{if(browser)await browser.close();if(vite)vite.kill();fork.kill()}
