import React from 'react';
import {Button,Field,Table,values} from '../../../components/UI.jsx';
import {contactPayload,exactCustomer,managerRoles} from './detail-policy.js';

function useScopedRead(api,path,query,revision){
 const [state,setState]=React.useState({});
 const key=JSON.stringify([path,query,revision]);
 React.useEffect(()=>{
  const controller=new AbortController();
  api(path,{query,signal:controller.signal}).then(r=>{if(!controller.signal.aborted)setState({key,data:r.data})}).catch(e=>{if(!controller.signal.aborted)setState({key,error:e.message})});
  return()=>controller.abort();
 },[api,key]);
 return state.key===key?state:{};
}
function download(d){
 if(!d?.base64)throw Error('File is unavailable');
 const url=URL.createObjectURL(new Blob([Uint8Array.from(atob(d.base64),c=>c.charCodeAt(0))],{type:d.mime}));
 const link=document.createElement('a');link.href=url;link.download=d.filename||d.name||'customer-file';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
export default function SecureCustomerRecords({ctx,customer,section}){
 const api=ctx.catalogApi,id=String(customer.id),base='/customers/'+id;
 const [version,reload]=React.useReducer(n=>n+1,0),[busy,setBusy]=React.useState(false),[feedback,setFeedback]=React.useState(null),[invite,setInvite]=React.useState(''),lock=React.useRef(false),lastWrite=React.useRef(null);
 const path=section==='Documents'?base+'/files':'/customers';
 const query=section==='Documents'?{}:{recordId:id,page:1,limit:1};
 const read=useScopedRead(api,path,query,version),record=exactCustomer(read.data,id);
 async function act(fn,success=''){
  if(lock.current)return;lock.current=true;setBusy(true);setFeedback(null);
  try{const completed=await fn();if(completed!==false&&success)setFeedback({text:success});}
  catch(e){setFeedback({error:true,text:(e.message||'Request failed')+' — check server records before retrying.'})}
  finally{lock.current=false;setBusy(false)}
 }
 async function write(url,body){
  const signature=JSON.stringify([url,body]),requestKey=lastWrite.current?.signature===signature?lastWrite.current.key:crypto.randomUUID();
  lastWrite.current={signature,key:requestKey};
  const result=await api(url,{method:'POST',body:{...body,requestKey}});lastWrite.current=null;return result;
 }
 return <section className="cd-panel cd-secure">
 <div className="cd-section-head"><div><h2>{section==='Contacts'?'Nominee and references':section==='Documents'?'Private files':'Customer account activation'}</h2><p>{section==='Contacts'?'Manage this customer’s authorized contact records.':section==='Documents'?'Protected customer attachments.':'Secure, single-use customer portal invitation.'}</p></div><Button kind="outline" disabled={busy} onClick={reload}>Refresh</Button></div>
 {feedback&&<p className={'cd-feedback '+(feedback.error?'error':'')} role={feedback.error?'alert':'status'}>{feedback.text}</p>}
 {read.error?<p role="alert">{read.error}</p>:!read.data?<p role="status">Loading customer records…</p>:section==='Documents'?<>
 <Table heads={['File','Kind','Action']} rows={(Array.isArray(read.data)?read.data:[]).map(x=>[x.name,x.kind,<Button kind="outline" disabled={busy} onClick={()=>act(async()=>download((await api(base+'/files/'+x._id)).data))}>Download</Button>])}/>
 <form className="form cd-upload" onSubmit={e=>{e.preventDefault();const form=e.currentTarget,f=new FormData(form),file=f.get('file');act(async()=>{if(!file?.size||file.size>2097152)throw Error('File limit 2 MB');if(!['image/png','image/jpeg','application/pdf'].includes(file.type))throw Error('Choose a PDF, JPG or PNG file');const bytes=new Uint8Array(await file.arrayBuffer());let text='';for(let i=0;i<bytes.length;i+=8192)text+=String.fromCharCode(...bytes.subarray(i,i+8192));await write(base+'/files',{kind:f.get('kind'),name:file.name,mime:file.type,base64:btoa(text)});form.reset();reload();},'File uploaded securely.');}}>
 <Field name="kind" label="File kind" options={['photo','document']}/><label>Choose file (max 2 MB)<input name="file" type="file" accept="image/png,image/jpeg,application/pdf" required/></label><Button disabled={busy} type="submit">Upload encrypted file</Button></form>
 </>:!record?<p role="alert">Customer record is not available in your authorized scope.</p>:section==='Contacts'?
 <form key={record._id+':'+record.revision} className="form cd-contact-form" onSubmit={e=>{e.preventDefault();const form=values(e);act(async()=>{await write(base+'/contacts',contactPayload(form,record.revision));reload();},'Contacts saved.');}}>
 {[['nominee','Nominee',record.profile?.nominee],...[0,1,2].map(i=>['ref'+i,'Reference '+(i+1),record.profile?.references?.[i]])].map(([k,label,v])=><fieldset key={k}><legend>{label}</legend><div className="cd-form-grid"><Field name={k+'Name'} label="Name" value={v?.name} required={false}/><Field name={k+'Mobile'} label="Mobile" type="tel" value={v?.mobile} required={false}/><Field name={k+'Relationship'} label="Relationship" value={v?.relationship} required={false}/></div></fieldset>)}
 <div className="cd-actions"><Button disabled={busy} type="submit">Save contacts</Button></div></form>:
 ctx.portalApi&&managerRoles.includes(ctx.actor.role)?<>
 <p>Confirm documentary identity before issuing an invitation. Share the code privately with this customer only.</p>
 <Button disabled={busy} onClick={()=>act(async()=>{if(!window.confirm('Documentary identity checked for '+record.profile?.name+'?'))return false;const result=await ctx.portalApi(base+'/invite',{method:'POST',body:{identityChecked:true}});setInvite(result.data.invitation);},'Invitation issued.')}>Issue activation invitation</Button>
 {invite&&<div className="cd-invite"><p>Invitation (valid 24 hours)</p><code>{invite}</code><Button kind="outline" onClick={()=>setInvite('')}>Hide invitation</Button></div>}</>:<p>Activation requires an authorized business manager.</p>}
 </section>;
}
