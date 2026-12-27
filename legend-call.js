/* Efsaneni Çağır — season-limited special vocabulary event for historic matches. */
(function(){
'use strict';

const VERSION=1;
const WORD_COUNT=12;
const MAX_SEASON_EVENTS=2;
const OUTCOMES={
  fail:{min:0,max:8,icon:'🌑',title:'Fırsat Kaçtı',quote:'Bu gece ekstra bir kıvılcım doğmadı.',rewardTitle:'Ödül Yok',rewardDesc:'Normal 15 kelimelik maç sınavına devam edebilirsin.',kind:'none',amount:0},
  captain:{min:9,max:9,icon:'🧣',title:'Eski Kaptan Tribüne Geldi',quote:'Yıllar önce bu formayı o giymişti. Şimdi seni izliyor.',rewardTitle:'Zar Üst Sınırı +2',rewardDesc:'Seçtiğin 1 mevki için — sadece bu maça özel',kind:'diceMax',amount:2},
  coach:{min:10,max:10,icon:'🎧',title:'Eski Teknik Direktör Locada',quote:'Bir taktik değişikliği her şeyi çevirebilir...',rewardTitle:'1 Reroll Hakkı',rewardDesc:'Bu maç için — istediğin 1 zarı yeniden atabilirsin',kind:'reroll',amount:1},
  president:{min:11,max:11,icon:'🏛️',title:'Başkan Soyunma Odasına İndi',quote:'Bu gece tarih yazılacak, hepiniz hazırsınız.',rewardTitle:'Zar Üst Sınırı +3',rewardDesc:'Seçtiğin 1 mevki için — sadece bu maça özel',kind:'diceMax',amount:3},
  legend:{min:12,max:12,icon:'⚽',title:'Efsaneni Maça Çağırdın',quote:'Tribünler ayakta... o an sahaya geri döndü.',rewardTitle:'+1 Engellenemez Sanal Gol',rewardDesc:'Bu maça özel — tüm kart etkilerinden sonra doğrudan skora eklenir',kind:'virtualGoal',amount:1}
};

function num(v,f=0){v=Number(v);return Number.isFinite(v)?v:f;}
function clamp(v,min,max){return Math.max(min,Math.min(max,num(v)));}
function positions(){
  try{if(Array.isArray(LL_POSITIONS)&&LL_POSITIONS.length)return LL_POSITIONS;}catch{}
  if(Array.isArray(globalThis.LL_POSITIONS)&&globalThis.LL_POSITIONS.length)return globalThis.LL_POSITIONS;
  return ['Kaleci','Orta Saha','Forvet'];
}
function positionIcon(position){
  try{if(typeof LL_POSITION_ICONS==='object'&&LL_POSITION_ICONS)return LL_POSITION_ICONS[position]||'🎲';}catch{}
  return globalThis.LL_POSITION_ICONS?.[position]||'🎲';
}
function esc(v){return typeof globalThis.llEscape==='function'?llEscape(String(v??'')):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function stateNow(){return globalThis.lexLeague?.state||null;}
function fixtureNow(){try{return globalThis.lexLeague?.quiz?.fixture||(typeof globalThis.llPlayerFixture==='function'?llPlayerFixture():null);}catch{return null;}}
function hash(text){let h=2166136261;for(const ch of String(text||'')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function stableRoll(text){return (hash(text)%10000)/10000;}
function fixtureKey(state,fixture){return [num(state?.season,1),num(state?.week,1),fixture?.competition||'league',fixture?.roundLabel||'',num(fixture?.cupLeg),num(fixture?.euroLeg),fixture?.home||'',fixture?.away||''].join('~');}
function outcomeForCorrect(correct){correct=clamp(correct,0,WORD_COUNT);return correct>=12?OUTCOMES.legend:correct===11?OUTCOMES.president:correct===10?OUTCOMES.coach:correct===9?OUTCOMES.captain:OUTCOMES.fail;}
function ensureSystem(state){
  if(!state)return null;
  if(!state.legendCall||typeof state.legendCall!=='object'||Array.isArray(state.legendCall))state.legendCall={version:VERSION,seasons:{}};
  state.legendCall.version=VERSION;if(!state.legendCall.seasons||typeof state.legendCall.seasons!=='object')state.legendCall.seasons={};
  const season=String(num(state.season,1));
  if(!state.legendCall.seasons[season]||typeof state.legendCall.seasons[season]!=='object')state.legendCall.seasons[season]={target:MAX_SEASON_EVENTS,events:[],checked:{}};
  const rec=state.legendCall.seasons[season];rec.target=MAX_SEASON_EVENTS;if(!Array.isArray(rec.events))rec.events=[];if(!rec.checked||typeof rec.checked!=='object')rec.checked={};
  if(!Array.isArray(state.careerMemories))state.careerMemories=[];
  return rec;
}
function currentSeasonRecord(state=stateNow()){return ensureSystem(state);}
function eventByKey(state,key){const rec=currentSeasonRecord(state);return rec?.events?.find(event=>event.key===key)||null;}
function currentEvent(state=stateNow(),fixture=fixtureNow()){return state&&fixture?eventByKey(state,fixtureKey(state,fixture)):null;}

// League schedule is derived from the current save. No random draws or new save fields.
function domesticPlan(state,f){
  const team=state?.playerTeam,week=num(state?.week,1);
  if(!team||state.seasonEnded||f?.nationalTournament)return [];
  const all=state.schedules||{},country=all[state.playerCountry]||{};
  const leagues=[country.tier1,country.tier2,country.tier3,all.super,all.first,all.tier3];
  const own=x=>x&&(x.home===team||x.away===team);
  const rounds=leagues.find(list=>Array.isArray(list)&&list.some(r=>Array.isArray(r)&&r.some(own)));
  if(!rounds)return [];
  const season=String(num(state.season,1));
  const hell=state.welcomeToHell?.seasons?.[season];
  const legends=state.legendCall?.seasons?.[season]?.events||[];
  const local=e=>!e.europeSlot&&!europeTypes.includes(e.competition);
  const pastHell=(hell?.events||[]).filter(local),pastLegend=legends.filter(local);
  const occupied=new Set([...pastHell,...pastLegend].filter(e=>e.competition==='league').map(e=>Number(e.week)));
  const available=[];
  for(let i=week-1;i<rounds.length;i++){
    if(occupied.has(i+1)||i===9||i===23)continue;
    const game=rounds[i]?.find(own);
    if(!game)continue;
    const home=game.home===team,opponent=home?game.away:game.home;
    available.push({week:i+1,home,opponent,stars:num(state.teams?.[opponent]?.stars)});
  }
  const slots=[];
  function allocate(kind,used,limit){
    for(let n=used;n<limit;n++){
      const target=Math.round((n+0.5)*rounds.length/limit);
      const score=x=>Math.abs(x.week-target)+(kind==='hell'?(x.stars>=5?0:rounds.length+1):(x.home?2:0));
      const options=available.filter(x=>kind!=='hell'||x.home);
      if(!options.length)break;
      const pick=options.sort((a,b)=>score(a)-score(b)||a.week-b.week)[0];
      available.splice(available.indexOf(pick),1);
      slots.push({...pick,kind});
    }
  }
  const pending=pastHell.some(e=>Number(e.week)===week&&!e.useConsumed&&['offered','accepted','reward-pending'].includes(e.status));
  allocate('hell',num(hell?.uses)+Number(pending),globalThis.llWelcomeToHellTestApi?.MAX_USES_PER_SEASON||4);
  allocate('legend',pastLegend.length,MAX_SEASON_EVENTS);
  return slots.sort((a,b)=>a.week-b.week);
}
function leagueKind(state,f){
  if(!f||(f.competition||'league')!=='league'||f.nationalTournament||![f.home,f.away].includes(state.playerTeam))return null;
  const slot=domesticPlan(state,f).find(x=>x.week===num(state.week));
  return slot&&slot.home===(f.home===state.playerTeam)&&slot.opponent===(slot.home?f.away:f.home)?slot.kind:null;
}
globalThis.llLeagueMiniKind=leagueKind;
function eligibleMatch(fixture,state){
  const plan=europePlan(state,fixture);
  if(plan)return plan.kind==='legend'?{label:fixture.roundLabel||'Avrupa',code:'europe-scheduled'}:null;
  return leagueKind(state,fixture)==='legend'?{label:'Lig · Efsane maçı',code:'league-scheduled'}:null;
}
function showLeaguePlan(root,state,f){
  if((f.competition||'league')!=='league'||f.nationalTournament||root.querySelector('[data-league-mini]'))return;
  const next=root.querySelector('.ll-next-match');
  if(!next)return;
  const slots=domesticPlan(state,f);
  const name=k=>k==='hell'?'🔥 Cehennem':'⚽ Efsane';
  const current=slots.find(x=>x.week===num(state.week));
  const short=current&&!llHasMiniDueWords(WORD_COUNT);
  const lines=slots.map(x=>x.week+'. hafta · '+esc(x.opponent)+' · '+name(x.kind));
  if(!lines.length)return;
  next.insertAdjacentHTML('beforebegin',`<details class="ll-notice" data-league-mini style="margin:10px 0;text-align:left;line-height:1.6"><summary style="cursor:pointer;color:#ffdf78">Lig etkinlikleri · ${short?'12 gecikmiş kart yok, sonraki uygun maça ertelenecek':lines[0]}</summary>${lines.slice(1).join('<br>')}<div><small>Sezon hedefi 4 Cehennem kullanımı ve 2 Efsane teklifi. Plan kalan maçlara ve rakip gücüne göre güncellenir.</small></div></details>`);
}
// European fixtures have their own deterministic slots, independent of domestic offers.
const europeTypes=['ucl','uel','uecl'];
const legs={playoff:2,r16:2,qf:1,sf:2,final:1};
const leagueSlots=type=>type==='uecl'?[2,5]:[2,6];
function europePlan(state,f){
  const type=f?.competition,team=state?.playerTeam;
  if(!europeTypes.includes(type)||!team||f.nationalTournament||![f.home,f.away].includes(team))return null;
  const e=state.europe||{};
  const kind=f.home===team?'hell':'legend';
  if(f.league==='euro-table'){
    const n=Number(String(f.roundLabel||'').match(/(\d+)\s*\//)?.[1]||Number(e.round||0)+1);
    return leagueSlots(type).includes(n)?{kind,slot:type+'-league-'+n}:{};
  }
  if(f.league!=='euro-knockout')return {};
  const stage=f.euroStage||e.tie?.stage||e.phase;
  const leg=Number(f.euroLeg||e.tie?.leg||(/rövanş/i.test(f.roundLabel)?2:1));
  return legs[stage]===leg?{kind:stage==='final'?'legend':kind,slot:type+'-'+stage}:{};
}
globalThis.llEuropeMiniPlan=europePlan;
function showEuropePlan(root,state,fixture){
  const type=state.europe?.type||fixture.competition;
  if(!europeTypes.includes(type)||state.europe?.alive===false||root.querySelector('[data-mini-plan]'))return;
  const next=root.querySelector('.ll-next-match')||root.querySelector('.ll-panel');
  if(!next)return;
  const rounds=state.europeStandings?.[type]?.fixtures||[];
  const label=home=>home?'🔥 Cehennem':'⚽ Efsane';
  const games=leagueSlots(type).map(n=>{
    const f=rounds[n-1]?.find(x=>[x.home,x.away].includes(state.playerTeam));
    if(!f)return n+'. maç';
    const home=f.home===state.playerTeam;
    return n+'. maç · '+esc(home?f.away:f.home)+' · '+label(home);
  });
  const plan=europePlan(state,fixture);
  const count=plan?.kind?llPickMiniDueWords(WORD_COUNT,[],true).length:0;
  const note=plan?.kind&&count<WORD_COUNT?' · Yeterli gecikmiş kart yok ('+count+'/12)':'';
  next.insertAdjacentHTML('beforebegin',`<details class="ll-notice" data-mini-plan style="margin:10px 0;text-align:left;line-height:1.6"><summary style="cursor:pointer;color:#ffdf78">Avrupa etkinlik takvimi · ${plan?.kind?'Bugün '+label(plan.kind==='hell'):'Lig aşaması '+leagueSlots(type).join('. ve ')+'. maç'}${note}</summary><div>${games.join('<br>')}</div><div>Play-off, son 16 ve yarı final · Rövanş<br>Çeyrek final · İlk maç<br>Evde 🔥 Cehennem, deplasmanda ve tarafsız finalde ⚽ Efsane</div><small>12 gecikmiş kart gerekir. Yerel haklar korunur.</small></details>`);
}
function maybeCreateEvent(state,fixture){
  const rec=currentSeasonRecord(state);if(!rec||!fixture)return null;
  const key=fixtureKey(state,fixture),existing=eventByKey(state,key);if(existing)return existing;
  const plan=europePlan(state,fixture);
  const domestic=rec.events.filter(e=>!e.europeSlot&&!europeTypes.includes(e.competition)).length;
  if(plan){
    if(plan.kind!=='legend'||rec.events.some(e=>e.europeSlot===plan.slot))return null;
    if(state.welcomeToHell?.seasons?.[state.season]?.events?.some(e=>e.key===key))return null;
  }else if(domestic>=MAX_SEASON_EVENTS)return null;
  const candidate=eligibleMatch(fixture,state);
  if(!candidate||!llHasMiniDueWords(WORD_COUNT))return null;
  const week=num(state.week,1);
  rec.checked[key]='offered';
  const event={key,season:num(state.season,1),week,team:state.playerTeam,home:fixture.home,away:fixture.away,opponent:fixture.home===state.playerTeam?fixture.away:fixture.home,competition:fixture.competition||'league',roundLabel:fixture.roundLabel||'',europeSlot:plan?.slot||null,reason:candidate.label,reasonCode:candidate.code,status:'offered',createdAt:new Date().toISOString(),reward:null,quiz:null,matchCommitted:false};
  rec.events.push(event);return event;
}

function injectStyles(){
  if(typeof document==='undefined'||document.getElementById('ll-legend-call-styles'))return;
  const style=document.createElement('style');style.id='ll-legend-call-styles';style.textContent=`
.ll-legend-banner{position:relative;margin-top:13px;border-radius:14px;padding:16px;background:linear-gradient(135deg,#1b1030,#2a1650 45%,#401b52);border:1px solid rgba(232,200,112,.42);box-shadow:0 0 0 1px rgba(232,200,112,.05) inset,0 10px 30px rgba(124,58,237,.22);overflow:hidden;animation:llLegendBannerIn .65s cubic-bezier(.2,.9,.25,1.1) both}.ll-legend-banner::after{content:'';position:absolute;inset:-1px;border-radius:14px;padding:1px;background:linear-gradient(120deg,transparent,rgba(232,200,112,.9),transparent);background-size:250% 100%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:llLegendSheen 3.2s linear infinite;pointer-events:none}.ll-legend-tagrow{display:flex;align-items:center;gap:8px;margin-bottom:7px}.ll-legend-badge{font-size:9px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;color:#1b1030;background:linear-gradient(135deg,#e8c870,#c9a84c);padding:4px 9px;border-radius:999px}.ll-legend-rare{font-size:10px;color:#aaa4b5}.ll-legend-title{font-family:'Cormorant Garamond',serif;font-size:25px;font-weight:600;color:#e8c870;margin-bottom:4px}.ll-legend-title .ll-legend-flame{display:inline-block;margin-right:8px;filter:drop-shadow(0 0 6px rgba(232,200,112,.7));animation:llLegendFlicker 2.4s ease-in-out infinite}.ll-legend-sub{font-size:12px;color:#b8b3c0;line-height:1.5}.ll-legend-sub b{color:#f8fafc}.ll-legend-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:13px}.ll-legend-actions .ll-btn{flex:1;min-width:150px}.ll-legend-accept{background:linear-gradient(135deg,#7c3aed,#c9a84c)!important;color:#160b28!important;border-color:transparent!important}.ll-legend-cine{--legend-glow:rgba(124,58,237,.22);position:relative;overflow:hidden;max-width:720px;margin:0 auto;padding:40px 24px 30px;text-align:center;border:1px solid rgba(201,168,76,.30);border-radius:20px;background:radial-gradient(ellipse at 50% 0,var(--legend-glow),transparent 60%),linear-gradient(180deg,#161b24,#0f1218);box-shadow:0 18px 55px rgba(0,0,0,.45)}.ll-legend-particles{position:absolute;inset:0;pointer-events:none}.ll-legend-particles i{position:absolute;left:50%;top:42%;width:6px;height:6px;border-radius:2px;background:#e8c870;opacity:0;animation:llLegendBurst var(--duration,1.2s) ease-out forwards;animation-delay:var(--delay,.45s)}.ll-legend-score{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#9a9589;animation:llLegendFade .5s both}.ll-legend-score b{color:#e8c870;font-size:16px}.ll-legend-cine-icon{font-size:54px;margin:15px 0 5px;filter:drop-shadow(0 0 22px rgba(232,200,112,.55));animation:llLegendPop .7s cubic-bezier(.2,1.4,.4,1) .25s both}.ll-legend-cine-title{font-family:'Cormorant Garamond',serif;font-size:34px;font-weight:600;margin-bottom:8px;background:linear-gradient(135deg,#e8c870,#fff6e0,#c9a84c);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:llLegendTitle .7s ease .4s both,llLegendShimmer 2.4s linear 1s infinite}.ll-legend-quote{font-size:13px;color:#aaa4b5;font-style:italic;margin-bottom:18px;animation:llLegendFade .6s .7s both}.ll-legend-reward{display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border:1px solid rgba(201,168,76,.25);border-radius:12px;background:rgba(201,168,76,.12);animation:llLegendTitle .6s ease .9s both}.ll-legend-reward span{font-size:22px}.ll-legend-reward div{text-align:left;font-size:12px}.ll-legend-reward b{display:block;color:#e8c870;font-family:'Cormorant Garamond',serif;font-size:17px}.ll-legend-tier-note{margin:16px auto 0;max-width:600px;color:#94a3b8;font-size:11px}.ll-legend-choice{margin-top:19px}.ll-legend-sequence{margin:10px 0;padding:9px 11px;border:1px solid rgba(232,200,112,.38);border-radius:10px;background:rgba(124,58,237,.10);color:#d8d2df;font-size:11px}.ll-legend-match-badge{margin:12px 0;padding:11px 13px;border:1px solid rgba(232,200,112,.52);border-radius:11px;background:linear-gradient(135deg,rgba(124,58,237,.13),rgba(201,168,76,.08));font-size:12px}.ll-legend-memory-card{margin-top:14px}.ll-legend-memory-list{display:grid;gap:8px}.ll-legend-memory{padding:11px;border:1px solid rgba(201,168,76,.26);border-radius:11px;background:linear-gradient(135deg,rgba(201,168,76,.08),rgba(15,23,42,.35))}.ll-legend-memory b,.ll-legend-memory span,.ll-legend-memory small{display:block}.ll-legend-memory span,.ll-legend-memory small{font-size:11px;color:#94a3b8;margin-top:3px}@keyframes llLegendBannerIn{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}@keyframes llLegendSheen{from{background-position:150% 0}to{background-position:-150% 0}}@keyframes llLegendFlicker{0%,100%{transform:scale(1)}30%{transform:scale(1.08) rotate(-3deg)}60%{transform:scale(.97) rotate(2deg)}}@keyframes llLegendFade{from{opacity:0}to{opacity:1}}@keyframes llLegendPop{from{opacity:0;transform:scale(.4) rotate(-15deg)}to{opacity:1;transform:scale(1)}}@keyframes llLegendTitle{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes llLegendShimmer{from{background-position:0 center}to{background-position:200% center}}@keyframes llLegendBurst{0%{transform:translate(-50%,-50%) scale(.4);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1) rotate(200deg);opacity:0}}@media(max-width:650px){.ll-legend-actions{flex-direction:column}.ll-legend-cine{padding:30px 14px 24px}.ll-legend-cine-title{font-size:29px}}
  `;
  /* The original burst only lived for roughly one second. Keep a gentle, looping
     ember layer alive for the whole legendary-result screen instead. */
  style.textContent+=`
 .ll-legend-cine > :not(.ll-legend-particles){position:relative;z-index:1}.ll-legend-particles{z-index:0;overflow:hidden;mix-blend-mode:screen}.ll-legend-particles::before{content:'';position:absolute;left:50%;top:64%;width:210px;height:130px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(255,126,36,.17),rgba(232,200,112,.08) 36%,transparent 70%);filter:blur(4px);animation:llLegendFireGlow 2.8s ease-in-out infinite}.ll-legend-particles i{left:var(--x,50%);top:var(--y,76%);width:var(--size,5px);height:var(--size,5px);border-radius:50% 50% 50% 0;background:radial-gradient(circle at 35% 28%,#fff7c8 0 15%,#ffd15c 33%,var(--ember,#ff6b35) 68%,rgba(255,79,35,0) 72%);box-shadow:0 0 calc(var(--size,5px) * 1.8) var(--ember,#ff6b35),0 0 14px rgba(255,188,74,.65);opacity:0;will-change:transform,opacity;animation:llLegendEmberRise var(--duration,2.4s) cubic-bezier(.18,.72,.34,1) var(--delay,0s) infinite!important}@keyframes llLegendEmberRise{0%,7%{opacity:0;transform:translate(-50%,-50%) scale(.2) rotate(0)}13%{opacity:.98}55%{opacity:.72}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.72) rotate(155deg)}}@keyframes llLegendFireGlow{0%,100%{opacity:.45;transform:translate(-50%,-50%) scale(.92)}50%{opacity:.95;transform:translate(-50%,-50%) scale(1.12)}}
 .ll-legend-banner{isolation:isolate}.ll-legend-banner>.ll-legend-banner-embers{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}.ll-legend-banner>.ll-legend-banner-embers i{position:absolute;left:var(--x);bottom:-12px;width:var(--size);height:calc(var(--size) * 1.45);border-radius:50% 50% 50% 0;background:radial-gradient(circle at 35% 25%,#fff8cf 0 15%,#ffd15c 34%,#ff743d 65%,rgba(255,79,35,0) 75%);box-shadow:0 0 10px rgba(255,132,57,.9);opacity:0;will-change:transform,opacity;animation:llLegendBannerEmber var(--duration) linear var(--delay) infinite}@keyframes llLegendBannerEmber{0%{opacity:0;transform:translateX(-50%) translateY(0) scale(.4)}10%{opacity:.92}63%{opacity:.7}100%{opacity:0;transform:translateX(calc(-50% + var(--dx))) translateY(var(--dy)) scale(.2) rotate(150deg)}}@media(prefers-reduced-motion:reduce){.ll-legend-banner>.ll-legend-banner-embers i{animation:none;opacity:.42;transform:translateX(-50%) translateY(-42px)}}
   `;
   style.textContent+=`
    /* This is scoped to the 12-word Legend Call quiz only. */
    .ll-legend-quiz-theme .ll-panel{position:relative;isolation:isolate;overflow:hidden;border-color:rgba(218,184,86,.62);background:radial-gradient(circle at 86% 7%,rgba(220,184,80,.17),transparent 30%),radial-gradient(circle at 10% 104%,rgba(113,53,205,.28),transparent 42%),linear-gradient(145deg,#151024,#29153c 56%,#11141d);box-shadow:0 24px 62px rgba(22,10,55,.48),inset 0 0 42px rgba(190,151,255,.07)}
    .ll-legend-quiz-theme .ll-panel:before{content:'';position:absolute;inset:-42%;z-index:0;background:repeating-conic-gradient(from 28deg at 50% 107%,rgba(226,193,95,.10) 0deg 1deg,transparent 1.8deg 15deg);opacity:.58;animation:llLegendQuizRays 20s linear infinite}
    .ll-legend-quiz-theme .ll-panel:after{content:'';position:absolute;left:-12%;right:-12%;bottom:-20px;height:128px;z-index:0;background:radial-gradient(ellipse at 20% 100%,rgba(104,53,214,.3),transparent 40%),radial-gradient(ellipse at 52% 96%,rgba(232,200,112,.18),transparent 34%),radial-gradient(ellipse at 85% 100%,rgba(92,42,180,.26),transparent 42%);filter:blur(8px);animation:llLegendQuizGlow 3.1s ease-in-out infinite}
    .ll-legend-quiz-theme .ll-panel>*{position:relative;z-index:1}
    .ll-legend-quiz-theme .ll-topbar{border-bottom-color:rgba(232,200,112,.18)}
    .ll-legend-quiz-theme .ll-title em{color:#e8c870;text-shadow:0 0 16px rgba(232,200,112,.42)}
    .ll-legend-quiz-theme .ll-stars{color:#f6df9a}
    .ll-legend-quiz-theme .ll-progress{background:rgba(223,197,115,.13)}
    .ll-legend-quiz-theme .ll-progress>div{background:linear-gradient(90deg,#7c3aed,#c9a84c,#fff0b5);box-shadow:0 0 14px rgba(201,168,76,.52)}
    .ll-legend-quiz-theme .ll-question{border-color:rgba(201,168,76,.44);background:linear-gradient(145deg,rgba(51,28,78,.62),rgba(18,19,31,.78));box-shadow:inset 0 0 30px rgba(201,168,76,.05)}
    .ll-legend-quiz-theme .ll-question-word,.ll-legend-quiz-theme .ll-answer{color:#f9ebc8}
    .ll-legend-quiz-theme .ll-position{color:#d9bd76}
    .ll-legend-quiz-theme .ll-btn.primary{background:linear-gradient(135deg,#6d35cb,#c9a84c)!important;border-color:rgba(255,237,178,.4)!important;color:#fff9e9!important}
    .ll-legend-quiz-theme .ll-btn.danger{border-color:rgba(183,135,255,.35)!important;background:rgba(38,22,67,.52)!important}
    @keyframes llLegendQuizRays{to{transform:rotate(1turn)}}
    @keyframes llLegendQuizGlow{0%,100%{opacity:.58;transform:translateY(0) scale(.94)}50%{opacity:1;transform:translateY(-7px) scale(1.06)}}
    @media(prefers-reduced-motion:reduce){.ll-legend-quiz-theme .ll-panel:before,.ll-legend-quiz-theme .ll-panel:after{animation:none}}
   `;
   document.head.appendChild(style);
}
function bannerHtml(event){
  const quiz=event.quiz||{},done=event.status==='completed',progress=event.status==='accepted'&&quiz.queue?`${num(quiz.index)}/${WORD_COUNT} soru · ${num(quiz.correct)} doğru`:'';
  const reward=event.reward?`${event.reward.label}${event.reward.position?` · ${event.reward.position}`:''}`:'';
  if(event.status==='skipped'||event.matchCommitted)return '';
  const actions=event.status==='offered'
    ?`<button class="ll-btn ll-legend-accept" onclick="llLegendAccept()">Fırsatı Değerlendir · 12 Kelime</button><button class="ll-btn" onclick="llLegendSkip()">Geç</button>`
    :event.status==='accepted'
      ?`<button class="ll-btn ll-legend-accept" onclick="llLegendResume()">Özel Sınava Devam Et</button>`
      :event.status==='reward-pending'
        ?`<button class="ll-btn ll-legend-accept" onclick="llLegendResume()">Ödül Mevkisini Seç</button>`
        :done?`<button class="ll-btn ll-legend-accept" onclick="llLegendContinueNormalQuiz()">Normal 15 Kelimelik Sınava Geç</button>`:'';
  return `<div class="ll-legend-banner" data-legend-call><div class="ll-legend-tagrow"><span class="ll-legend-badge">Sezonluk Özel</span><span class="ll-legend-rare">${esc(event.reason)} · ${progress||reward||'Sadece bu maça özel'}</span></div><div class="ll-legend-title"><span class="ll-legend-flame">🔥</span>Efsaneni Çağır</div><div class="ll-legend-sub"><b>12 özel kelime</b> çöz, ödülünü al; ardından normal <b>15 kelimelik</b> maç sınavına geç. Toplam 27 kelime çözebilirsin.</div><div class="ll-legend-actions">${actions}</div></div>`;
}
function decorateDashboard(){
  const state=stateNow(),fixture=fixtureNow(),root=typeof globalThis.llArea==='function'?llArea():null;if(!state||!fixture||!root)return;
  showLeaguePlan(root,state,fixture);
  showEuropePlan(root,state,fixture);
  ensureSystem(state);let event=eventByKey(state,fixtureKey(state,fixture));if(!event)event=maybeCreateEvent(state,fixture);if(!event){if(typeof globalThis.llSave==='function')llSave();return;}
  if(root.querySelector('[data-legend-call]'))return;
  const html=bannerHtml(event);if(!html)return;
  const next=root.querySelector('.ll-next-match'),card=next?.closest('.ll-card');if(next)next.insertAdjacentHTML('beforebegin',html);else if(card)card.insertAdjacentHTML('beforeend',html);else root.querySelector('.ll-panel')?.insertAdjacentHTML('beforeend',html);
  const banner=root.querySelector('[data-legend-call]');if(banner&&!banner.querySelector('.ll-legend-banner-embers')){const embers=document.createElement('div');embers.className='ll-legend-banner-embers';embers.setAttribute('aria-hidden','true');banner.prepend(embers);setTimeout(spawnBannerEmbers,20);}
  if(typeof globalThis.llSave==='function')llSave();
}
function markSpecialWordUsed(ref,state){if(!ref||!state)return;const used=new Set(ref.cycleStart?[]:(state.usedWords||[]));used.add(ref.id);state.usedWords=[...used];}
function recordSpecialWordShown(ref,state,quiz){
    if(!ref||!state||!quiz)return;
    if(typeof globalThis.llRecordQuizWordShown==='function')globalThis.llRecordQuizWordShown(ref,null,quiz,'legend');
  }
function quizWordHtml(event){
  const q=event.quiz;if(!q||q.index>=q.queue.length){finishSpecialQuiz(event);return;}
  const ref=q.queue[q.index],words=typeof globalThis.loadUserWords==='function'?loadUserWords():[],word=words.find(w=>w.id===ref.id);if(!word){q.index++;save();renderSpecialQuiz(event);return;}
  recordSpecialWordShown(ref,stateNow(),q);
  const question=ref.askTrToEn?String(word.tr||'').split(',')[0].trim():word.en,answer=ref.askTrToEn?word.en:word.tr;
  let example='';if(word.example){if(ref.askTrToEn&&typeof globalThis.llMaskAnswerInExample==='function')example=llMaskAnswerInExample(word.example,word.en);else example=word.example;}
  const exampleHtml=example&&typeof globalThis.llExampleSentenceHtml==='function'?llExampleSentenceHtml(word,example,`legend-${q.index}-${word.id}`):'',questionHtml=ref.askTrToEn?esc(question):`<div class="pronounce-line"><span>${typeof globalThis.llEnglishWordHtml==='function'?llEnglishWordHtml(word,question):esc(question)}</span>${typeof globalThis.llPronounceButton==='function'?llPronounceButton(word.en):''}</div>`,answerHtml=ref.askTrToEn?`<div class="pronounce-line"><span>${typeof globalThis.llEnglishWordHtml==='function'?llEnglishWordHtml(word,answer):esc(answer)}</span>${typeof globalThis.llPronounceButton==='function'?llPronounceButton(word.en):''}</div>`:esc(answer),fullExampleHtml=q.revealed&&typeof globalThis.llFullExampleSentenceHtml==='function'?llFullExampleSentenceHtml(word):'',pct=(q.index/WORD_COUNT)*100;
  llArea().innerHTML=`<div class="ll-shell ll-quiz-card"><div class="ll-panel"><div class="ll-topbar"><div><div class="ll-title">Efsaneni <em>Çağır</em></div><div class="ll-muted">Özel sınav · ${q.index+1}/${WORD_COUNT} · Her doğru normal maç AP’si kazandırır · ardından 15 kelimelik normal sınav</div></div><div class="ll-stars">Doğru: ${q.correct}/${WORD_COUNT}</div></div><div class="ll-progress"><div style="width:${pct}%"></div></div><div class="ll-question" onclick="llLegendReveal()"><div><div class="ll-position">${ref.askTrToEn?'TÜRKÇE → İNGİLİZCE':'İNGİLİZCE → TÜRKÇE'}</div><div class="ll-question-word">${questionHtml}</div>${exampleHtml}${q.revealed?`<div class="ll-answer">${answerHtml}${fullExampleHtml}</div>`:'<div class="ll-muted" style="margin-top:25px">Cevabı açmak için karta tıkla</div>'}</div></div><div class="ll-quiz-actions" style="${q.revealed?'':'opacity:.35;pointer-events:none'}"><button type="button" class="ll-btn danger" data-quiz-answer="unknown" onclick="llLegendRate(false)">✗ Bilmiyorum</button><button type="button" class="ll-btn primary" data-quiz-answer="known" onclick="llLegendRate(true)">✓ Bildim</button></div><button class="ll-btn" style="width:100%;margin-top:10px" onclick="llLegendFinishEarly()">Burada Bırak · Şu anki ${q.correct} doğru üzerinden sonucu al</button></div></div>`;
  llArea().querySelector('.ll-shell.ll-quiz-card')?.classList.add('ll-legend-quiz-theme');
  try{if(typeof globalThis.markNewWordFrame==='function')markNewWordFrame(word,llArea().querySelector('.ll-question'));}catch{}
}
function save(){if(typeof globalThis.llSave==='function')llSave();}
function startSpecialQuiz(event){
  if(!event)return;
  if(event.quiz?.queue?.length===WORD_COUNT){event.status='accepted';save();renderSpecialQuiz(event);return;}
  const queue=typeof globalThis.llPickMiniDueWords==='function'?llPickMiniDueWords(WORD_COUNT):[];
  if(queue.length<WORD_COUNT){alert(`Efsaneni Çağır için ${WORD_COUNT} gecikmiş kelime gerekiyor. Mevcut: ${queue.length}. Fırsat tüketilmedi.`);event.status='offered';return;}
  event.status='accepted';event.acceptedAt=new Date().toISOString();event.quiz={queue,index:0,correct:0,revealed:false,recoveredWords:0,recoveryBonus:0,completed:false,shown:0};save();renderSpecialQuiz(event);
}
function renderSpecialQuiz(event){if(!event)return;if(event.quiz?.completed){renderOutcome(event);return;}quizWordHtml(event);}
function rateSpecial(correct){
  const state=stateNow(),event=currentEvent(state),q=event?.quiz;if(!state||!event||!q||!q.revealed||q.completed||q.answerBusy)return;
  const answerIndex=num(q.index),ref=q.queue?.[answerIndex];if(!ref)return;
  q.answerBusy=true;if(correct)q.correct=num(q.correct)+1;q.index=answerIndex+1;q.shown=num(q.shown)+1;q.revealed=false;
  try{globalThis.llRecordSeasonVocabularyAnswer?.({correct:!!correct,fixture:fixtureNow(),quiz:q,answerIndex,eventType:'legend'});}catch(error){try{globalThis.llQuizDiagnostic?.('legend_season_vocabulary_error',{question:answerIndex+1,wordId:ref.id||null,correct:!!correct,message:String(error?.message||error)});}catch{}}
  try{
    if(typeof globalThis.llPersistQuizWordRating==='function')llPersistQuizWordRating(ref,q,!!correct,{markUsed:false,source:'legend'});
  }catch(error){try{globalThis.llQuizDiagnostic?.('legend_quiz_answer_error',{question:answerIndex+1,wordId:ref.id||null,correct:!!correct,message:String(error?.message||error)});}catch{}}
  try{markSpecialWordUsed(ref,state);}catch(error){try{globalThis.llQuizDiagnostic?.('legend_quiz_cycle_error',{question:answerIndex+1,wordId:ref.id||null,message:String(error?.message||error)});}catch{}}
  q.answerBusy=false;
  try{save();}catch(error){try{globalThis.llQuizDiagnostic?.('legend_quiz_save_error',{question:answerIndex+1,message:String(error?.message||error)});}catch{}}
  if(q.index>=q.queue.length)finishSpecialQuiz(event);else renderSpecialQuiz(event);
}
function specialApPerWord(){try{return typeof globalThis.llQuizApPerWord==='function'?num(llQuizApPerWord(),5):5;}catch{return 5;}}
function finishSpecialQuiz(event){
  const state=stateNow(),q=event?.quiz;if(!state||!event||!q||q.completed)return;
  q.completed=true;q.totalAnswered=q.index;const perWord=specialApPerWord(),baseAp=num(q.correct)*perWord,recoveryAp=num(q.recoveryBonus),ap=baseAp+recoveryAp;state.ap=num(state.ap)+ap;q.apPerWord=perWord;q.baseApEarned=baseAp;q.recoveryApEarned=recoveryAp;q.apEarned=ap;
  const outcome=outcomeForCorrect(q.correct);event.reward={type:outcome.kind,amount:outcome.amount,label:outcome.rewardTitle,position:null,applied:false};event.status=outcome.kind==='diceMax'?'reward-pending':'completed';event.completedAt=new Date().toISOString();
  if(state.achievementStats){state.achievementStats.words=num(state.achievementStats.words)+num(q.correct);state.achievementStats.corrections=num(state.achievementStats.corrections)+num(q.recoveredWords);}
  save();renderOutcome(event);
}
function spawnParticles(){
  if(typeof document==='undefined')return;const host=document.querySelector('.ll-legend-particles'),event=currentEvent(),outcome=outcomeForCorrect(event?.quiz?.correct||0);if(!host||outcome===OUTCOMES.fail)return;
  const count=outcome.kind==='virtualGoal'?34:outcome.kind==='diceMax'&&outcome.amount===3?28:22,colors=['#ff5a36','#ff7a22','#ffd15c','#e8c870'];for(let i=0;i<count;i++){const p=document.createElement('i'),side=(Math.random()-.5)*2,up=92+Math.random()*176;p.style.setProperty('--x',(50+(Math.random()-.5)*38)+'%');p.style.setProperty('--y',(72+Math.random()*18)+'%');p.style.setProperty('--dx',(side*(68+Math.random()*128))+'px');p.style.setProperty('--dy',(-up)+'px');p.style.setProperty('--size',(3+Math.random()*5).toFixed(1)+'px');p.style.setProperty('--ember',colors[i%colors.length]);p.style.setProperty('--duration',(1.8+Math.random()*1.8).toFixed(2)+'s');p.style.setProperty('--delay',(-Math.random()*3.4).toFixed(2)+'s');host.appendChild(p);}
}
function spawnBannerEmbers(){
  if(typeof document==='undefined')return;document.querySelectorAll('.ll-legend-banner-embers').forEach(host=>{if(host.dataset.embersReady==='1')return;host.dataset.embersReady='1';for(let i=0;i<20;i++){const p=document.createElement('i');p.style.setProperty('--x',(3+Math.random()*94)+'%');p.style.setProperty('--dx',((Math.random()-.5)*110)+'px');p.style.setProperty('--dy',(-(115+Math.random()*105))+'px');p.style.setProperty('--size',(2.5+Math.random()*3.5).toFixed(1)+'px');p.style.setProperty('--duration',(1.6+Math.random()*1.8).toFixed(2)+'s');p.style.setProperty('--delay',(-Math.random()*3.1).toFixed(2)+'s');host.appendChild(p);}});
}
function renderOutcome(event){
  const q=event.quiz,outcome=outcomeForCorrect(q.correct),needsChoice=outcome.kind==='diceMax'&&!event.reward?.position,glow=outcome.kind==='virtualGoal'?'rgba(232,200,112,.45)':outcome.kind==='reroll'?'rgba(76,175,125,.30)':'rgba(124,58,237,.30)',continueHtml=needsChoice?`<div class="ll-legend-choice"><div class="ll-card-title">Ödülü Uygulayacağın Mevkiyi Seç</div><div class="ll-squad">${positions().map(pos=>`<button class="ll-team-option" onclick="llLegendChooseDiceBoost('${esc(pos)}')"><div class="ll-team-name">${positionIcon(pos)} ${esc(pos)}</div><div class="ll-range">Üst sınır +${outcome.amount} · sadece bu maç</div></button>`).join('')}</div></div>`:`<div class="ll-legend-choice"><button class="ll-btn ll-legend-accept" onclick="llLegendContinueNormalQuiz()">Normal 15 Kelimelik Sınava Geç</button></div>`;
  llArea().innerHTML=`<div class="ll-shell ll-quiz-card"><div class="ll-legend-cine" style="--legend-glow:${glow}"><div class="ll-legend-particles"></div><div class="ll-legend-score">SONUÇ &nbsp;<b>${q.correct} / ${WORD_COUNT}</b>&nbsp; DOĞRU</div><div class="ll-legend-cine-icon">${outcome.icon}</div><div class="ll-legend-cine-title">${esc(outcome.title)}</div><div class="ll-legend-quote">“${esc(outcome.quote)}”</div><div class="ll-legend-reward"><span>${outcome.kind==='reroll'?'🔁':outcome.kind==='virtualGoal'?'🎖️':outcome.kind==='diceMax'?'📈':'📚'}</span><div><b>${esc(outcome.rewardTitle)}</b>${esc(outcome.rewardDesc)}</div></div><div class="ll-legend-tier-note">+${q.apEarned} AP işlendi${q.recoveryApEarned?` · bunun +${q.recoveryApEarned} AP’si hata geri kazanımı`:''}. Bu özel sınavdan sonra normal 15 kelimelik maç sınavı ayrıca oynanacak.</div>${continueHtml}</div></div>`;
  setTimeout(spawnParticles,20);
}
function chooseDiceBoost(position){
  const state=stateNow(),event=currentEvent(state);if(!event||event.reward?.type!=='diceMax'||!positions().includes(position))return;
  event.reward.position=position;event.status='completed';save();continueNormalQuiz();
}
function continueNormalQuiz(){
  const state=stateNow(),fixture=fixtureNow(),event=currentEvent(state,fixture);if(!state||!fixture||!event||event.status!=='completed')return;
  event.normalQuizStartedAt=new Date().toISOString();save();
  if(typeof globalThis.llStartMatchPreparation==='function')llStartMatchPreparation();
}
function skipEvent(){const event=currentEvent();if(!event||event.status!=='offered')return;if(!confirm(event.europeSlot?'Bu Avrupa maçının Efsane fırsatını geçmek istiyor musun?':'Bu maçtaki Efsaneni Çağır fırsatını geçmek istiyor musun? Bu sezonluk fırsatlardan biri yanmış sayılacak.'))return;event.status='skipped';event.skippedAt=new Date().toISOString();save();if(typeof globalThis.llRenderDashboard==='function')llRenderDashboard();}
function finishEarly(){const event=currentEvent(),q=event?.quiz;if(!q||q.completed)return;if(!confirm(`${q.index} soru gördün ve ${q.correct} doğru yaptın. Sınavı şimdi bitirip bu doğru sayısına göre ödülü almak istiyor musun?`))return;finishSpecialQuiz(event);}

function eventForMatch(match){const state=stateNow(),fixture=match?.fixture;if(!state||!fixture)return null;const event=eventByKey(state,fixtureKey(state,fixture));return event?.status==='completed'?event:null;}
function attachRewardToMatch(match){
  const event=eventForMatch(match);if(!event||!match||event.matchCommitted)return;
  const previous=match.legendCall?.key===event.key?match.legendCall:null;
  match.legendCall={...(previous||{}),key:event.key,correct:num(event.quiz?.correct),reward:{...event.reward},reason:event.reason};
  if(event.reward?.type==='reroll'&&!match.legendCall.rerollAttached){match.baseRerolls=num(match.baseRerolls)+1;match.rerolls=num(match.rerolls)+1;match.legendCall.rerollAttached=true;}
}
function decorateMatch(){
  const match=globalThis.lexLeague?.match,root=typeof globalThis.llArea==='function'?llArea():null;if(!match?.legendCall||!root||root.querySelector('[data-legend-match]'))return;
  const r=match.legendCall.reward||{},team=typeof globalThis.llTeamState==='function'?llTeamState(match.player):null,baseRange=typeof globalThis.llRange==='function'&&team?llRange(team.stars):null;
  const detail=r.type==='diceMax'?`${r.position} zar üst sınırı +${r.amount}${baseRange?` · ${baseRange[0]}–${baseRange[1]} → ${baseRange[0]}–${baseRange[1]+num(r.amount)}`:''}`:r.type==='reroll'?'1 ek reroll hakkı':r.type==='virtualGoal'?'+1 engellenemez sanal gol · tüm kartlardan sonra skora eklenir':'Özel ödül yok';
  const html=`<div class="ll-legend-match-badge" data-legend-match><b>🔥 Efsaneni Çağır · ${num(match.legendCall.correct)}/${WORD_COUNT}</b><br>${esc(detail)}</div>`;const notice=root.querySelector('.ll-notice');if(notice)notice.insertAdjacentHTML('afterend',html);else root.querySelector('.ll-panel')?.insertAdjacentHTML('afterbegin',html);
}
function applyVirtualGoal(result,aName,bName){
  const match=globalThis.lexLeague?.match,event=match?.legendCall;if(!result||!event||event.reward?.type!=='virtualGoal'||result.__legendGoalApplied)return result;
  let side=null;if(aName===match.player)side='a';else if(bName===match.player)side='b';if(!side)return result;
  if(side==='a')result.scoreA=num(result.scoreA)+1;else result.scoreB=num(result.scoreB)+1;
  if(!Array.isArray(result.events))result.events=[];if(!Array.isArray(result.eventScores))result.eventScores=[];
  result.events.push(`${match.player}: Efsaneni Çağır → tüm kart etkilerinden sonra engellenemez +1 sanal gol doğrudan skora eklendi.`);result.eventScores.push({scoreA:num(result.scoreA),scoreB:num(result.scoreB)});result.__legendGoalApplied=true;return result;
}
function addCareerMemory(state,match,event){
  if(!state||!match||!event||event.reward?.type!=='virtualGoal'||num(event.quiz?.correct)!==WORD_COUNT)return null;
  const result=match.resolution;if(!result)return null;let won=num(result.scoreA)>num(result.scoreB);
  const official=[...(state.results||[])].reverse().find(r=>r?.userMatch&&num(r.season)===num(event.season)&&r.home===event.home&&r.away===event.away&&(r.roundLabel||'')===(event.roundLabel||''));if(official?.knockoutWinner)won=official.knockoutWinner===match.player;
  if(!won)return null;
  const memoryKey=`legend-memory|${event.key}`;if(state.careerMemories.some(item=>item.key===memoryKey))return state.careerMemories.find(item=>item.key===memoryKey);
  const score=`${num(result.scoreA)}-${num(result.scoreB)}`,memory={key:memoryKey,season:event.season,week:event.week,team:match.player,opponent:match.opponent,competition:event.competition,roundLabel:event.roundLabel,reason:event.reason,score,correct:WORD_COUNT,title:'Efsaneni Çağır · Kusursuz Gece',at:new Date().toISOString()};state.careerMemories.push(memory);
  let profile=null;try{profile=typeof globalThis.llManagerProfile==='function'?llManagerProfile(state):state.managerProfile;}catch{profile=state.managerProfile;}if(!profile||typeof profile!=='object'){state.managerProfile={reputation:50};profile=state.managerProfile;}
  if(!Array.isArray(profile.reputationEvents))profile.reputationEvents=[];const repKey=`legend-reputation|${event.key}`;
  if(!profile.reputationEvents.some(item=>item.key===repKey)){
    const before=clamp(profile.reputation||50,0,100),after=clamp(before+1,0,100),delta=after-before;profile.reputation=after;if(!profile.legendCallReputationBySeason||typeof profile.legendCallReputationBySeason!=='object')profile.legendCallReputationBySeason={};profile.legendCallReputationBySeason[String(event.season)]=num(profile.legendCallReputationBySeason[String(event.season)])+Math.max(0,delta);profile.reputationEvents.push({key:repKey,season:event.season,before,delta,after,label:'Efsaneni Çağır · 12/12 ve maç galibiyeti',team:match.player,at:new Date().toISOString()});memory.reputationDelta=delta;memory.reputationBefore=before;memory.reputationAfter=after;
  }
  return memory;
}
function injectMemoryNotice(memory){if(!memory||typeof document==='undefined')return;const root=typeof globalThis.llArea==='function'?llArea():null,panel=root?.querySelector('.ll-panel');if(!panel||panel.querySelector('[data-legend-memory-notice]'))return;const html=`<div class="ll-notice" data-legend-memory-notice style="margin-top:13px;border-color:rgba(232,200,112,.55)"><b>🏅 Kariyer Anısı kaydedildi:</b> ${esc(memory.team)} ${esc(memory.score)} ${esc(memory.opponent)} · 12/12 Efsaneni Çağır${num(memory.reputationDelta)>0?` · Menajer itibarı +${num(memory.reputationDelta)}`:' · İtibar zaten maksimum seviyede'}.</div>`;const actions=panel.querySelector('div[style*="justify-content:center"]');if(actions)actions.insertAdjacentHTML('beforebegin',html);else panel.insertAdjacentHTML('beforeend',html);}
function memoriesHtml(state){const memories=[...(state?.careerMemories||[])].sort((a,b)=>num(b.season)-num(a.season)||num(b.week)-num(a.week)).slice(0,12);if(!memories.length)return '';return `<div class="ll-card ll-legend-memory-card" data-legend-memories><div class="ll-card-title">🔥 Kariyer Anıları · Efsaneni Çağır</div><div class="ll-legend-memory-list">${memories.map(m=>`<div class="ll-legend-memory"><b>S${num(m.season)} · ${esc(m.team)} ${esc(m.score)} ${esc(m.opponent)}</b><span>${esc(m.roundLabel||m.reason||m.competition)} · 12/12</span><small>${num(m.reputationDelta)>0?`+${num(m.reputationDelta)} kalıcı menajer itibarı`:'Kusursuz özel sınav ve maç galibiyeti'}</small></div>`).join('')}</div></div>`;}
function decorateProfile(tab){const state=stateNow(),root=typeof globalThis.llArea==='function'?llArea():null;if(!state||!root||root.querySelector('[data-legend-memories]')||!['overview','trophies',undefined].includes(tab))return;const html=memoriesHtml(state);if(html)root.querySelector('.ll-panel')?.insertAdjacentHTML('beforeend',html);}
function decorateNormalQuiz(){const state=stateNow(),q=globalThis.lexLeague?.quiz,root=typeof globalThis.llArea==='function'?llArea():null;if(!state||!q?.legendCallKey||!root||root.querySelector('[data-legend-sequence]'))return;const panel=root.querySelector('.ll-panel');if(panel)panel.insertAdjacentHTML('afterbegin','<div class="ll-legend-sequence" data-legend-sequence><b>🔥 Efsaneni Çağır tamamlandı.</b> Şimdi normal 15 kelimelik maç sınavındasın. Özel maç ödülün zar düellosunda otomatik uygulanacak.</div>');}

function wrap(name,builder,flag='__legendCall'){
  const base=globalThis[name];if(typeof base!=='function'||base[flag])return false;const wrapped=builder(base);wrapped[flag]=true;wrapped[`${flag}Base`]=base;globalThis[name]=wrapped;return true;
}
function install(){
  injectStyles();
  wrap('llV2RepairState',base=>function(state){const result=base.apply(this,arguments);if(result)ensureSystem(result);return result;});
  wrap('llRenderDashboard',base=>function(){const result=base.apply(this,arguments);decorateDashboard();return result;});
  wrap('llStartMatchPreparation',base=>function(){
    const state=stateNow(),fixture=fixtureNow(),event=currentEvent(state,fixture);
    if(event?.status==='offered'){document.querySelector('[data-legend-call]')?.scrollIntoView?.({behavior:'smooth',block:'center'});return;}
    if(event?.status==='accepted'&&!event.quiz?.completed){renderSpecialQuiz(event);return;}
    const result=base.apply(this,arguments);if(globalThis.lexLeague?.quiz&&event?.status==='completed'){lexLeague.quiz.legendCallKey=event.key;lexLeague.quiz.pressConferenceResolved=true;lexLeague.quiz.pressConferenceOffered=true;if(typeof globalThis.llRenderLeagueQuiz==='function')llRenderLeagueQuiz();}return result;
  });
  wrap('llRenderLeagueQuiz',base=>function(){const result=base.apply(this,arguments);decorateNormalQuiz();return result;});
  wrap('llBeginMatch',base=>function(){const result=base.apply(this,arguments);if(globalThis.lexLeague?.match){attachRewardToMatch(lexLeague.match);if(typeof globalThis.llRenderMatch==='function')llRenderMatch();}return result;});
  wrap('llRollValue',base=>function(teamName,position){
    const match=globalThis.lexLeague?.match,reward=match?.legendCall?.reward,boost=match&&teamName===match.player&&reward?.type==='diceMax'&&reward.position===position?num(reward.amount):0;if(!boost||typeof globalThis.llRandomInt!=='function')return base.apply(this,arguments);
    const randomBase=globalThis.llRandomInt;let extended=false;globalThis.llRandomInt=function(min,max){if(!extended){extended=true;return randomBase(min,num(max)+boost);}return randomBase(min,max);};try{return base.apply(this,arguments);}finally{globalThis.llRandomInt=randomBase;}
  });
  wrap('llResolveBattle',base=>function(aName,bName){return applyVirtualGoal(base.apply(this,arguments),aName,bName);});
  wrap('llRenderMatch',base=>function(){const result=base.apply(this,arguments);decorateMatch();return result;});
  wrap('llCommitCurrentMatch',base=>function(){const state=stateNow(),match=globalThis.lexLeague?.match,event=eventForMatch(match),already=event?.matchCommitted;const result=base.apply(this,arguments);if(state&&match&&event&&!already&&match.committed){event.matchCommitted=true;event.matchCommittedAt=new Date().toISOString();const memory=addCareerMemory(state,match,event);save();injectMemoryNotice(memory);}return result;});
  wrap('llRenderManagerProfile',base=>function(tab){const result=base.apply(this,arguments);decorateProfile(tab);return result;});
  const state=stateNow();if(state)ensureSystem(state);
}

globalThis.llLegendAccept=function(){const state=stateNow(),fixture=fixtureNow();let event=currentEvent(state,fixture);if(!event)event=maybeCreateEvent(state,fixture);if(event?.status==='offered')startSpecialQuiz(event);};
globalThis.llLegendSkip=skipEvent;
globalThis.llLegendResume=function(){const event=currentEvent();if(event)renderSpecialQuiz(event);};
globalThis.llLegendReveal=function(){const event=currentEvent(),q=event?.quiz;if(!q||q.completed)return;q.revealed=true;save();renderSpecialQuiz(event);};
globalThis.llLegendRate=rateSpecial;
globalThis.llLegendFinishEarly=finishEarly;
globalThis.llLegendChooseDiceBoost=chooseDiceBoost;
globalThis.llLegendContinueNormalQuiz=continueNormalQuiz;
globalThis.llLegendCallTestApi={VERSION,WORD_COUNT,MAX_SEASON_EVENTS,fixtureKey,outcomeForCorrect,ensureSystem,eligibleMatch,maybeCreateEvent,applyVirtualGoal,attachRewardToMatch,addCareerMemory,stableRoll,positions,finishSpecialQuiz,startSpecialQuiz};

install();
})();
