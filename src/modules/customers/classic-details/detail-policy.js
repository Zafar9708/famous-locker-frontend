import {loanBalance} from '../../../features/loanBook.js';
export function customerRecords(scope,id){
 const same=x=>String(x.customerId)===String(id);
 const loans=(scope.loans||[]).filter(same),payments=(scope.payments||[]).filter(same);
 return {loans,payments,outstanding:loans.reduce((n,l)=>n+loanBalance(l),0),active:loans.filter(l=>String(l.status).toLowerCase()==='active').length};
}
export function exactCustomer(response,id){return response?.rows?.find(x=>String(x._id)===String(id))||null}
export const managerRoles=['Admin','Retailer','Distributor','Super Distributor'];
export function detailTabs(ctx){
 const tabs=['Overview','Loans','Products','Payments','Documents','Devices','Activity','Support'];
 if(ctx.mode==='live'&&ctx.catalogApi&&[...managerRoles,'Staff'].includes(ctx.actor.role))tabs.push('Contacts','Portal access');
 else if(ctx.mode!=='live'&&managerRoles.includes(ctx.actor.role))tabs.push('Portal access');
 return tabs;
}
export function contactPayload(form,revision){
 const contact=k=>{const name=String(form[k+'Name']||'').trim(),mobile=String(form[k+'Mobile']||'').trim(),relationship=String(form[k+'Relationship']||'').trim();if(!name&&!mobile&&!relationship)return null;if(!name||!mobile||!relationship)throw Error('Complete all three fields for each contact you add.');if(!/^[6-9]\d{9}$/.test(mobile))throw Error('Enter a valid 10-digit mobile number for each contact.');if(name.length>160||relationship.length>80)throw Error('Contact name or relationship is too long.');return {name,mobile,relationship}};
 const nominee=contact('nominee'),references=[0,1,2].map(i=>contact('ref'+i)).filter(Boolean);if(new Set(references.map(x=>x.mobile)).size!==references.length)throw Error('Duplicate reference mobile numbers are not allowed.');return {revision,nominee,references};
}
