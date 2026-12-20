// Local records only: no provider enrollment, location, or command endpoints.
const oid='[a-fA-F0-9]{24}';
const devicePath=new RegExp(`^/(?:customer/${oid}/register|${oid}/(?:entitlement(?:/release)?|consent|reviews(?:/${oid}/(?:decision|cancel-enrollment))?))$`);
const catalogPath=new RegExp(`^/customers/${oid}/consent$`);
export function prepareDeviceWrite(channel,path,body,previous,makeKey){
 if(!(channel==='device'&&devicePath.test(path)||channel==='catalog'&&catalogPath.test(path)))throw Error('Unsupported local record operation');
 const signature=JSON.stringify([channel,path,body]);
 if(previous&&previous.signature!==signature)throw Error('An earlier request is unresolved. Retry the same request or refresh and verify records first.');
 const key=previous?.key||makeKey();
 return {path:channel==='catalog'?path:'/devices'+path,options:{method:'POST',body:{...body,requestKey:key}},pending:{signature,key}};
}
