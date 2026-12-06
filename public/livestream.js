export const PUBLIC_URL='https://tommyaudetcontact-wq.github.io/NovaLiveStream/';
export const PARENT_ORIGINS=new Set(['http://localhost:8765','http://127.0.0.1:8765','https://tommyaudetcontact-wq.github.io']);
export function joinLink(code,base=PUBLIC_URL){if(!/^\d{6}$/.test(String(code)))throw Error('Code Nova invalide');const u=new URL(base);u.search='';u.hash='';u.searchParams.set('room',code);return u.href}
export function publicNotice(session,state){if(session?.role!=='host'||!state||!/^\d{6}$/.test(state.code))return null;return{type:'nova:state',code:state.code,status:state.status,players:Math.min(32,state.players.length),capacity:32,joinUrl:joinLink(state.code)}}
function parentOrigin(){if(typeof location==='undefined')return null;const origin=new URLSearchParams(location.search).get('parentOrigin');return PARENT_ORIGINS.has(origin)?origin:null}
export function notifyHost(session,state){const origin=parentOrigin(),data=publicNotice(session,state);if(origin&&data&&window.parent!==window)window.parent.postMessage(data,origin)}
export function bindStreamControls(actions){const origin=parentOrigin();if(!origin||window.parent===window)return;document.body.classList.add('livestream-embed');window.addEventListener('message',e=>{if(e.source!==window.parent||e.origin!==origin)return;if(e.data?.type==='nova:create')actions.create();if(e.data?.type==='nova:status')actions.status()});window.parent.postMessage({type:'nova:ready'},origin)}

export function loadSession(local,tab,joining=false){const parse=s=>{try{return JSON.parse(s||'null')}catch{return null}};const player=parse(local.getItem('nova-live-session')),host=parse(tab.getItem('nova-live-host-session'));return !joining&&host?.role==='host'?host:player?.role==='player'?player:null}
export function storeSession(s,local,tab){if(s.role==='host')tab.setItem('nova-live-host-session',JSON.stringify(s));else local.setItem('nova-live-session',JSON.stringify(s))}
export function forgetSession(s,local,tab){if(s?.role==='host')tab.removeItem('nova-live-host-session');else local.removeItem('nova-live-session')}
