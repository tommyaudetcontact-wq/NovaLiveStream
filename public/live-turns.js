import {action,log} from './engine.js?v=31';

export const TURN_MS=20000;
export function syncTurn(g,now=Date.now(),fresh=false){
  if(g.status!=='playing'){g.turnClock=null;return;}
  const key=g.roundId+':'+g.players[g.turn].id;
  if(fresh||g.turnClock?.key!==key)g.turnClock={key,endsAt:Math.max(now,g.transition?.until||0)+TURN_MS};
}
export function away(g,p){
  p.online=false;p.ready=false;
  if(g.status==='playing'&&!p.bot){p.bot=true;p.replacementBot=true;p.difficulty='medium';p.ready=true;log(g,p.name+' est remplacé par un bot.');}
}
export function back(g,p){
  if(p.banned)throw Error('Deux tours manqués : tu es banni de cette partie.');
  if(p.replacementBot){p.bot=false;delete p.replacementBot;log(g,p.name+' reprend sa place.');}
  p.online=true;
}
export function expireTurn(g,now=Date.now()){
  syncTurn(g,now);
  if(!g.turnClock||now<g.turnClock.endsAt)return false;
  const p=g.players[g.turn];
  if(!p.bot){
    p.missedTurns=(p.missedTurns||0)+1;
    log(g,p.name+' : 20 secondes écoulées · tour manqué '+p.missedTurns+'/2.');
    if(p.missedTurns>=2){p.banned=true;away(g,p);log(g,p.name+' est banni de la partie après deux tours manqués.');}
  }
  if(g.chooseColor)action(g,p,{type:'color',color:'coral'});
  if(g.pending)action(g,p,{type:'draw'});
  else if(g.drawn)action(g,p,{type:'pass'});
  else {g.vulnerable=null;g.turn=(g.turn+(g.direction||1)+g.players.length)%g.players.length;}
  syncTurn(g,now,true);
  return true;
}
