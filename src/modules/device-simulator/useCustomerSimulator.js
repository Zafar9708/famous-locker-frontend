import React from 'react';
import { io } from 'socket.io-client';

export function useCustomerSimulator(ctx) {
  const enabled=import.meta.env.DEV && import.meta.env.VITE_DEVICE_SIMULATOR==='yes' &&
    ctx.mode==='live' && ctx.actor.role==='Admin' &&
    ctx.actor.businessId==='000000000000000000000001' &&
    ctx.actor.business==='Famous Communication DEMO' && Boolean(ctx.adminApi);
  const api=ctx.adminApi;
  const [state,setState]=React.useState({rows:{},ready:false,error:''});
  const [busy,setBusy]=React.useState({});
  const mounted=React.useRef(false), seq=React.useRef(0), pending=React.useRef(new Set());
  const refresh=React.useCallback(async()=>{
    if(!enabled)return;
    const ticket=++seq.current;
    try {
      const response=await api('/dev-customer-simulator');
      if(mounted.current && ticket===seq.current)
        setState({rows:Object.fromEntries(response.data.map(row=>[row.customerId,row])),ready:true,error:''});
    }catch(e){
      if(mounted.current && ticket===seq.current)
        setState({rows:{},ready:false,error:e.message||'Simulator unavailable'});
    }
  },[enabled,api]);
  React.useEffect(()=>{
    if(!enabled)return;
    mounted.current=true;
    void refresh();
    const base=new URL(import.meta.env.VITE_API_URL||'/api/v1',location.origin);
    const socket=io(base.origin,{path:'/api/v1/web/dev-simulator/socket.io',
      transports:['websocket'],withCredentials:true});
    socket.on('connect',refresh);
    socket.on('simulator:changed',refresh);
    const timer=setInterval(refresh,10000);
    return ()=>{mounted.current=false;++seq.current;clearInterval(timer);socket.disconnect();};
  },[enabled,refresh]);
  async function act(id,action){
    const row=state.rows[id];
    if(!enabled||!state.ready||!row||pending.current.has(id))return;
    pending.current.add(id);
    setBusy(v=>({...v,[id]:true}));
    let failure='';
    try{
      await api('/dev-customer-simulator/'+id,{method:'POST',body:{action,revision:row.revision}});
    }catch(e){failure=e.message||'Simulator command failed';}
    finally{
      await refresh();
      pending.current.delete(id);
      if(mounted.current){
        setBusy(v=>({...v,[id]:false}));
        if(failure)ctx.notice(failure);
      }
    }
  }
  return {enabled,ready:enabled&&state.ready,error:enabled?state.error:'',
    rows:enabled?state.rows:{},busy,act};
}