const names={supply:'Supply',withdraw:'Withdraw',borrow:'Borrow',repay:'Repay',repaywithatokens:'Repay',liquidationcall:'Liquidation',reserveusedascollateralenabled:'Collateral',reserveusedascollateraldisabled:'Collateral',setuserusereserveascollateral:'Collateral',useremodeset:'E-Mode',setuseremode:'E-Mode',faucet:'Faucet',approve:'Approval'};
export function activityName(action){return names[String(action||'').toLowerCase()]||String(action||'Unknown')}
export function mergeActivity(local,chain,account){
  const expected=String(account||'').toLowerCase(),result=[...chain],known=new Set(chain.map(x=>String(x.hash||'').toLowerCase()).filter(Boolean));
  for(const item of local){if(typeof item.account!=='string'||item.account.toLowerCase()!==expected)continue;const hash=String(item.hash||'').toLowerCase();if(hash&&known.has(hash))continue;result.push(item);if(hash)known.add(hash)}
  return result;
}
export function filterSortActivity(list,filter,order){
  const sign=order==='oldest'?1:-1;
  return list.filter(x=>filter==='all'||activityName(x.action).toLowerCase()===filter.toLowerCase()).sort((a,b)=>{
    const av=Number(a.time)||0,bv=Number(b.time)||0;if(!av&&!bv){const ab=BigInt(a.block||0),bb=BigInt(b.block||0);return ab===bb?0:(ab>bb?1:-1)*sign}if(!av)return 1;if(!bv)return -1;return (av-bv)*sign;
  });
}
// Merge into the latest stored snapshot synchronously so unrelated tabs' records survive.
export function persistActivityReceipts(storage,entries){
  const saved=JSON.parse(storage.getItem('demoActivity')||'[]');if(!Array.isArray(saved))throw Error('Invalid activity data');
  let changed=false;
  for(const entry of entries){if(!entry.reconciled||!entry.hash||!['Success','Failed'].includes(entry.state))continue;const found=saved.find(item=>item.hash===entry.hash&&item.account?.toLowerCase()===entry.account?.toLowerCase());if(found?.state==='Pending'){found.state=entry.state;found.reconciled=true;changed=true}}
  if(changed)storage.setItem('demoActivity',JSON.stringify(saved));
}
