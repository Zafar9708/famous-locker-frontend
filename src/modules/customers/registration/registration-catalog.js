export const standardCategories=['Mobile','Tablet','Smart TV','Normal TV','Refrigerator','Air Conditioner','Washing Machine','Laptop','Desktop Computer','Inverter','Battery','Electronics','Other Products'];
export const activeProducts=products=>products.filter(p=>p.status!=='Inactive'&&p.status!=='Archived');
export const unique=values=>[...new Map(values.filter(Boolean).map(v=>[String(v).normalize('NFKC').toLowerCase(),v])).values()].sort((a,b)=>a.localeCompare(b));
export const OTHER='__add_new__';
export const same=(a,b)=>String(a||'').trim().normalize('NFKC').toLowerCase()===String(b||'').trim().normalize('NFKC').toLowerCase();
export const isMobileCategory=value=>['mobile','mobile phone','mobile phones','smartphone','smartphones','mobiles'].includes(String(value||'').trim().toLowerCase());
export const validImei=value=>/^\d{15}$/.test(value)&&!/^0+$/.test(value)&&[...value].reduce((s,d,i)=>{let n=Number(d)*(i%2?2:1);return s+(n>9?n-9:n)},0)%10===0;
export function identifierHelp(product) {
 if(!product)return '';
 if(product.identifierType==='dual-imei')return 'IMEI 1 and IMEI 2 will come from the selected inventory unit during EMI sale.';
 if(product.identifierType==='imei')return 'IMEI will come from the selected inventory unit during EMI sale.';
 if(product.identifierType==='serial')return 'Serial number will be selected from inventory at the time of sale.';
 if(product.identifierType==='quantity')return 'Quantity-based stock. No IMEI or serial number is required.';
 return 'The exact inventory unit will be selected during EMI sale.';
}
