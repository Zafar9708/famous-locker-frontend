import React from 'react';
import './customer-simulation.css';

export function CustomerSimulation({row}){
  if(!row)return null;
  return <div className="fc-customer-simulation">
    <div className="fc-customer-simulation-summary">
      <strong>{row.slot} · DEMO</strong>
      <span role="status" className={row.locked?'fc-sim-locked':'fc-sim-unlocked'}>
        {row.locked?'Simulated locked':'Simulated unlocked'}
      </span>
    </div>
    <details>
      <summary>Simulated history ({row.history.length})</summary>
      {row.history.length===0?<p>No commands yet.</p>:<ul>
        {[...row.history].reverse().map(event=><li key={event.revision}>
          {event.action.toUpperCase()} · {new Date(event.at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})}
        </li>)}
      </ul>}
    </details>
  </div>;
}