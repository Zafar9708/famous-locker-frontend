
import {useCustomerSimulator} from '../modules/device-simulator/useCustomerSimulator.js';
import {CustomerSimulation} from '../modules/device-simulator/CustomerSimulation.jsx';
import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { Heading, Button, Row, Search, Field, values, Card, Table, Status, money, date, Empty } from '../components/UI.jsx';
import { saveCustomer, outstanding, schedule, createCustomerAccess } from '../services/workspace.js';
import DeviceActionPanel from '../components/DeviceActionPanel.jsx';
import CustomerOverview from '../features/CustomerOverview.jsx';
import CustomerAvatar from '../modules/customers/components/CustomerAvatar.jsx';
import { customerStatus, whatsappContact, requestDeviceReview, takeDeviceReview } from '../modules/customers/utils/customerView.js';
import '../modules/customers/styles/customers.css';

function openWhatsApp(ctx, c) {
    const contact = whatsappContact(
        c,
        ctx.actor.business,
        ctx.mode
    );

    if (contact.url) {
        window.open(
            contact.url,
            '_blank',
            'noopener,noreferrer'
        );
        return;
    }

    ctx.notice(
        contact.demo
            ? 'Demo number. No real WhatsApp message will be sent.'
            : !contact.phone
                ? 'Invalid mobile number.'
                : 'Verify the customer mobile number first.'
    );
}

function openDeviceReview(ctx, c, action) {
    requestDeviceReview(ctx, c.id);
}
export function Customers({ ctx }) { const sim=useCustomerSimulator(ctx); const { s, page, go, notice } = ctx, [q, setQ] = React.useState(''), [filter, setFilter] = React.useState('All'), [day, setDay] = React.useState(''); const status = { locked: 'Locked', pending: 'Pending', active: 'Active', removed: 'Removed' }[page] || filter; const rows = s.customers.filter(c => (status === 'All' || customerStatus(c,ctx.mode) === status) && (!day || (c.created || String(c.date).slice(0,10)) === day) && [c.name, c.mobile, c.model, c.imei, c.imei2].join(' ').toLowerCase().includes(q.toLowerCase())); return <><Heading title={{ locked: 'Locked users', pending: 'Pending devices', active: 'Active devices', removed: 'Removed users', devices: 'Customers & Devices' }[page] || 'Customers'} subtitle="Your business records only"><span className="count">{rows.length}</span><Button onClick={() => go('add')}>+ Add customer</Button></Heading><p className="muted">{sim.ready?"Demo-labelled cards use simulation only. Other cards open device review.":"LOCK / UNLOCK open device review; remote control is not connected."}</p>{sim.error&&<p role="alert">Customer simulator: {sim.error}</p>}<Search value={q} onChange={setQ} placeholder="Search name, mobile, IMEI or product"/><div className="filters">{['All', 'Pending', 'Active', 'Locked', 'Removed', ...(ctx.mode==='live'?['Not registered']:[]), ...(ctx.mode==='live'?['Unknown']:[])].map(t => <Button key={t} kind={status === t ? '' : 'outline'} onClick={() => { setFilter(t); if (page !== 'customers' && page !== 'devices')
    go('devices'); }}>{t}</Button>)}<input type="date" aria-label="Registration date" value={day} onChange={e => setDay(e.target.value)}/></div>{rows.length ? <div className="customer-list">{rows.map(c => <article key={c.id} className="purple customer-card"><span className={'status ' + customerStatus(c,ctx.mode).toLowerCase().replaceAll(' ','-')}>{customerStatus(c,ctx.mode)}</span>{ctx.mode==='live'&&<p className="muted">{c.statusSource==='local-workflow'?'Local workflow status':'Provider status not verified'}</p>}<p className="registered">{date(c.date)}</p><CustomerSimulation row={sim.rows[c.id]}/><div className="cardcols"><div><Row icon="lock">Famous Communication</Row><Row icon="user">{c.name}</Row><Row icon="call">{c.mobile}</Row><Row icon="qr">{c.imei || 'Not applicable'}</Row><Row icon="qr">{c.imei2 || 'Not applicable'}</Row><Row icon="phone">{c.model}</Row></div><div className="cardactions"><CustomerAvatar src={c.avatar} name={c.name}/><Button kind="red" disabled={Boolean(sim.rows[c.id]&&(sim.busy[c.id]||sim.rows[c.id].locked||!sim.rows[c.id].online))} onClick={()=>sim.rows[c.id]?sim.act(c.id,"lock"):openDeviceReview(ctx,c,"LOCK")}>LOCK</Button><Button kind="green" disabled={Boolean(sim.rows[c.id]&&(sim.busy[c.id]||!sim.rows[c.id].locked||!sim.rows[c.id].online))} onClick={()=>sim.rows[c.id]?sim.act(c.id,"unlock"):openDeviceReview(ctx,c,"UNLOCK")}>UNLOCK</Button><Button kind="dark" onClick={() => go('details', c.id)}>MORE</Button><Button kind="green" onClick={()=>openWhatsApp(ctx,c)}>WHATSAPP</Button></div></div></article>)}</div> : <Empty />}</>; }
import CustomerRegistrationForm from '../modules/customers/registration/CustomerRegistrationForm.jsx';
export function CustomerForm(props) { return props.ctx.mode==='live'?<CustomerRegistrationForm {...props}/>:<LegacyCustomerForm {...props}/>; }
function LegacyCustomerForm({ ctx, editing = false }) { const { s, selected, go, run } = ctx, c = editing ? s.customers.find(x => x.id === selected) : null; const [avatar, setAvatar] = React.useState(c?.avatar || ''); if (editing && !c)
    return <Empty>Customer not found</Empty>; return <><Heading title={editing ? 'Edit customer' : 'Add customer'} back={() => go('customers')}/><form className="form wideform" onSubmit={e => { e.preventDefault(); const f = { ...values(e), avatar }; if(ctx.mode==='live'){delete f.imei;delete f.imei2;} run('customer.save',{form:f,id:c?.id},()=>go('customers')); }}><div className="form-photo"><CustomerAvatar src={avatar} name={c?.name || 'Customer'}/><label>Customer photo<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e => { const file = e.target.files[0]; if (file && file.size <= 500000 && ['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
    const r = new FileReader();
    r.onload = () => setAvatar(r.result);
    r.readAsDataURL(file);
}
else if (file)
    ctx.notice('Choose a PNG, JPEG or WebP image under 500 KB.'); }}/></label></div><div className="formgrid"><Field label="Full name" name="name" value={c?.name}/><Field label="Mobile number" name="mobile" type="tel" value={c?.mobile}/><Field label="Alternate number" name="alternate" required={false} value={c?.alternate}/><Field label="Email" name="email" type="email" required={false} value={c?.email}/><Field label="City" name="city" value={c?.city || ctx.actor.city}/><Field label="Address" name="address" type="textarea" value={c?.address} required={false}/>{!editing && <Field label="Product" name="productId" options={s.products.map(p => ({ value: p.id, label: p.name }))} required={false}/>}<Field label="IMEI / Serial" name="imei" value={c?.imei} readOnly={ctx.mode==='live'} required={false}/><Field label="Second IMEI" name="imei2" value={c?.imei2} readOnly={ctx.mode==='live'} required={false}/>{ctx.mode==='live'&&<p className="muted">Identifiers come from the verified sold inventory unit in EMI sales; they cannot be edited in a customer profile.</p>}</div><Button type="submit">{editing ? 'Save changes' : 'Register customer'}</Button></form></>; }
import ClassicCustomerDetails from '../modules/customers/classic-details/ClassicCustomerDetails.jsx';
export function Details({ ctx }) { return <ClassicCustomerDetails ctx={ctx}/>; }
function LegacyDetails({ ctx }) { const { s, selected, go, notice } = ctx, c = s.customers.find(x => x.id === selected); const [access, setAccess] = React.useState(false), [deviceRequest,setDeviceRequest]=React.useState(0),[contactRequest,setContactRequest]=React.useState(0),[agreementRequest,setAgreementRequest]=React.useState(0); React.useEffect(()=>{if(takeDeviceReview(selected))setDeviceRequest(n=>n+1)},[selected]); if (!c)
    return <Empty>Customer not found in your workspace.</Empty>; return <div className="detail"><Heading title="Customer details" back={() => go('customers')}><Button kind="outline" onClick={() => go('customerEdit', c.id)}>Edit</Button></Heading><div className="portrait"><CustomerAvatar src={c.avatar} name={c.name}/><h2>Famous Communication</h2></div><div className="purple detailcard"><Row icon="user">{c.name}</Row><Row icon="call">+91 {c.mobile}</Row><Row icon="call">{c.alternate || 'Not provided'}</Row><Row icon="qr">{c.imei || 'Not applicable'}</Row><Row icon="calendar">{date(c.date)}</Row><div className="split"><Button kind="orange" onClick={() => go('loan', c.id)}>View Loan</Button><Button kind="charcoal" onClick={() => go('installments', c.id)}>Installment</Button></div></div><div className="detailquick">{[['User location', 'pin', 'Location sharing requires customer approval.'], ['Phone number', 'call', c.mobile], ['Unlock code', 'unlock', 'Official provider required.'], ['Device info', 'phone', `${c.model} Â· ${c.imei || 'No device identifier'} Â· ${c.status}`]].map(([l, i, m]) => <Button key={l} kind="dark" onClick={() => notice(m)}><Icon name={i}/>{l} <span className="ml-auto">â€º</span></Button>)}</div>{ctx.mode!=='live'&&['Admin', 'Super Distributor', 'Distributor', 'Retailer'].includes(ctx.actor.role) && <Card><div className="flex flex-wrap justify-between items-center gap-2"><div><h3>Customer portal access</h3><p className="muted">{ctx.data.accounts.some(a => a.customerId === c.id) ? 'Account registered Â· ' + c.mobile : 'No portal account registered'}</p></div>{!ctx.data.accounts.some(a => a.customerId === c.id) && <Button onClick={() => setAccess(!access)}>Create access</Button>}</div>{access && <form className="form innerform" onSubmit={e => { e.preventDefault(); ctx.run('customer.access',{id:c.id,password:values(e).password},()=>setAccess(false)); }}><Field label="Initial password (minimum 8 characters)" name="password" type="password"/><Button type="submit">Create customer login</Button></form>}</Card>}{ctx.mode==='live'&&<Card><h3>Account and device verification</h3><p>Mobile: {c.mobileVerified?'Verified':'Not verified'}</p><p>Portal: {ctx.data.accounts.some(a=>a.customerId===c.id)?'Account registered':'No linked account visible'}</p><p>For activation, use the secure invitation in the customer catalogue section below.</p><p>Provider status: Not verified</p><p>Registered device records: {c.deviceCount??'Unavailable'}</p></Card>}<CustomerOverview ctx={ctx} customer={c} deviceRequest={deviceRequest} contactRequest={contactRequest} agreementRequest={agreementRequest}/><DeviceActionPanel key={c.id} customer={c} go={go} notice={notice} onRelease={ctx.mode==='live'?()=>setDeviceRequest(n=>n+1):undefined} onContact={ctx.mode==='live'?()=>setContactRequest(n=>n+1):undefined} onAgreement={ctx.mode==='live'?()=>setAgreementRequest(n=>n+1):undefined}/></div>; }
