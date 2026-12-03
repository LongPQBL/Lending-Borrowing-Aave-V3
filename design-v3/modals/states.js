// Static design specimens. These controls do not execute transactions.
const groups = [
  ['Supply',['empty','default','review','approval','approval-pending','final-review','pending','success','error','rejected']],
  ['Withdraw',['empty','default','review','pending','success','error','rejected']],
  ['Borrow',['empty','default','review','pending','success','error','rejected']],
  ['Repay',['empty','default','source','review','approval','approval-pending','final-review','pending','success','error','rejected']],
  ['Collateral',['default','enable','pending','success','error']],
  ['E-Mode',['default','incompatible','pending','success','error']],
  ['Liquidation',['default','review','approval','final-review','changed','pending','success','error']]
];
const examples={
 Supply:{asset:'dETH',amount:'0.1',available:'Wallet balance: 1 dETH',risk:'1.60 → 1.76',after:'1.1 dETH',afterLabel:'Supply balance'},
 Withdraw:{asset:'dETH',amount:'0.1',available:'Supply balance: 1 dETH',risk:'1.60 → 1.44',after:'0.9 dETH',afterLabel:'Remaining supply'},
 Borrow:{asset:'dUSD',amount:'200',available:'Available to borrow: up to 500 dUSD',risk:'1.60 → 1.33',after:'1,200 dUSD',afterLabel:'Borrow balance'},
 Repay:{asset:'dUSD',amount:'200',available:'Wallet balance: 400 dUSD',risk:'1.60 → 2.00',after:'800 dUSD',afterLabel:'Remaining debt'}
};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;');
const line=(a,b)=>`<div class="detail"><span>${a}</span><strong>${b}</strong></div>`;
const button=(label,muted=false)=>`<div class="button${muted?' muted':''}">${label}</div>`;
const frame=(title,content)=>`<div class="modal"><div class="head"><h3>${title}</h3><span class="close">×</span></div>${content}</div>`;
const notice=(s,error=false)=>`<div class="notice${error?' error':''}">${s}</div>`;
const detail=(html)=>`<div class="details">${html}</div>`;
const status=(icon,title,copy,kind='')=>`<div class="state"><div class="state-icon ${kind}">${icon}</div><h4>${title}</h4><p>${copy}</p></div>`;
const amount=(x,empty=false,selector=false)=>`<div class="row meta"><span>Amount</span><span>${x.available} <span class="max">MAX</span></span></div><div class="field row"><span><span class="amount" ${empty?'style="color:#767887"':''}>${empty?'0.00':x.amount}</span><span class="meta" style="display:block;margin-top:4px">${empty?'—':`≈ $${(Number(x.amount)*(x.asset==='dETH'?2000:1)).toFixed(2)}`}</span></span><span class="asset"><i class="coin ${x.asset==='dUSD'?'usd':''}">${x.asset==='dUSD'?'d$':'dE'}</i>${x.displayAsset||x.asset} ${selector?'<span class="chev">⌄</span>':''}</span></div>`;
const metrics=x=>line(x.afterLabel,x.after)+line('Health factor',x.risk)+line('Network fee','0.0001 ETH');
function transaction(group,state){
 const x=examples[group], title=`${group} ${x.asset}`, desc=`${x.amount} ${x.asset}`;
 if(state==='empty')return frame(title,amount(x,true,group==='Repay')+detail(line('Health factor','1.60')+line('Network fee','—'))+button('Enter an amount',true));
 if(state==='default')return frame(title,amount(x,false,group==='Repay')+detail(metrics(x))+button('Continue'));
 if(state==='source')return frame(title,amount({...x,amount:'100',displayAsset:'adUSD',available:'Supplied balance: 100 adUSD'},false,true)+`<div class="menu"><div class="row asset"><span>Wallet dUSD</span></div><div class="meta" style="margin:6px 0 16px">400 dUSD available</div><div class="row asset"><span>Supplied dUSD</span><span class="good">✓</span></div><div class="meta" style="margin-top:6px">100 adUSD available · collateral disabled</div></div>`+detail(line('Remaining debt','900 dUSD')+line('Health factor','1.60 → 1.78'))+button('Continue'));
 if(state==='review'||state==='final-review')return frame(`Review ${group.toLowerCase()}`,`<div class="review"><div class="meta">${group} amount</div><div class="emphasis" style="margin-top:8px">${desc}</div></div>`+detail(metrics(x))+(state==='final-review'?notice('Approval confirmed. Review your transaction before continuing.'):'')+button(`${group} ${x.asset}`));
 if(state==='approval')return frame(title,`<div class="steps"><span class="step active">1</span> Approval <span style="flex:1;border-top:1px solid #494858"></span><span class="step">2</span> ${group}</div>`+detail(line('Amount',desc)+line('Approval required',x.asset)+line('Estimated approval fee','0.0001 ETH'))+notice(`Allow the pool to use ${x.asset} before continuing.`)+button(`Approve ${x.asset}`));
 if(state==='approval-pending')return frame(title,status('◌','Approval pending','Approval submitted. Waiting for network confirmation.')+detail(line('Asset',x.asset)+line('Status','Pending'))+`<div class="link">View approval transaction ↗</div>`);
 if(state==='pending')return frame(title,status('◌','Transaction pending','Transaction submitted. Waiting for network confirmation.')+detail(line('Amount',desc)+line('Status','Pending'))+`<div class="link">View transaction ↗</div>`);
 if(state==='success')return frame(title,status('✓','Transaction successful',`${group} confirmed: ${desc}.`,'success')+detail(line('Amount',desc))+button('Done')+`<div class="link">Review transaction ↗</div>`);
 if(state==='error')return frame(title,status('!','Transaction failed','The transaction could not be completed. Check the transaction details before trying again.','error')+notice('Check the transaction status in your wallet or explorer.',true)+button('Back to review')+`<div class="link">Close</div>`);
 return frame(title,status('×','Request rejected','The request was rejected in your wallet. Return to review to try again.','error')+button('Back to review')+`<div class="link">Close</div>`);
}
function settings(group,state){
 const collateral=group==='Collateral', title=group, name=collateral?'Enable dETH as collateral':'Enable Demo correlated E-Mode';
 const values=collateral?line('Asset','dETH')+line('Supply balance','1 dETH')+line('Health factor','— → 1.60'):line('Category','Demo correlated')+line('Max LTV','90.00%')+line('Liquidation threshold','93.00%')+line('Liquidation penalty','2.50%')+line('Health factor','1.60 → 1.86')+line('Collateral assets','dETH, dUSD')+line('Borrowable assets','dETH, dUSD');
 if(state==='default') return frame(title,collateral?`<div class="row"><span class="asset"><i class="coin">dE</i>dETH</span><span class="switch"></span></div>`+detail(line('Supply balance','1 dETH')+line('Health factor','1.60'))+notice('Disabling collateral applies to the full supplied balance and may be blocked if the position becomes unsafe.')+button('Review collateral'): `<div class="meta">Category</div><div class="category row"><span>Demo correlated</span><span class="chev">⌄</span></div>`+detail(values+line('Network fee','0.0001 ETH'))+button('Review E-Mode'));
 if(state==='enable')return frame(title,notice('Enable the entire dETH supply as collateral. This example starts with 1 dETH supplied, collateral disabled and no debt.')+detail(line('Supply balance','1 dETH')+line('Health factor','—')+line('Network fee','0.0001 ETH'))+button('Enable collateral'));
 if(state==='incompatible')return frame(title,`<div class="category row"><span>Demo correlated</span><span class="chev">⌄</span></div>`+notice('Conditional state: an incompatible debt must be repaid before this category can be enabled. Both demo assets are initially eligible.')+detail(line('Max LTV','90.00%')+line('Health factor','—'))+button('Enable E-Mode',true));
 if(state==='pending')return frame(title,status('◌','Transaction pending',`${name} was submitted. Waiting for network confirmation.`)+detail(line('Status','Pending'))+`<div class="link">View transaction ↗</div>`);
 if(state==='success')return frame(title,status('✓','Transaction successful',`${name} was confirmed.`,'success')+button('Done')+`<div class="link">Review transaction ↗</div>`);
 return frame(title,status('!','Transaction failed','Check the transaction status in your wallet or explorer before trying again.','error')+button('Back to review')+`<div class="link">Close</div>`);
}
function liquidation(state){
 const title='Liquidate position';
 const rows=line('Borrower','0x8a2…41c9')+line('Debt to repay','dUSD')+line('Collateral received','dETH')+line('Health factor','0.96');
 const estimate=line('Debt to repay','200 dUSD')+line('Gross collateral','0.105 dETH')+line('Protocol fee','—')+line('Net collateral','—')+line('Network fee','0.0001 ETH');
 if(state==='default')return frame(title,`<div class="meta">Borrower address</div><div class="field">0x8a2…41c9</div>`+detail(rows)+notice('Liquidation estimates depend on current prices, close limits and protocol fees.')+button('Continue'));
 if(state==='review'||state==='final-review')return frame('Review liquidation',detail(estimate)+(state==='final-review'?notice('Approval confirmed. Refresh and review the latest estimates.'):notice('Estimated amounts may change before execution.'))+notice('Net collateral estimate is unavailable. Refresh before continuing.')+button('Liquidate',true));
 if(state==='approval')return frame(title,`<div class="steps"><span class="step active">1</span> Approval <span style="flex:1;border-top:1px solid #494858"></span><span class="step">2</span> Liquidate</div>`+detail(line('Debt to repay','200 dUSD')+line('Approval required','dUSD')+line('Estimated approval fee','0.0001 ETH'))+button('Approve dUSD'));
 if(state==='changed')return frame(title,notice('The position or estimate changed. Refresh the values and review them before continuing.')+detail(line('Health factor','Updated value required')+line('Debt to repay','Updated value required')+line('Net collateral','Updated value required'))+button('Refresh estimate')+button('Liquidate',true));
 if(state==='pending')return frame(title,status('◌','Liquidation pending','Transaction submitted. Waiting for network confirmation.')+detail(line('Status','Pending'))+`<div class="link">View transaction ↗</div>`);
 if(state==='success')return frame(title,status('✓','Liquidation confirmed','Review the transaction for final repaid debt and collateral received.','success')+button('Done')+`<div class="link">Review transaction ↗</div>`);
 return frame(title,status('!','Transaction failed','The position may have changed. Check the transaction status and refresh before trying again.','error')+button('Refresh position')+`<div class="link">Close</div>`);
}
const query=new URLSearchParams(location.search);
const selected=query.get('group');
const selectedState=query.get('state');
if(selectedState){ document.querySelector('.top').style.display='none'; document.body.classList.add('single'); }
const root=document.querySelector('#content');
for(const [group,allStates] of groups){
 const states=selectedState ? allStates.filter(s=>s===selectedState) : allStates;
 if(!states.length)continue;
 if(selected && selected.toLowerCase()!==group.toLowerCase())continue;
 const section=document.createElement('section');section.className='section';
 section.innerHTML=`<h2>${esc(group)}</h2><div class="sub">Individual desktop state studies · illustrative data</div><div class="grid">${states.map(state=>`<div class="sample"><div class="label">${esc(group)} · ${esc(state.replaceAll('-',' '))}</div><div class="stage">${examples[group]?transaction(group,state):group==='Liquidation'?liquidation(state):settings(group,state)}</div></div>`).join('')}</div>`;
 root.append(section);
}

if(selectedState){const card=document.querySelector('.sample');if(card)document.body.dataset.cardHeight=Math.ceil(card.getBoundingClientRect().bottom);}
// Measurement metadata for reviewing the static desktop captures.
const samples=[...document.querySelectorAll('.sample')];
document.body.dataset.maxCardHeight=Math.ceil(Math.max(0,...samples.map(el=>el.getBoundingClientRect().height)));
document.body.dataset.horizontalOverflow=document.documentElement.scrollWidth>document.documentElement.clientWidth?'yes':'no';
document.body.dataset.cardCount=samples.length;
