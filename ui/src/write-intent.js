export const operationFor=functionName=>['repay','repayWithATokens'].includes(functionName)?'repay':functionName;
const storageKey=key=>'margin-demo-intent:'+key.account.toLowerCase()+':'+key.action;
export function writeIntent(storage,key,value){storage.setItem(storageKey(key),JSON.stringify(value))}
export function readIntent(storage,key){const value=storage.getItem(storageKey(key));if(value===null)return null;let intent;try{intent=JSON.parse(value)}catch{throw Error('Invalid transaction intent')}if(!intent||typeof intent!=='object'||!['awaiting-wallet','submitted','resolved'].includes(intent.state)||(['submitted','resolved'].includes(intent.state)&&!(typeof intent.hash==='string'&&/^0x[0-9a-f]{64}$/i.test(intent.hash)))||(intent.state==='resolved'&&!['success','reverted'].includes(intent.outcome)))throw Error('Invalid transaction intent');return intent}
export function clearIntent(storage,key){storage.removeItem(storageKey(key))}
