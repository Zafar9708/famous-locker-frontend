export function calculateEmi({price,down=0,rate=0,periods,frequency='monthly',method='zero',fee=0,gst=0}){
 const values=[price,down,rate,periods,fee,gst].map(Number);if(values.some(n=>!Number.isFinite(n)||n<0))throw Error('Invalid amount');[price,down,rate,periods,fee,gst]=values;
 if(!Number.isInteger(periods)||periods<1||periods>520||down>=price||rate>100||gst>100)throw Error('Invalid loan terms');
 const yearly={monthly:12,weekly:52,fortnightly:26}[frequency];if(!yearly||!['zero','flat','reducing'].includes(method))throw Error('Invalid repayment method');
 const principal=Math.round((price-down+fee*(1+gst/100))*100);const r=rate/100/yearly;
 const interest=method==='flat'?Math.round(principal*r*periods):method==='reducing'&&r?Math.max(0,Math.round(principal*r/(1-(1+r)**-periods)*periods-principal)):0;
 const total=principal+interest, regular=Math.floor(total/periods);return {principal:principal/100,interest:interest/100,total:total/100,installment:regular/100,amounts:Array.from({length:periods},(_,i)=>(regular+(i===periods-1?total-regular*periods:0))/100)};
}
