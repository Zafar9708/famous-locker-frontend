import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { Button, CopyButton, Field, Heading, Status, Table, date, values } from '../components/UI.jsx';
import { companySupport, contactPurposes, feedbackRatings, publicContactPayload, supportDesk } from '../services/workspace.js';
import './contact-desk.css';

const marks = { Bad: '😞', Average: '😐', Good: '🙂', Excellent: '😄' };

async function deliverContact(api, payload) {
  if (!api) return { delivered: false, pending: true };
  try {
    const body = await api('/web/contact', { method: 'POST', body: payload });
    const pending = body?.pending === true || body?.data?.pending === true;
    return { delivered: !pending, pending };
  } catch (error) {
    if (error.status && error.status < 500 && error.status !== 404) throw error;
    return { delivered: false, pending: true };
  }
}

export function SupportCard({ desk }) {
  return <section className="support-card"><div className="support-card-id"><span className="support-card-mark"><Icon name="support" size={22}/></span><div><small>{desk.role}</small><h3>{desk.personName}</h3><p>{desk.audience === 'company' ? 'Company support desk' : desk.dealerName}</p></div></div><dl className="support-card-grid"><div><dt>Dealer / distributor</dt><dd>{desk.dealerName}</dd></div><div><dt>Contact number</dt><dd><a href={'tel:' + desk.contactPhone}>{desk.contactPhone}</a><CopyButton value={desk.contactPhone} label="Copy"/></dd></div><div><dt>Shop name</dt><dd>{desk.shopName}</dd></div><div><dt>Service support number</dt><dd><a href={'tel:' + desk.servicePhone}>{desk.servicePhone}</a><CopyButton value={desk.servicePhone} label="Copy"/></dd></div><div><dt>Support hours</dt><dd>{desk.hours}</dd></div>{desk.showSecondarySlot && <div><dt>Secondary support</dt><dd>{desk.secondaryPhone ? <><a href={'tel:' + desk.secondaryPhone}>{desk.secondaryPhone}</a><CopyButton value={desk.secondaryPhone} label="Copy"/></> : <span className="support-soon">Coming soon</span>}</dd></div>}</dl></section>;
}

export function ServiceFeedback({ ctx, publicMode = false, api, settings, showCard = true }) {
  const [issue, setIssue] = React.useState('');
  const [suggestion, setSuggestion] = React.useState('');
  const [rating, setRating] = React.useState('');
  const [toast, setToast] = React.useState('');
  const [error, setError] = React.useState('');
  const desk = supportDesk(publicMode ? { settings: settings || {} } : ctx.data, publicMode ? null : ctx.actor);
  async function submit(e) {
    e.preventDefault();
    const formElement = e.currentTarget;
    setError('');
    setToast('');
    const form = publicMode ? values(e) : {};
    const payload = { message: issue.trim(), rating, suggestion: suggestion.trim(), name: form.name, email: form.email };
    try {
      if (publicMode) {
        const mail = publicContactPayload({ name: form.name, email: form.email, phone: form.phone || '', purpose: 'feedback', message: issue.trim() + (suggestion.trim() ? '\n\nSuggestion: ' + suggestion.trim() : '') + '\n\nRating: ' + rating });
        if (issue.trim().length < (publicMode ? 10 : 5)) throw Error('Describe the issue in a little more detail');
        if (!feedbackRatings.includes(rating)) throw Error('Choose a rating');
        await deliverContact(api, { ...mail, rating, suggestion: suggestion.trim() });
      } else {
        const saved = await ctx.run('feedback.create', payload);
        if (!saved) return;
      }
      setIssue('');
      setSuggestion('');
      setRating('');
      if (publicMode) formElement.reset();
      setToast('Feedback received. A confirmation is prepared for ' + companySupport.feedbackEmail + '.');
    } catch (err) {
      setError(err.message || 'Feedback could not be saved');
    }
  }
  const saved = publicMode ? [] : (ctx.s.feedback || []);
  return <form className="form wideform feedback-panel" onSubmit={submit}>{showCard && <SupportCard desk={desk}/>}<label className="feedback-field">Describe your issue / problem<textarea value={issue} maxLength={500} required minLength={5} onChange={e => setIssue(e.target.value)} placeholder="How can we help you today?"/>{<small>{issue.length}/500</small>}</label><fieldset className="rating-grid"><legend>Feedback rating</legend>{feedbackRatings.map(name => <button type="button" key={name} className={'rating-card' + (rating === name ? ' is-selected' : '')} aria-pressed={rating === name} onClick={() => setRating(name)}><span aria-hidden="true">{marks[name]}</span>{name}</button>)}</fieldset><label className="feedback-field">Suggestions for improvement (optional)<textarea value={suggestion} maxLength={500} onChange={e => setSuggestion(e.target.value)} placeholder="Optional"/></label>{publicMode && <div className="formgrid"><Field label="Full name" name="name"/><Field label="Email address" name="email" type="email"/></div>}{error && <p className="error" role="alert">{error}</p>}{toast && <p className="fc-toast" role="status">{toast}</p>}<Button type="submit" disabled={!rating || issue.trim().length < (publicMode ? 10 : 5) || ctx?.busy}>Submit</Button>{!!saved.length && <Table heads={['Date', 'Rating', 'Issue', 'Status']} rows={saved.map(item => [date(item.date), item.rating, item.message, <Status value={item.status}/>])}/>}</form>;
}

function ReplyPreview({ reply, pending }) {
  return <article className="reply-preview" aria-live="polite"><small>Auto-reply preview</small><h3>{reply.subject}</h3><p>To {reply.to}</p><p>From {reply.from}</p><pre>{reply.body}</pre>{pending && <p className="muted">The email service is not connected yet. This message is ready to send.</p>}</article>;
}

export function PublicContact({ api, onClose, settings, initialTab = 'message' }) {
  const [tab, setTab] = React.useState(initialTab);
  React.useEffect(() => { const onKey = event => { if (event.key === 'Escape') onClose(); }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, [onClose]);
  const [error, setError] = React.useState('');
  const [reply, setReply] = React.useState(null);
  const [pending, setPending] = React.useState(false);
  const [remoteSettings, setRemoteSettings] = React.useState(settings || {});
  React.useEffect(() => {
    if (!api) return undefined;
    let active = true;
    api('/web/support-desk').then(body => {
      const data = body?.data || body;
      if (active && data?.settings) setRemoteSettings(current => ({ ...current, ...data.settings }));
    }).catch(() => {});
    return () => { active = false; };
  }, [api]);
  const desk = supportDesk({ settings: remoteSettings }, null);
  async function submit(e) {
    e.preventDefault();
    const formElement = e.currentTarget;
    setError('');
    try {
      const payload = publicContactPayload(values(e));
      const result = await deliverContact(api, payload);
      setReply(payload.autoReply);
      setPending(!result.delivered);
      formElement.reset();
    } catch (err) {
      setReply(null);
      setError(err.message || 'Message could not be prepared');
    }
  }
  return <div className="overlay contact-overlay" onClick={onClose}><section className="contact-sheet" role="dialog" aria-modal="true" aria-labelledby="contact-title" onClick={e => e.stopPropagation()}><div className="contact-banner"><button type="button" className="iconbtn contact-close" onClick={onClose} aria-label="Close contact form">×</button><span className="brandmark"><Icon name="support" size={28}/></span><small>Famous Communication</small><h2 id="contact-title">Contact us</h2><p>Tell us what you need. We reply during the hours shown for your topic.</p><ul><li><Icon name="call" size={18}/> Customer service {companySupport.helpline}</li><li>Hours {companySupport.hours}</li><li><Icon name="message" size={18}/> {companySupport.feedbackEmail}</li><li>Feedback hours {companySupport.feedbackHours}</li><li>{desk.secondaryPhone ? 'Secondary ' + desk.secondaryPhone : 'Secondary support number · Coming soon'}</li></ul></div><div className="contact-main"><div className="contact-tabs" role="tablist"><button type="button" role="tab" aria-selected={tab === 'message'} className={tab === 'message' ? 'is-selected' : ''} onClick={() => setTab('message')}>Contact us</button><button type="button" role="tab" aria-selected={tab === 'feedback'} className={tab === 'feedback' ? 'is-selected' : ''} onClick={() => setTab('feedback')}>Service feedback</button></div>{tab === 'message' ? <form className="form contact-form" onSubmit={submit}><label>Full name<input name="name" required minLength={2} autoComplete="name"/></label><label>Email address<input name="email" type="email" required autoComplete="email"/></label><label>Phone number (optional)<input name="phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" placeholder="10 digit mobile"/></label><label>Purpose / topic<select name="purpose" required defaultValue=""><option value="">Select a topic</option>{contactPurposes.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select></label><label>How can we help you today?<textarea name="message" required minLength={10} maxLength={1000} rows={4}/></label>{error && <p className="error" role="alert">{error}</p>}<Button type="submit">Send message</Button>{reply && <ReplyPreview reply={reply} pending={pending}/>}</form> : <ServiceFeedback publicMode api={api} settings={settings}/>}</div></section></div>;
}

export function WorkspaceSupport({ ctx }) {
  const desk = supportDesk(ctx.data, ctx.actor);
  const [phone, setPhone] = React.useState(desk.secondaryPhone || '');
  const [saved, setSaved] = React.useState('');
  return <><Heading title={ctx.page === 'feedback' ? 'Service feedback' : 'Call for service'} subtitle="Support hours follow your account"/><SupportCard desk={desk}/>{ctx.actor.role === 'Admin' && <form className="form" onSubmit={e => { e.preventDefault(); setSaved(''); ctx.run('support.secondary', { secondarySupportPhone: phone }, () => setSaved(phone ? 'Secondary support number saved.' : 'Secondary support number cleared.')); }}><h3>Secondary support number</h3><p className="muted">Leave this blank until a second helpline is ready. Visitors then see “Coming soon”.</p><label>Secondary phone<input value={phone} inputMode="numeric" maxLength={10} onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}/></label>{saved && <p role="status">{saved}</p>}<Button type="submit" disabled={ctx.busy}>Save secondary number</Button></form>}{ctx.page === 'feedback' ? <ServiceFeedback ctx={ctx} showCard={false}/> : <><form className="form wideform" onSubmit={e => { e.preventDefault(); const form = e.currentTarget; ctx.run('support.create', values(e), () => form.reset()); }}><Field label="Category" name="category" options={['General', 'Payment dispute', 'Device support', 'Account recovery']} value="General"/><Field label="Subject" name="subject"/><Field label="Message" name="message" type="textarea"/><Button type="submit">Create support ticket</Button></form><Table heads={['Category', 'Subject', 'Message', 'Date', 'Status']} rows={ctx.s.tickets.map(t => [t.category || 'General', t.subject, t.message, date(t.date), <Status value={t.status}/>])}/><h3 className="section-title">Service feedback</h3><ServiceFeedback ctx={ctx} showCard={false}/></>}</>;
}
