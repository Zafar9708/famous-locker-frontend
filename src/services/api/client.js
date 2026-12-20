// Future backend contract. Never fall back to fixture authentication.
export function createApiClient(base, fetcher=globalThis.fetch) {
 const url=new URL(base,globalThis.location?.origin||'https://localhost');
 if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)throw Error('Invalid API URL');
 if(url.protocol!=='https:'&&!['localhost','127.0.0.1','10.0.2.2'].includes(url.hostname))throw Error('HTTPS required');
 const root=url.href.replace(/\/$/,'');
 return async function request(path,{method='GET',body,signal,csrfToken,query}={}){
 if(!/^\/[a-zA-Z0-9/_-]+$/.test(path)||path.includes('//'))throw Error('Invalid API path');
 const response=await fetcher(root+path+(query?'?'+new URLSearchParams(query).toString():''),{method,credentials:'include',headers:{Accept:'application/json',...(csrfToken?{'X-CSRF-Token':csrfToken}:{}),...(body===undefined?{}:{'Content-Type':'application/json'})},body:body===undefined?undefined:JSON.stringify(body),signal});
 if(!response.ok){let detail='';try{const payload=await response.json();if(typeof payload?.message==='string')detail=payload.message;}catch{detail='';}const error=Error(detail||(response.status===401?'Session expired or invalid credentials':response.status===403?'Access denied':`Request failed (${response.status})`));error.status=response.status;throw error;}
 if(response.status===204)return null;
 return response.json();
 };
}
