// Missing evidence must not be rendered as a verified local record.
export function deviceIntegrityRows(integrity){
 const fes=integrity?.fes;
 const state={'not-mapped':'Not mapped','reference-only':'Reference only',reserved:'Reserved (local)',inconsistent:'Review required'};
 return [['Local record reconciliation',integrity?.recordsConsistent===true?'Consistent':integrity?.recordsConsistent===false?'Review required':'Not verified'],['Local stock state',typeof integrity?.stockState==='string'?integrity.stockState:'Unknown'],['Reconciled FES state',Object.hasOwn(state,fes)?state[fes]:'Not verified']];
}
