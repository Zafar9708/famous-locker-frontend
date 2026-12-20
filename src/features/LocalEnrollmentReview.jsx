import React from 'react';
import {Button,Field,Table,values} from '../components/UI.jsx';
import {prepareDeviceWrite} from './customer-device-write-policy.js';
export default function LocalEnrollmentReview({ctx,detail,busy,onChanged}){
 const [saving,setSaving]=React.useState(false),[message,setMessage]=React.useState('');
 const lock=React.useRef(false),pending=React.useRef(null);
 const id=String(detail.record.device._id),reviews=(detail.record.reviews||[]).filter(r=>r.kind==='enrollment');
 const open=reviews.find(r=>['pending','awaiting-provider'].includes(r.status));
 const manager=['Admin','Retailer'].includes(ctx.actor.role);
 const currentConsent=detail.record.consents?.[0],evidence=(detail.record.evidence||[]).filter(x=>currentConsent?.kind==='recorded'&&String(x._id)===String(currentConsent.evidenceId));
 const independent=String(open?.actorId)!==String(ctx.actor.id);
 async function submit(path,body){
  if(lock.current||busy)return;let request;
  try{request=prepareDeviceWrite('device',path,body,pending.current,()=>crypto.randomUUID())}catch(e){setMessage(e.message);return;}
  lock.current=true;setSaving(true);pending.current=request.pending;setMessage('');
  try{await ctx.emiApi(request.path,request.options);pending.current=null;onChanged();}
  catch(e){if(e.status>=400&&e.status<500)pending.current=null;setMessage(e.message+' — verify records before retrying.');}
  finally{lock.current=false;setSaving(false);}
 }
 const disabled=busy||saving;
 return <section><h3>Local enrollment review</h3><p>Documentary review only. No phone enrollment, provider token or QR is issued. Independent approval requires another authorized manager. FES remains reserved, not consumed. Provider confirmation is unavailable.</p>
 {message&&<p role="alert">{message}</p>}
 <Table heads={['Review','Local status','Date']} rows={reviews.map(r=>[String(r._id),r.status,String(r.createdAt||'')])}/>
 {manager&&!open&&<form className="form" onSubmit={e=>{e.preventDefault();submit('/'+id+'/reviews',{...values(e),kind:'enrollment'});}}><label>Protected consent evidence<select name="evidenceId" required defaultValue=""><option value="">Select document</option>{evidence.map(x=><option key={x._id} value={x._id}>{x.name}</option>)}</select></label><Field name="reason" label="Review reason" maxLength={500}/><Button type="submit" disabled={disabled}>Submit local review</Button></form>}
 {manager&&open&&<form className="form" key={open._id} onSubmit={e=>{e.preventDefault();const v=values(e);const action=e.nativeEvent.submitter?.value;if(!['approve','reject','cancel'].includes(action))return;if(!window.confirm('Confirm local documentary review action? This does not contact a provider.'))return;submit('/'+id+'/reviews/'+open._id+'/'+(action==='cancel'?'cancel-enrollment':'decision'),action==='cancel'?{reason:v.reason}:{reason:v.reason,decision:action});}}><Field name="reason" label="Decision or cancellation reason" maxLength={500}/>{open.status==='pending'&&independent&&<><button type="submit" className="btn" value="approve" disabled={disabled}>Independent local approval</button><button type="submit" className="btn red" value="reject" disabled={disabled}>Reject local review</button></>}<button type="submit" className="btn outline" value="cancel" disabled={disabled}>Cancel local review</button></form>}
 </section>;
}
