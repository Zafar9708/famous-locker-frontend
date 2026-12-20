import React from 'react';
import {createRoot} from 'react-dom/client';
import {HashRouter,useLocation,useNavigate} from 'react-router-dom';
import LiveApp from './features/LiveApp.jsx';
import './styles/app.css';
const local=import.meta.env.DEV&&import.meta.env.VITE_LOCAL_PRESENTATION==='yes';
const LocalApp=local?React.lazy(()=>import('./App.jsx')):null;
function Entry(){const location=useLocation(),navigate=useNavigate(),[page,selected]=location.pathname.replace(/^\//,'').split('/');const router={route:{page:page||'home',selected:selected||null},go:(page,id)=>navigate('/'+page+(id?'/'+encodeURIComponent(id):''))};return <React.Suspense fallback={<main className="fc-live" role="status">Loading workspace…</main>}>{LocalApp?<LocalApp router={router}/>:<LiveApp router={router} base={import.meta.env.VITE_API_URL||'/api/v1'}/>}</React.Suspense>}
createRoot(document.getElementById('root')).render(<HashRouter><Entry/></HashRouter>);
if(import.meta.env.PROD&&'serviceWorker' in navigator&&window.isSecureContext)navigator.serviceWorker.register(new URL('sw.js',document.baseURI)).catch(()=>{});
