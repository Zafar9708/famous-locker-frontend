export function basketReturnPayload(basket,fields){
 if(!basket)return {};
 if(!basket.enabled||!Array.isArray(basket.items)||basket.items.length<2||basket.items.some(x=>x.identifierType==='quantity'||!Array.isArray(x.unitIds)||x.unitIds.length!==x.quantity))throw Error('Only enabled full serialized basket returns are supported');
 const ids=basket.items.flatMap(x=>x.unitIds);
 if(!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!(/^[a-f0-9]{24}$/i.test(id))||fields['returned_'+id]!=='yes'))throw Error('Confirm each exact returned inventory unit');
 return {fullBasketReturned:true,returnedUnitIds:ids};
}
