import React from 'react';
import Login from './pages/Login.jsx';
import WorkspaceView from './WorkspaceView.jsx';
import {load,save} from './services/localStore.js';
import {scope,activeHierarchy} from './services/workspace.js';
import {applyLocalCommand} from './services/localCommands.js';
export default function App({router}={}){
const [data,setData]=React.useState(load),[actorId,setActor]=React.useState(()=>{try{return sessionStorage.getItem('fc-active')}catch{return null}});
const ref=React.useRef(data);const actor=data.accounts.find(a=>a.id===actorId&&activeHierarchy(data,a));
const login=a=>{sessionStorage.setItem('fc-active',a.id);setActor(a.id);router?router.go('home'):location.hash='home'};
const logout=()=>{sessionStorage.removeItem('fc-active');setActor(null);router?router.go('home'):location.hash='home'};
const execute=(name,payload)=>{const current=ref.current,identity=current.accounts.find(a=>a.id===actorId&&activeHierarchy(current,a));if(!identity)throw Error('Session expired');const next=applyLocalCommand(current,identity,name,payload);save(next);ref.current=next;setData(next);};
return actor?<WorkspaceView key={actor.id} router={router} actor={actor} data={data} s={scope(data,actor)} execute={execute} logout={logout}/>:<Login data={data} onLogin={login}/>;
}
