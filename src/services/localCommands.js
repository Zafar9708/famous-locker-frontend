import {changeMaster} from '../features/catalogue.js';
import {validateReview} from '../features/reviewRequests.js';
import {addPartner,addStaff,saveProduct,adjustStock,saveCustomer,createCustomerAccess,transferCodes,addTicket,addFeedback,setSecondarySupportPhone,updatePartner,setStaffPermissions,scope,businessOwner,uid,canPage} from './workspace.js';
import {createLoan,payLoan} from '../features/loanBook.js';
function mutate(d,a,name,p){switch(name){
case 'catalogue.save':return changeMaster(d,a,p);
case 'partner.create':return addPartner(d,a,p);
case 'staff.create':return addStaff(d,a,p);
case 'partner.update':return updatePartner(d,a,p.id,p.form);
case 'staff.permissions':return setStaffPermissions(d,a,p.id,p.permissions);
case 'product.save':return saveProduct(d,a,p.form,p.id);
case 'inventory.adjust':return adjustStock(d,a,p.id,p.quantity,p.type);
case 'customer.save':return saveCustomer(d,a,p.form,p.id);
case 'customer.access':return createCustomerAccess(d,a,p.id,p.password);
case 'loan.create':return createLoan(d,a,p);
case 'loan.payment':return payLoan(d,a,p);
case 'code.transfer':return transferCodes(d,a,p.to,p.ids);
case 'support.create':return addTicket(d,a,p);
case 'feedback.create':return addFeedback(d,a,p);
case 'support.secondary':return setSecondarySupportPhone(d,a,p.secondarySupportPhone);
case 'notification.read':if(!scope(d,a).notifications.some(n=>n.id===p.id))throw Error('Notification unavailable');return {...d,notifications:d.notifications.map(n=>n.id===p.id&&n.owner===businessOwner(a)?{...n,read:true}:n)};
case 'profile.preferences':if(!['English','Hindi'].includes(p.language)||!['Enabled','Disabled'].includes(p.notifications))throw Error('Invalid preferences');return {...d,settings:{...d.settings,[a.id]:{...d.settings[a.id],...p}}};
case 'business.settings': {
 if(!['Admin','Super Distributor','Distributor','Retailer'].includes(a.role))throw Error('Access denied');const allowed=['shopName','address','gstin','supportPhone','invoicePrefix','bankName','accountLast4','ifsc'];const fields=Object.fromEntries(allowed.map(k=>[k,String(p[k]||'').trim().slice(0,200)]));if(!fields.shopName)throw Error('Shop name required');if(fields.gstin&&!/^[0-9A-Z]{15}$/.test(fields.gstin))throw Error('GSTIN must contain 15 letters/digits');if(fields.accountLast4&&!/^\d{4}$/.test(fields.accountLast4))throw Error('Enter only last four account digits');return {...d,settings:{...d.settings,[a.id]:{...d.settings[a.id],business:fields}}};}
case 'expense.create': {if(!canPage(a,'cashbook'))throw Error('Access denied');const amount=Number(p.amount),ref=String(p.reference||'').trim(),memo=String(p.memo||'').trim();if(!Number.isFinite(amount)||amount<=0||Math.abs(amount*100-Math.round(amount*100))>1e-6||!ref||!memo||!['Cash','UPI','Bank transfer'].includes(p.method)||!['Rent','Salary','Transport','Utilities','Other'].includes(p.category)||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||Number.isNaN(Date.parse(p.date))||p.date>new Date().toISOString().slice(0,10))throw Error('Invalid expense entry');if((d.expenses||[]).some(x=>x.owner===a.id&&x.reference.toLowerCase()===ref.toLowerCase()))throw Error('Duplicate expense reference');return {...d,expenses:[...(d.expenses||[]),{id:uid(),owner:a.id,creator:a.id,amount,reference:ref,memo,category:p.category,method:p.method,date:p.date}]};}
case 'deviceReview.create': {if(!canPage(a,'devices')||!scope(d,a).customers.some(c=>c.id===p.customerId)||!['Compatibility review','Enrollment review','Release review','Consent review'].includes(p.type))throw Error('Invalid review request');const note=String(p.note||'').trim();if(!note||note.length>500)throw Error('Provide a review reason (up to 500 characters)');return {...d,deviceReviews:[...(d.deviceReviews||[]),{id:uid(),owner:businessOwner(a),creator:a.id,customerId:p.customerId,type:p.type,note,date:new Date().toISOString(),status:'Review requested'}]};}
case 'review.cancel': {if(['Customer','Staff'].includes(a.role))throw Error('Access denied');const r=(d.reviewRequests||[]).find(x=>x.id===p.id&&x.owner===businessOwner(a));if(!r||!canPage(a,r.area)||r.status!=='Draft — not submitted to provider')throw Error('Cancellable draft unavailable');return {...d,reviewRequests:d.reviewRequests.map(x=>x.id===r.id?{...x,status:'Cancelled draft',cancelledAt:new Date().toISOString()}:x)};}
case 'review.create': {if(!canPage(a,p.area)||a.role==='Customer'||a.role==='Staff')throw Error('Access denied');const f=validateReview(p,scope(d,a));return {...d,reviewRequests:[...(d.reviewRequests||[]),{...f,id:uid(),owner:businessOwner(a),creator:a.id,date:new Date().toISOString(),status:'Draft — not submitted to provider'}]};}
default:throw Error('Unknown operation');}}

export function applyLocalCommand(d,a,name,p){const next=mutate(d,a,name,p);return {...next,audit:[...(d.audit||[]),{id:uid(),owner:businessOwner(a),actorId:a.id,role:a.role,action:name,date:new Date().toISOString(),targetId:p.id||p.customerId||p.loanId||null}]};}
