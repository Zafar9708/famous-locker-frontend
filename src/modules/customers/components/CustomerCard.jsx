import React from 'react';
import { Icon } from '../../../components/Icon.jsx';
import { date } from '../../../components/UI.jsx';
import CustomerAvatar from './CustomerAvatar.jsx';
import { customerStatus, whatsappContact, requestDeviceReview } from '../utils/customerView.js';

export default function CustomerCard({customer:c, ctx}) {
  const status = customerStatus(c, ctx.mode);
  const contact = whatsappContact(c,ctx.actor.business,ctx.mode);
  const dialog = React.useRef(null);
  return <article className="cst-card">
    <header className="cst-card-top">
      <CustomerAvatar src={c.avatar} name={c.name}/>
      <div className="cst-identity"><h3>{c.name}</h3><span>{c.mobile || 'Mobile unavailable'}{contact.demo && ctx.mode==='live'?' · Demo profile':''}</span></div>
      <span className={'cst-status cst-'+status.toLowerCase().replaceAll(' ','-')}>{status}</span>
    </header>
    <div className="cst-body">
      <div className="cst-meta"><span>Registered {date(c.date)}</span><span className={c.mobileVerified?'cst-verified':'cst-unverified'}>{c.mobileVerified?'Mobile verified':'Mobile not verified'}</span></div>
      <dl>
        <div><dt>Product</dt><dd>{c.model || 'Not assigned'}</dd></div>
        <div><dt>IMEI / Serial</dt><dd>{c.imei || 'Not applicable'}</dd></div>
        {c.imei2 && <div><dt>Second IMEI</dt><dd>{c.imei2}</dd></div>}
      </dl>
      <p className="cst-note">{ctx.mode==='live'?(c.providerVerified?'Provider status verified':c.deviceCount===0?'No device registered.':'Provider connection not verified.'):'Local presentation only.'}</p>
      <div className="cst-actions">
        <button type="button" onClick={()=>ctx.go('details',c.id)}><Icon name="user"/> Details</button>
        <button type="button" onClick={()=>requestDeviceReview(ctx,c.id)}><Icon name="phone"/> Device review</button>
        <button type="button" className="cst-whatsapp" onClick={()=>dialog.current?.showModal()}><Icon name="message"/> WhatsApp</button>
      </div>
    </div>
    <dialog className="cst-dialog" ref={dialog} aria-label="WhatsApp contact">
      <h3>WhatsApp contact</h3><p>{c.name} · {contact.phone? '+'+contact.phone:'Invalid mobile'}</p>
      <p>{contact.message}</p>
      {contact.demo ? <p>Demo preview only. No message will be sent to a fictional customer number.</p> : !contact.url ? <p>Verify the registered mobile number before opening WhatsApp.</p> : <a className="cst-whatsapp cst-link" href={contact.url} target="_blank" rel="noopener noreferrer">Open WhatsApp composer</a>}
      <button type="button" onClick={()=>dialog.current?.close()}>Close</button>
    </dialog>
  </article>;
}