// A return attestation records money already returned outside this application.
export function checkoutReturnBody(detail,form){
 if(detail.status!=='reserved'||!detail.payment||detail.cashResolution)throw Error('Checkout is not eligible for pre-sale resolution');
 const amount=detail.payment.amount;
 if(!Number.isSafeInteger(amount)||amount<=0||!Number.isSafeInteger(detail.revision))throw Error('Invalid stored checkout amount or revision');
 const fileId=String(form.fileId||'');
 if(!/^[a-f0-9]{24}$/i.test(fileId)||[detail.payment.fileId,detail.acceptance?.fileId].some(x=>String(x).toLowerCase()===fileId.toLowerCase()))throw Error('Choose separate return evidence');
 const reference=String(form.reference||'').trim().normalize('NFKC').toUpperCase();
 if(!reference||reference.length>200||reference===String(detail.payment.reference).normalize('NFKC').toUpperCase())throw Error('Enter a separate return reference');
 if(form.confirmed!==true)throw Error('Confirm actual money return first');
 return {revision:detail.revision,returned:true,amount,fileId,reference};
}
