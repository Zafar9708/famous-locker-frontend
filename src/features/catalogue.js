import {businessOwner,canPage,uid} from '../services/workspace.js';
export const masterKinds=['Category','Brand','Supplier'];
export function changeMaster(data,actor,p){
 if(!canPage(actor,'inventory')||['Staff','Customer'].includes(actor.role))throw Error('Access denied');
 const owner=businessOwner(actor),list=data.catalogueMasters||[],old=p.id?list.find(x=>x.id===p.id&&x.owner===owner):null;
 if(p.id&&!old)throw Error('Master record unavailable');
 if(p.operation==='archive'){if(!old)throw Error('Master record unavailable');return {...data,catalogueMasters:list.map(x=>x.id===old.id?{...x,status:'Archived'}:x)}}
 if(p.operation==='restore'){if(!old)throw Error('Master record unavailable');return {...data,catalogueMasters:list.map(x=>x.id===old.id?{...x,status:'Active'}:x)}}
 if(p.operation&&p.operation!=='save')throw Error('Invalid operation');
 const kind=String(p.kind||''),name=String(p.name||'').trim(),contact=String(p.contact||'').trim();
 if(!masterKinds.includes(kind)||!name||name.length>100||contact.length>150||old&&old.kind!==kind)throw Error('Invalid master record');
 if(list.some(x=>x.owner===owner&&x.kind===kind&&x.id!==old?.id&&x.name.toLowerCase()===name.toLowerCase()))throw Error('Duplicate master name');
 if(old&&old.name!==name&&data.products.some(x=>x.owner===owner&&String(x[kind.toLowerCase()]||'').toLowerCase()===old.name.toLowerCase()))throw Error('Name is used by a product; retain name or archive the record');
 const record={id:old?.id||uid(),owner,kind,name,contact:kind==='Supplier'?contact:'',status:old?.status||'Active'};
 return {...data,catalogueMasters:old?list.map(x=>x.id===old.id?record:x):[...list,record]};
}
export function masterOptions(s,kind,defaults=[],current=''){return [...new Set([...defaults,...(s.catalogueMasters||[]).filter(x=>x.kind===kind&&x.status==='Active').map(x=>x.name),...(current?[current]:[])])];}
