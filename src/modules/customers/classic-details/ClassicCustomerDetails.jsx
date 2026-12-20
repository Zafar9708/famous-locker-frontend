import React from 'react';
import {Heading,Button,Row,Field,Card,Empty,date,values} from '../../../components/UI.jsx';
import {Icon} from '../../../components/Icon.jsx';
import {canPage} from '../../../services/workspace.js';
import CustomerAvatar from '../components/CustomerAvatar.jsx';
import {takeDeviceReview} from '../utils/customerView.js';
import CustomerOverview from '../../../features/CustomerOverview.jsx';
import DeviceActionPanel from '../../../components/DeviceActionPanel.jsx';
import SecureCustomerRecords from './SecureCustomerRecords.jsx';
import {managerRoles} from './detail-policy.js';
import './classic-details.css';

function ProfileRow({icon,label,children}){
 return <Row icon={icon}><span className="cl-row-copy"><small>{label}</small><strong>{children}</strong></span></Row>;
}
function Verification({c,registered,catalogue,onPortal}){
 return <Card className="cl-verification"><h3>Account and device verification</h3><dl className="cl-verify-grid">
 <div><dt>Mobile verification</dt><dd><span className={'cl-badge '+(c.mobileVerified?'ok':'warn')}>{c.mobileVerified?'Verified':'Not verified'}</span></dd></div>
 <div><dt>Customer portal</dt><dd><span className="cl-badge">{registered?'Account registered':'No linked account visible'}</span></dd></div>
 <div><dt>Provider status</dt><dd><span className="cl-badge">Not verified</span></dd></div>
 <div><dt>Registered device records</dt><dd>{c.deviceCount??'Unavailable'}</dd></div>
 </dl>{catalogue&&<Button kind="outline" onClick={onPortal}>Manage portal access</Button>}</Card>;
}
function SecureSection({ctx,c,section,label,forcedOpen=false}){
 const [open,setOpen]=React.useState(false),[mounted,setMounted]=React.useState(false);
 React.useEffect(()=>{if(forcedOpen){setOpen(true);setMounted(true)}},[forcedOpen]);
 return <details className="cl-accordion" open={open} onToggle={e=>{const next=e.currentTarget.open;setOpen(next);if(next)setMounted(true)}}>
 <summary><span>{label}</span><Icon name="chevron" size={17}/></summary>
 {mounted&&<SecureCustomerRecords ctx={ctx} customer={c} section={section}/>}
 </details>;
}
function ClassicContent({ctx,c}){
 const {go,notice}=ctx,live=ctx.mode==='live',manager=managerRoles.includes(ctx.actor.role);
 const catalogue=live&&!!ctx.catalogApi&&[...managerRoles,'Staff'].includes(ctx.actor.role);
 const registered=(ctx.data?.accounts||[]).some(a=>String(a.customerId)===String(c.id));
 const [access,setAccess]=React.useState(false),[deviceRequest,setDeviceRequest]=React.useState(0),[contactRequest,setContactRequest]=React.useState(0),[agreementRequest,setAgreementRequest]=React.useState(0),[portal,setPortal]=React.useState(0);
 const overview=React.useRef(null),portalRef=React.useRef(null);
 function scroll(ref){requestAnimationFrame(()=>ref.current?.scrollIntoView({block:'start',behavior:'smooth'}))}
 function reviewDevice(){setDeviceRequest(n=>n+1);scroll(overview)}
 function reviewContact(){setContactRequest(n=>n+1);scroll(overview)}
 function reviewAgreement(){setAgreementRequest(n=>n+1);scroll(overview)}
 React.useEffect(()=>{if(takeDeviceReview(c.id))reviewDevice()},[c.id]);
 const phone=String(c.mobile||'').trim();
 return <div className="detail cl-classic">
 <Heading title="Customer details" back={()=>go('customers')}>{canPage(ctx.actor,'customerEdit')&&<Button kind="outline" onClick={()=>go('customerEdit',c.id)}>Edit</Button>}</Heading>
 <div className="portrait"><CustomerAvatar src={c.avatar} name={c.name}/><h2>Famous Communication</h2></div>
 <div className="purple detailcard">
 <ProfileRow icon="user" label="Customer name">{c.name||'Not provided'}</ProfileRow>
 <ProfileRow icon="call" label="Mobile number">{phone?(/^(?:\+91|91)\d{10}$/.test(phone)?'+'+phone.replace(/^\+/,''):'+91 '+phone):'Not provided'}</ProfileRow>
 <ProfileRow icon="call" label="Alternate number">{c.alternate||'Not provided'}</ProfileRow>
 <ProfileRow icon="qr" label="IMEI / Serial number">{c.imei||'Not applicable'}</ProfileRow>
 <ProfileRow icon="calendar" label="Registration date">{date(c.date)}</ProfileRow>
 <div className="split">{canPage(ctx.actor,'loan')&&<Button kind="orange" onClick={()=>go('loan',c.id)}>View Loan</Button>}{canPage(ctx.actor,'installments')&&<Button kind="charcoal" onClick={()=>go('installments',c.id)}>Installment</Button>}</div>
 </div>
 <div className="detailquick">{[['User location','pin','Location sharing requires customer approval.'],['Phone number','call',c.mobile||'Not provided'],['Unlock code','unlock','Official provider required.'],['Device info','phone',[c.model,c.imei||'No device identifier',c.status].filter(Boolean).join(' · ')]].map(([label,icon,message])=><button className="btn dark cl-quick" key={label} type="button" onClick={()=>notice(message)}><Icon name={icon} size={19}/><span>{label}</span><Icon name="chevron" size={16}/></button>)}</div>
 {!live&&manager&&<Card><h3>Customer portal access</h3><p className="muted">{registered?'Account registered':'No portal account registered'}</p>{!registered&&<Button kind="outline" onClick={()=>setAccess(v=>!v)}>{access?'Cancel':'Create access'}</Button>}{access&&!registered&&<form className="form innerform" onSubmit={e=>{e.preventDefault();ctx.run('customer.access',{id:c.id,password:values(e).password},()=>setAccess(false));}}><Field label="Initial password (minimum 8 characters)" name="password" type="password" minLength={8}/><Button type="submit" disabled={ctx.busy}>Create customer login</Button></form>}</Card>}
 {live&&<Verification c={c} registered={registered} catalogue={catalogue} onPortal={()=>{setPortal(n=>n+1);scroll(portalRef)}}/>}
 <div className="cl-overview" ref={overview}><CustomerOverview ctx={ctx} customer={c} deviceRequest={deviceRequest} contactRequest={contactRequest} agreementRequest={agreementRequest}/></div>
 <div className="cl-device"><h3>Device actions</h3><DeviceActionPanel customer={c} go={go} notice={notice} onRelease={live?reviewDevice:undefined} onContact={live?reviewContact:undefined} onAgreement={live?reviewAgreement:undefined}/></div>
 {catalogue&&<section className="cl-secure-workspace"><h3>Secure customer records</h3><SecureSection ctx={ctx} c={c} section="Contacts" label="Nominee and references"/><div ref={portalRef}><SecureSection ctx={ctx} c={c} section="Portal access" label="Customer account activation" forcedOpen={portal}/></div><SecureSection ctx={ctx} c={c} section="Documents" label="Private files and documents"/></section>}
 </div>;
}
export default function ClassicCustomerDetails({ctx}){
 const c=ctx.s.customers.find(x=>String(x.id)===String(ctx.selected));return c?<ClassicContent key={c.id} ctx={ctx} c={c}/>:<Empty>Customer not found in your workspace.</Empty>;
}
