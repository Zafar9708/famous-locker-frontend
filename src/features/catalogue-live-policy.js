export function stockPayload(form,type){
 const quantity=Number(form.quantity),kind=form.kind;
 if(!Number.isSafeInteger(quantity)||quantity<1||quantity>100||!['in','out','reserve','release'].includes(kind))throw Error('Invalid stock operation or quantity');
 const reason=String(form.reason||'').trim();if(!reason||reason.length>250)throw Error('Enter movement reason');
 const body={kind,quantity,reason};
 if(kind==='release'){if(!/^[a-f0-9]{24}$/i.test(form.reservationId||''))throw Error('Select reservation ID');body.reservationId=form.reservationId;}
 else if(type!=='quantity'){
 const lines=String(form.identifiers||'').trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 if(lines.length!==quantity)throw Error('One line per unit required');
 if(kind==='in'){body.identifiers=lines.map(x=>x.split(',').map(y=>y.trim()));const count=type==='dual-imei'?2:1;if(body.identifiers.some(x=>x.length!==count||x.some(y=>!y)))throw Error('Invalid identifier count');const flat=body.identifiers.flat().map(x=>x.toUpperCase());if(new Set(flat).size!==flat.length)throw Error('Duplicate identifiers');}
 else {if(lines.some(x=>!/^[a-f0-9]{24}$/i.test(x))||new Set(lines.map(x=>x.toLowerCase())).size!==quantity)throw Error('Enter unique inventory unit IDs');body.unitIds=lines;}
 }
 return body;
}
