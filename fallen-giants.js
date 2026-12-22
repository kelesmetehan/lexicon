/* Fallen Giants — club-specific career milestones. No market generation or spending rules. */
(function(g){
'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const list=v=>Array.isArray(v)?v:[];
const chapters=[
 ['I','Küllerinden Doğuş',['promotion','upgrade','trust']],
 ['II','Yeniden Aramızda',['survive','bigWin','stable']],
 ['III','Avrupa’ya Dönüş',['europe','five','cup']],
 ['IV','Eski İhtişam',['league','six']],
 ['V','Back to Glory',['ucl']]
];
const emblems={I:'🔥',II:'🛡️',III:'🌍',IV:'👑',V:'🏆'};
const goals={promotion:'Üst lige yüksel',upgrade:'Bir yıldız kazan veya 6★ seviyesini koru',trust:'Sezonu en az 55 yönetim güveniyle bitir',
 survive:'Üst ligde kal',bigWin:'Üst ligde 5★ veya 6★ bir rakibi yen',stable:'Üst ligde ilk yarıda bitir ve mali krizde kart veya maç hakkı kaybetme',
 europe:'Avrupa kupalarına katıl',five:'5★ seviyesine ulaş',cup:'Ulusal kupayı kazan',league:'Üst lig şampiyonu ol',six:'6★ seviyesine ulaş',ucl:'Şampiyonlar Ligi’ni kazan ve kulüp efsanesi ol'};
function offerInfo(s,o){
 const m=s?.managerMarket,t=o?.team,y=s?.lastSeasonSummary;
 if(!t||!m||!y||+m.season!==+y.season||m.fromTeam===t||o.kind==='stay'||!list(m.offers).some(x=>x.team===t))return null;
 if(!(Number(m.effectiveReputation??s.managerProfile?.reputation)>=60)||g.llIsReserveTeam?.(t))return null;
 const reg=typeof LL_TEAM_REGISTRY==='object'?LL_TEAM_REGISTRY[t]:null;
 const country=reg?.country||o.country,base=Number(g.llV2BaseTeamStars?.(t)??reg?.stars),now=Number(s.teams?.[t]?.stars??o.stars);
 if(![5,6].includes(base)||reg?.tier!=='domestic-tier1'||!(now>=1&&now<=6))return null;
 const data=y.countrySummaries?.[country],rows=y.leagueRows?.[country];
 if(!data||list(data.promoted).includes(t))return null;
 const yearBelow=[...list(data.tier2Rows??rows?.tier2),...list(data.tier3Rows??rows?.tier3)].some(r=>r.team===t);
 const dropped=list(data.relegated).includes(t);
 if(!yearBelow&&!(dropped&&base-now>=2))return null;
 return {team:t,country,base,now,yearBelow,season:+y.season};
}
function stories(s){return list(s?.fallenGiants?.clubs);}
function find(s,t){return stories(s).find(c=>c.team===t);}
function active(s){return find(s,s.fallenGiants?.active);}
function settle(s){
 const c=active(s),y=s.lastSeasonSummary,t=c?.team,n=+y?.season;
 if(!c||!s.seasonEnded||!y||n!==+s.season||n<c.start||n<=c.last||y.playerTeam!==t)return false;
 const d=y.countrySummaries?.[c.country];if(!d)return false;
 const top=list(d.tier1Rows??y.leagueRows?.[c.country]?.tier1),rank=top.findIndex(r=>r.team===t);
 const stayed=rank>=0&&!list(d.relegated).includes(t);
 const stars=+s.teams?.[t]?.stars,b=s.boardConfidence;
 const won=list(s.results).some(r=>{
   if(+r.season!==n||r.competition!=='league'||r.userMatch===false||![r.home,r.away].includes(t))return false;
   const home=r.home===t,opp=home?r.away:r.home;
   return top.some(x=>x.team===opp)&&Number(s.teams?.[opp]?.stars)>=5&&(home?+r.homeGoals>+r.awayGoals:+r.awayGoals>+r.homeGoals);
 });
 const safe=list(s.financialCrisis?.events).filter(e=>+e.season===n&&e.team===t&&!e.demo).every(e=>['safe','bonus'].includes(e.result?.key));
 const qualified=['ucl','uel','uecl'].some(k=>list(d.qualifications?.[k]).includes(t));
 const flags={promotion:list(d.promoted).includes(t),upgrade:stars>c.initial||stars===6,trust:+b?.season===n&&Number(b.finalValue??b.value)>=55,
  survive:stayed,bigWin:rank>=0&&won,stable:stayed&&rank<Math.ceil(top.length/2)&&safe,
  europe:qualified||['ucl','uel','uecl'].includes(s.europe?.type),five:stars>=5,cup:d.cupWinner===t,
  league:rank===0,six:stars===6,ucl:y.champions?.ucl===t};
 for(const [key,ok] of Object.entries(flags))if(ok&&!c.done[key])c.done[key]=n;
 c.last=n;
 for(const [id,,keys] of chapters){
  if(!keys.every(k=>c.done[k]))break;
  if(!c.badges[id])c.badges[id]=n;
 }
 return true;
}
function move(s,y){
 const m=s.managerMarket,p=s.pendingManagerSigning,contract=p?.giant;
 const book=s.fallenGiants;
 if(book&&book.active!==s.playerTeam)book.active=null;
 if(!contract||contract.team!==s.playerTeam||contract.team!==p.team||contract.season!==+y.season||
    (m?.selectedTeam&&m.selectedTeam!==contract.team)||![...list(s.leagues?.[contract.country]?.tier2),...list(s.leagues?.[contract.country]?.tier3)].includes(contract.team))return;
 const store=s.fallenGiants??={clubs:[],active:null};
 let c=find(s,contract.team);
 if(!c){
  c={team:contract.team,country:contract.country,initial:contract.now,base:contract.base,start:+y.season+1,last:0,done:{},badges:{}};
  store.clubs.push(c);
 }
 store.active=c.team;
}
function panel(s){
 return stories(s).map(c=>{
  const count=Object.keys(c.badges).length;
  const status=count===5?'🏆 Club Savior · Kulüp efsanesi':s.fallenGiants.active===c.team?'Devam ediyor':'Arşiv';
  const badges=chapters.map(([id,title,keys])=>{
   const earned=c.badges[id];
   return '<div class="fg-badge '+(earned?'fg-earned':'')+'"><b><span aria-hidden="true">'+(earned?emblems[id]:'◇')+'</span> '+id+' · '+title+'</b><small>'+(earned?'Kazanıldı · Sezon '+earned:keys.filter(k=>c.done[k]).length+' / '+keys.length+' hedef')+'</small>'+
   keys.map(k=>'<div class="'+(c.done[k]?'fg-ok':'')+'">'+(c.done[k]?'✓ ':'○ ')+goals[k]+'</div>').join('')+'</div>';
  }).join('');
  return '<details class="fg-story" '+(s.fallenGiants.active===c.team?'open':'')+'><summary>♛ Düşmüş Devler · '+esc(c.team)+' · '+count+'/5 · '+status+'</summary><p>Başlangıç sezonu '+c.start+' · Devralındığında '+c.initial+'★ · Hedefler sezon sonunda kaydedilir. Rozetler sırayla açılır.</p><div class="fg-grid">'+badges+'</div></details>';
 }).join('');
}
function ribbon(info){
 const why=info.yearBelow?'Alt ligde bir sezonu geride bıraktı.':'Üst ligden düştü.';
 return '<div class="fg-ribbon"><div>♛ &nbsp; FALLEN GIANTS</div><strong>Düşmüş Devler</strong><span>Başlangıç '+info.base+'★ &nbsp;·&nbsp; Bugün '+info.now+'★</span></div>'+
 '<div class="fg-invite">'+why+' Bu kulübü yeniden zirveye taşı.<details><summary>5 bölüm · 5 kulüp rozeti</summary>'+chapters.map(([id,title,keys])=>'<p><b>'+id+' · '+title+'</b><br>'+keys.map(k=>goals[k]).join(' · ')+'</p>').join('')+'</details></div>';
}
function guard(fn){try{return fn();}catch(e){console.warn('[Fallen Giants]',e);return null;}}
g.llFallenGiants={offerInfo,settle,move,panel,contract:(s,o)=>guard(()=>offerInfo(s,o))};
const render=g.llManagerOfferHtml;
if(render)g.llManagerOfferHtml=function(o){
 const html=render.apply(this,arguments),info=guard(()=>offerInfo(g.lexLeague?.state,o));
 if(!info)return html;
 return html.replace(/<div class="ll-offer([^"]*)"([^>]*)>/,(_,classes,attrs)=>'<div class="ll-offer fg-offer'+classes+'"'+attrs+'>'+ribbon(info));
};
const finalize=g.llV2FinalizeSeason;
if(finalize)g.llV2FinalizeSeason=function(){
 const result=finalize.apply(this,arguments);
 guard(()=>{if(settle(g.lexLeague.state))g.llSave?.();});
 return result;
};
const movements=g.llMLApplyMovements;
if(movements)g.llMLApplyMovements=function(s,y){
 guard(()=>settle(s));
 const result=movements.apply(this,arguments);
 guard(()=>move(s,y));
 return result;
};
const profile=g.llRenderManagerProfile;
if(profile)g.llRenderManagerProfile=function(tab){
 const result=profile.apply(this,arguments);
 if(!tab||tab==='overview'||tab==='clubs')guard(()=>{
  const html=panel(g.lexLeague.state),anchor=g.llArea()?.querySelector('.ll-profile-tabs');
  if(html&&anchor&&!g.llArea().querySelector('.fg-story'))anchor.insertAdjacentHTML('afterend',html);
 });
 return result;
};
})(globalThis);
