const SECONDS_PER_YEAR=31536000;
const effectiveRate=ray=>Math.expm1(Math.log1p(Number(ray)/1e27/SECONDS_PER_YEAR)*SECONDS_PER_YEAR);
// Annualized, current-rate estimate; rewards and future rate changes are excluded.
export function netApy(assets){
 let supplied=0n,debt=0n,interest=0;
 for(const a of assets){
  if(!a.user)continue;
  const [supply,stable,variable,,,stableRate]=a.user;
  if((supply>0n||stable>0n||variable>0n)&&a.price<=0n)return null;
  const unit=10n**BigInt(a.decimals),value=n=>n*a.price/unit;
  const sv=value(supply),sd=value(stable),vd=value(variable);
  supplied+=sv;debt+=sd+vd;
  interest+=Number(sv)*effectiveRate(a.market[5])-Number(sd)*effectiveRate(stableRate)-Number(vd)*effectiveRate(a.market[6]);
 }
 const equity=supplied-debt;
 if(equity<=0n)return null;
 const result=interest/Number(equity);
 return Number.isFinite(result)?result:null;
}
