import React from 'react';
import {Button,Field,values,money} from '../components/UI.jsx';
import {checkoutReturnBody} from './checkout-return-evidence.js';
export default function CheckoutReturnEvidence({detail,files,busy,post,act,refresh}){
 const [confirmed,setConfirmed]=React.useState(false);
 const options=files.filter(f=>![detail.payment.fileId,detail.acceptance?.fileId].some(x=>String(x).toLowerCase()===String(f._id).toLowerCase())).map(f=>({value:String(f._id),label:f.name}));
 return <section><h3>Resolve paid checkout before cancellation</h3><p>Independent manager attestation only. Return the actual {money(detail.payment.amount/100)} to the customer outside this application first. This action does not send money or refund a finalized loan.</p><form className="form" onSubmit={e=>{e.preventDefault();const f=values(e);act(async()=>{const body=checkoutReturnBody(detail,{...f,confirmed});await post('/emi/checkouts/'+detail._id+'/cancel',body);await refresh();});}}><Field label="Separate return evidence" name="fileId" options={options}/><Field label="Return transaction reference" name="reference"/><label><input type="checkbox" checked={confirmed} onChange={e=>setConfirmed(e.target.checked)}/> I independently verified the full amount was actually returned.</label><Button type="submit" disabled={busy||!confirmed||!options.length}>Record verified return and cancel checkout</Button></form></section>;
}
