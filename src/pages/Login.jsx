import React from 'react';
import { roles } from '../data/fixtures.js';
import { authenticate } from '../services/workspace.js';
import { Icon } from '../components/Icon.jsx';
import { Button } from '../components/UI.jsx';
import { PublicContact } from '../features/ContactDesk.jsx';
export default function Login({ data, onLogin }) {
  const [role, setRole] = React.useState('Admin');
  const [mobile, setMobile] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [visible, setVisible] = React.useState(false);
  const [contact, setContact] = React.useState(false);
  return <div className="loginpage"><div className="topbar"><b>Famous Communication</b></div><div className="loginbox"><span className="brandmark"><Icon name="lock" size={32}/></span><h1>Famous Communication</h1><p className="muted">Welcome back! Please sign in.</p><form className="form" onSubmit={e => { e.preventDefault(); const actor = authenticate(data, role, mobile, password); if (actor) onLogin(actor); else setError('Invalid mobile number or password.'); }}><label>Login as<select value={role} onChange={e => { setRole(e.target.value); setMobile(''); setPassword(''); setError(''); }}>{roles.map(r => <option key={r}>{r}</option>)}</select></label><label>Mobile number<input type="tel" value={mobile} onChange={e => setMobile(e.target.value)} required pattern="[0-9]{10}"/></label><label>Password<div className="passwordfield"><input type={visible ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required/><button type="button" onClick={() => setVisible(!visible)} aria-label="Toggle password visibility"><Icon name="eye"/></button></div></label>{error && <p role="alert" className="error">{error}</p>}<Button type="submit">Login</Button></form><button type="button" className="btn outline" onClick={() => setContact(true)}>Contact us</button><small className="muted">Contact your administrator for account access.</small></div><p className="text-center muted">Famous Communication · Local presentation workspace</p>{contact && <PublicContact settings={data.settings} onClose={() => setContact(false)}/>}</div>;
}
