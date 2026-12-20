import React from 'react';
import {Button,Field,Table,values} from '../components/UI.jsx';
import {prepareDeviceWrite} from './customer-device-write-policy.js';
export default function LocalReleaseReview({ctx,detail,busy,onChanged}){
 const [saving,setSaving]=React.useState(false),[message,setMessage]=React.useState('');
 const lock=React.useRef(false),pending=React.useRef(null);
 const id=String(detail.record.device._id),reviews=(detail.record.reviews||[]).filter(r=>r.kind==='release');
 const open=reviews.find(r=>['pending','awaiting-provider'].includes(r.status));
 const manager=['Admin','Retailer'].includes(ctx.actor.role),independent=String(open?.actorId)!==String(ctx.actor.id);
 const a=detail.record.releaseAssessment||{};
 async function submit(path,body){if(lock.current||busy)return;let request;try{request=prepareDeviceWrite('device',path,body,pending.current,()=>crypto.randomUUID());}catch(e){setMessage(e.message);return;}lock.current=true;setSaving(true);pending.current=request.pending;setMessage('');try{await ctx.emiApi(request.path,request.options);pending.current=null;onChanged();}catch(e){if(e.status>=400&&e.status<500)pending.current=null;setMessage(e.message+' — verify records before retrying.');}finally{lock.current=false;setSaving(false);}}
 return <section><h3>Local device release review</h3><p>Customer rights and documentary review only. Approval does not remove, unlock or contact a phone. Consent withdrawal can be recorded independently of payment status.</p>
 <Table heads={['Release check','Recorded value']} rows={[["Loan closed",a.loanClosed?'Yes':'No'],['Zero outstanding',a.zeroBalance?'Yes':'No'],['Open disputes',String(a.openDisputes??'Unknown')],['Pending payments',String(a.pendingPayments??'Unknown')],['Consent withdrawn',a.consentWithdrawn?'Yes':'No'],['Provider release','Not verified']]}/>
 {message&&<p role="alert">{message}</p>}<Table heads={['Review','Local status','Date']} rows={reviews.map(r=>[String(r._id),r.status,String(r.createdAt||'')])}/>
 {manager&&!open&&<form className="form" onSubmit={e=>{e.preventDefault();submit('/'+id+'/reviews',{...values(e),kind:'release'});}}><label>Protected customer evidence<select name="evidenceId" required defaultValue=""><option value="">Select document</option>{(detail.record.evidence||[]).map(x=><option key={x._id} value={x._id}>{x.name}</option>)}</select></label><Field name="reason" label="Release review reason" maxLength={500}/><Button type="submit" disabled={busy||saving}>Submit local release review</Button></form>}
 {manager&&open?.status==='pending'&&independent&&<form className="form" key={open._id} onSubmit={e=>{e.preventDefault();const decision=e.nativeEvent.submitter?.value;if(!['approve','reject'].includes(decision))return;submit('/'+id+'/reviews/'+open._id+'/decision',{reason:values(e).reason,decision});}}><Field name="reason" label="Review decision reason" maxLength={500}/><button className="btn" type="submit" value="approve" disabled={busy||saving}>Approve local release review</button><button className="btn red" type="submit" value="reject" disabled={busy||saving}>Reject review</button></form>}
 </section>;
}
