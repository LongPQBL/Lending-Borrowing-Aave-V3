// Base Sepolia produces approximately one block every two seconds.
export function historyBlocks(head,deployment,span=302400n,intervals=7){
 if(head<deployment||span<0n||!Number.isInteger(intervals)||intervals<1)return [];
 const start=head-span>deployment?head-span:deployment,range=head-start,blocks=[];
 for(let i=0;i<=intervals;i++){const block=start+range*BigInt(i)/BigInt(intervals);if(blocks.at(-1)!==block)blocks.push(block)}
 return blocks;
}
export async function historySeries(blocks,read){
 const values=await Promise.allSettled(blocks.map(read));
 return values.flatMap((result,i)=>result.status==='fulfilled'?[{block:blocks[i],supply:result.value[0],borrow:result.value[1]}]:[]);
}
// Block samples are genuine reserve rates; this never synthesizes observations.
export function historyChart(series,field){
 if(series.length<2||!['supply','borrow'].includes(field))return null;
 const points=series.map(item=>({block:item.block,value:Math.expm1(Math.log1p(Number(item[field])/1e27/31536000)*31536000)*100}));
 if(points.some(point=>!Number.isFinite(point.value)))return null;
 const ceiling=Math.max(.01,...points.map(point=>point.value))*1.15;
 const coords=points.map((point,i)=>({x:8+i*344/(points.length-1),y:92-point.value/ceiling*78,...point}));
 const path=coords.map((point,i)=>`${i?'L':'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');
 return `<svg viewBox="0 0 360 100" preserveAspectRatio="none" role="img" aria-label="${field==='supply'?'Supply':'Borrow'} APY history from block ${points[0].block} to ${points.at(-1).block}"><path d="${path}" fill="none" stroke="currentColor" stroke-width="2"/>${coords.map(point=>`<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="3" fill="currentColor"><title>Block ${point.block}: ${point.value.toFixed(2)}%</title></circle>`).join('')}</svg>`;
}
