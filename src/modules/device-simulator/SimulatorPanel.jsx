import React from 'react';
import { io } from 'socket.io-client';
import { Button, Card } from '../../components/UI.jsx';
import './simulator.css';

export default function SimulatorPanel({ ctx }) {
  if (!import.meta.env.DEV ||
      import.meta.env.VITE_DEVICE_SIMULATOR !== 'yes' ||
      ctx.mode !== 'live' || ctx.actor.role !== 'Admin' || !ctx.adminApi) return null;
  return <Simulator adminApi={ctx.adminApi}/>;
}

function Simulator({ adminApi }) {
  const [rows, setRows] = React.useState([]);
  const [status, setStatus] = React.useState('Connecting');
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [expanded, setExpanded] = React.useState(false);
  const sequence = React.useRef(0);
  const mounted = React.useRef(false);
  const pending = React.useRef(false);

  const load = React.useCallback(async () => {
    const request = ++sequence.current;
    try {
      const result = await adminApi('/dev-simulator');
      if (mounted.current && request === sequence.current) {
        setRows(result.data);
        setError('');
      }
    } catch (e) {
      if (mounted.current && request === sequence.current) {
        setRows([]);
        setError(e.status === 404 ? 'Simulator not enabled on the demo backend.' : e.message);
      }
    }
  }, [adminApi]);

  React.useEffect(() => {
    mounted.current = true;
    void load();
    const base = new URL(import.meta.env.VITE_API_URL || '/api/v1', location.origin);
    const socket = io(base.origin, {
      path: '/api/v1/web/dev-simulator/socket.io',
      transports: ['websocket'],
      withCredentials: true
    });
    socket.on('connect', () => { setStatus('Live updates'); void load(); });
    socket.on('simulator:changed', load);
    socket.on('disconnect', () => setStatus('Polling'));
    socket.on('connect_error', () => setStatus('Polling'));
    const timer = setInterval(load, 10000);
    return () => {
      mounted.current = false;
      ++sequence.current;
      clearInterval(timer);
      socket.disconnect();
    };
  }, [load]);

  async function act(row, action) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    let failure = '';
    try {
      await adminApi('/dev-simulator/' + row.slot, {
        method: 'POST', body: { action, revision: row.revision }
      });
    } catch (e) { failure = e.message; }
    finally {
      await load();
      pending.current = false;
      if (mounted.current) {
        setBusy(false);
        if (failure) setError(failure);
      }
    }
  }

  return <Card className="fc-simulator">
    <div className="fc-sim-header">
      <div><h3>Device simulator</h3><p>Development only · No real device commands</p></div>
      <div className="fc-sim-buttons">
        <span className="fc-sim-connection" role="status">{status}</span>
        <Button kind="outline" onClick={load} disabled={busy}>Refresh</Button>
        <Button kind="outline" onClick={() => setExpanded(v => !v)}>
          {expanded ? 'Collapse' : 'Expand'}
        </Button>
      </div>
    </div>
    {error && <p role="alert" className="fc-sim-error">{error}</p>}
    {expanded && <div className="fc-sim-grid">
      {rows.map(row => <article key={row.slot} className="fc-sim-card">
        <div className="fc-sim-header">
          <strong>{row.slot}</strong><span>{row.online ? 'Online' : 'Offline'}</span>
        </div>
        <div className={'fc-sim-screen' + (row.locked ? ' is-locked' : '')}>
          <strong>{row.locked ? 'Simulated locked' : 'Simulated unlocked'}</strong>
          <small>Test screen · Revision {row.revision}</small>
        </div>
        <div className="fc-sim-buttons">
          <Button kind="red" disabled={busy || !row.online || row.locked}
            onClick={() => act(row, 'lock')}>LOCK</Button>
          <Button kind="green" disabled={busy || !row.online || !row.locked}
            onClick={() => act(row, 'unlock')}>UNLOCK</Button>
          <Button kind="outline" disabled={busy}
            onClick={() => act(row, row.online ? 'offline' : 'online')}>
            {row.online ? 'Go offline' : 'Go online'}
          </Button>
        </div>
        <details><summary>Command history ({row.history.length})</summary>
          {row.history.length === 0 ? <p>No commands yet.</p> :
            <ul>{[...row.history].reverse().slice(0, 10).map(event =>
              <li key={event.revision}>{event.action.toUpperCase()} · {
                new Date(event.at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
              }</li>)}</ul>}
        </details>
      </article>)}
    </div>}
  </Card>;
}