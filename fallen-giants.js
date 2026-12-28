/* Fallen Giants — independent seasonal invitations and club milestones. */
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
function below(summary,country,team){
 const d=summary?.countrySummaries?.[country],rows=summary?.leagueRows?.[country];
 return ['tier2','tier3'].some(tier=>list(d?.[tier+'Rows']??rows?.[tier]).some(r=>r.team===team));
}
function candidates(s,m=s?.managerMarket){
 const y=s?.lastSeasonSummary;
 if(!m||!y||+m.season!==+y.season||+s.season!==+y.season||!(Number(m.effectiveReputation??s.managerProfile?.reputation)>=60))return [];
 const found=new Map();
 for(const [country,d] of Object.entries(y.countrySummaries||{})){
  if(!d)continue;
  const rows=y.leagueRows?.[country];
  const second=list(d.tier2Rows??rows?.tier2),third=list(d.tier3Rows??rows?.tier3);
  const up=new Set(list(d.promoted)),down=new Set(list(d.relegated));
  const nextThird=new Set(list(d.relegated2));
  const thirdNames=new Set(third.map(r=>r.team));
  const alreadyBelow=new Set([...second,...third].map(r=>r.team));
  for(const team of new Set([...down,...alreadyBelow])){
   if(!team||team===m.fromTeam||up.has(team)||g.llIsReserveTeam?.(team))continue;
   const reg=typeof LL_TEAM_REGISTRY==='object'?LL_TEAM_REGISTRY[team]:null;
   if(reg?.country!==country||reg.tier!=='domestic-tier1')continue;
   const base=Number(g.llV2BaseTeamStars?.(team)??reg.stars),now=Number(s.teams?.[team]?.stars);
   const yearBelow=alreadyBelow.has(team),loss=base-now;
   if(![5,6].includes(base)||!(now>=1&&now<=6)||(!yearBelow&&loss<2))continue;
   const tier3=nextThird.has(team)||(thirdNames.has(team)&&!list(d.promoted3).includes(team));
   let years=+yearBelow;
   if(yearBelow)for(let n=+y.season-1;n>0;n--){
    const prev=list(s.seasonHistory).find(z=>+z.season===n);
    if(!below(prev,country,team)||list(prev?.countrySummaries?.[country]?.promoted).includes(team))break;
    years++;
   }
   found.set(team,{team,country,base,now,yearBelow,season:+y.season,loss,years,tier3});
  }
 }
 // An extra point for a third-tier rebuild. Stable tie-breaks on reload.
 return [...found.values()].sort((a,b)=>(b.loss+Number(b.tier3))-(a.loss+Number(a.tier3))||
  b.years-a.years||b.base-a.base||(a.team<b.team?-1:a.team>b.team?1:0)).slice(0,2);
}
function offers(s,m=s?.managerMarket){
 if(m?.status!=='pending')return [];
 return candidates(s,m).map(info=>{
  const o=g.llManagerOffer(s,s.lastSeasonSummary,info.team,'fallen-giant');
  return {...o,kind:'fallen-giant',targetLabel:'Üst lige yüksel',movement:info.yearBelow?'Alt ligde tamamlanan sezon: '+info.years:'Üst ligden düştü',giantInfo:info};
 });
}
function offerInfo(s,o){
 if(!o||o.kind!=='fallen-giant')return null;
 return candidates(s).find(info=>info.team===o.team)||null;
}
function section(items){
 if(!items.length)return '';
 const cards=items.map(o=>{
  const html=g.llManagerOfferHtml(o,false);
  return html.replace(/<\/div>$/, '<button class="ll-btn gold" style="width:100%;margin-top:12px" data-fg-team="'+esc(o.team)+'" onclick="llChooseManagerOffer(this.dataset.fgTeam)">Kurtarma Projesini Kabul Et</button></div>');
 }).join('');
 return '<section data-fg-contracts style="margin:16px 0"><div class="ll-card-title" style="color:#ffdb89;margin-bottom:10px">♛ Düşmüş Devler · Özel sözleşmeler</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:12px">'+cards+'</div></section>';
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
 const why=info.tier3?'Üçüncü ligden dönüş.':info.yearBelow?'Yeniden yükselme zamanı.':'Üst ligden düştü.';
 return '<div class="fg-ribbon"><div>♛ &nbsp; FALLEN GIANTS</div><strong>Düşmüş Devler</strong><span>Başlangıç '+info.base+'★ &nbsp;·&nbsp; Bugün '+info.now+'★</span></div>'+
 '<div class="fg-invite">'+why+' Bu kulübü yeniden zirveye taşı.<details><summary>5 bölüm · 5 kulüp rozeti</summary>'+chapters.map(([id,title,keys])=>'<p><b>'+id+' · '+title+'</b><br>'+keys.map(k=>goals[k]).join(' · ')+'</p>').join('')+'</details></div>';
}
function guard(fn){try{return fn();}catch(e){console.warn('[Fallen Giants]',e);return null;}}
g.llFallenGiants={candidates,offers,section,offerInfo,settle,move,panel,contract:(s,o)=>guard(()=>offerInfo(s,o))};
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
