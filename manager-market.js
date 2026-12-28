/* Technical director job offers and club-switching flow. */
const LL_MANAGER_WIN_RATE=55,LL_MANAGER_MARKET_VERSION=5;
function llManagerHash(value){let h=2166136261;for(const ch of String(value)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function llManagerProfile(state){if(!state.managerProfile||typeof state.managerProfile!=='object')state.managerProfile={reputation:50,failedPrimaryStreak:0,lastEvaluatedSeason:0,currentTeam:state.playerTeam,history:[]};const p=state.managerProfile;p.reputation=Math.max(0,Math.min(100,Number(p.reputation)||50));p.failedPrimaryStreak=Math.max(0,Number(p.failedPrimaryStreak)||0);p.lastEvaluatedSeason=Math.max(0,Number(p.lastEvaluatedSeason)||0);if(!Array.isArray(p.history))p.history=[];if(!p.currentTeam)p.currentTeam=state.playerTeam;return p;}
function llManagerSeasonRow(summary,team){const superIndex=(summary?.superRows||[]).findIndex(row=>row.team===team);if(superIndex>=0)return {row:summary.superRows[superIndex],league:'super',position:superIndex+1};const firstIndex=(summary?.firstRows||[]).findIndex(row=>row.team===team);return firstIndex>=0?{row:summary.firstRows[firstIndex],league:'first',position:firstIndex+1}:{row:null,league:null,position:0};}
function llManagerNextLeague(summary,team){if((summary?.promoted||[]).includes(team))return 'super';if((summary?.relegated||[]).includes(team))return 'first';return llManagerSeasonRow(summary,team).league||'first';}
function llManagerNextTeams(summary,league){const superSet=new Set((summary?.superRows||[]).map(row=>row.team)),firstSet=new Set((summary?.firstRows||[]).map(row=>row.team));(summary?.relegated||[]).forEach(team=>{superSet.delete(team);firstSet.add(team);});(summary?.promoted||[]).forEach(team=>{firstSet.delete(team);superSet.add(team);});return [...(league==='super'?superSet:firstSet)];}
function llManagerProjectedTarget(state,summary,team){
  const league=llManagerNextLeague(summary,team),stars=llV2TeamStarsInState(state,team);
  let options;
  if(league==='first'&&(summary?.relegated||[]).includes(team)){
    options=stars>=4?
      [{type:'champion',label:'TFF 1. Lig şampiyonu olarak geri dön'},{type:'direct_promote',label:'İlk 2’ye girerek doğrudan geri yüksel'}]:
      stars===3?
        [{type:'direct_promote',label:'İlk 2’ye girerek doğrudan geri yüksel'},{type:'promote',label:'Süper Lig’e yeniden yüksel'}]:
        stars===2?
          [{type:'playoff',label:'Play-Off bileti al'},{type:'league_position',value:8,label:'Ligi ilk 8 içinde bitir'}]:
          [{type:'league_position',value:10,label:'Ligi ilk 10 içinde bitir'},{type:'league_position',value:12,label:'Ligi ilk 12 içinde bitir'}];
  }else options=llV2TeamTargetOptions(league==='tier3'?'first':league,stars);
  const peers=llManagerNextTeams(summary,league).filter(name=>llV2TeamStarsInState(state,name)===stars).sort((a,b)=>a.localeCompare(b,'tr')),index=Math.max(0,peers.indexOf(team));
  return options[index%options.length]||options[0]||{label:'Sezon hedefi belirlenecek'};
}
function llManagerEuropeLabel(summary,team){const q=summary?.qualifications||{};if((q.ucl||[]).includes(team))return '\u015eampiyonlar Ligi';if((q.uel||[]).includes(team))return 'Avrupa Ligi';if((q.uecl||[]).includes(team))return 'Konferans Ligi';return 'Avrupa bileti yok';}
function llManagerPerformance(state,summary){const from=summary.playerTeam||state.playerTeam;summary.playerTeam=from;const seasonInfo=llManagerSeasonRow(summary,from),row=seasonInfo.row||{},winRate=row.P?Math.round((Number(row.W||0)/Number(row.P))*1000)/10:0,goalResults=state.seasonGoals?.results||[],primary=goalResults.find(goal=>goal.id==='club_primary'),primaryAchieved=primary?!!primary.achieved:!!state.teamSeasonTargets?.results?.[from]?.achieved,cupFinal=llV2CupMaxRoundReached(state,from)>=llCupRounds().length-1,europeTrophy=(state.trophies||[]).some(item=>Number(item.season)===Number(summary.season)&&/UEFA/i.test(item.name||'')),europeStage=state.europe?.tie?.stage,europeSuccess=europeTrophy||['sf','final'].includes(europeStage),superChampion=seasonInfo.league==='super'&&seasonInfo.position===1,superRelegated=seasonInfo.league==='super'&&(summary.relegated||[]).includes(from),promoted=[...summary.promoted||[],...summary.promoted3||[]].includes(from);return {from,league:seasonInfo.league,position:seasonInfo.position,row,winRate,primaryAchieved,goalsDone:goalResults.filter(goal=>goal.achieved).length,goalsTotal:goalResults.length,cupFinal,europeTrophy,europeSuccess,superChampion,superRelegated,promoted};}
function llManagerEvaluate(state,summary,performance){const profile=llManagerProfile(state);if(profile.lastEvaluatedSeason===Number(summary.season))return profile;profile.failedPrimaryStreak=performance.primaryAchieved?0:profile.failedPrimaryStreak+1;let delta=performance.primaryAchieved?8:-10;if(performance.winRate>=55)delta+=6;if(performance.winRate>=65)delta+=4;if(performance.superChampion)delta+=12;if(performance.cupFinal)delta+=8;if(performance.europeSuccess)delta+=15;if(performance.promoted)delta+=4;if(performance.superRelegated)delta-=20;profile.reputation=Math.max(0,Math.min(100,profile.reputation+delta));profile.lastEvaluatedSeason=Number(summary.season);profile.lastSeasonDelta=delta;profile.lastSeasonWinRate=performance.winRate;profile.lastPrimaryAchieved=performance.primaryAchieved;return profile;}
function llManagerStablePick(pool,seed,preferHighest=false){if(!pool.length)return null;const ordered=[...pool].sort((a,b)=>(preferHighest?b.stars-a.stars:0)||llManagerHash(a.team+'|'+seed)-llManagerHash(b.team+'|'+seed)||a.team.localeCompare(b.team,'tr'));return ordered[0]||null;}
function llManagerOffer(state,summary,team,kind){const current=llManagerSeasonRow(summary,team),nextLeague=llManagerNextLeague(summary,team),target=llManagerProjectedTarget(state,summary,team),promoted=(summary.promoted||[]).includes(team),relegated=(summary.relegated||[]).includes(team),movement=promoted?'S\u00fcper Lig\u2019e y\u00fckseldi':relegated?'TFF 1. Lig\u2019e d\u00fc\u015ft\u00fc':'Liginde kald\u0131';return {team,kind,stars:llV2TeamStarsInState(state,team),lastLeague:current.league,lastLeagueLabel:llLeagueLabel(current.league||nextLeague),position:current.position,nextLeague,nextLeagueLabel:llLeagueLabel(nextLeague),movement,targetLabel:target.label,europe:llManagerEuropeLabel(summary,team)};}
function llManagerBuildOffers(state,summary,performance,profile,fired){const currentStars=llV2TeamStarsInState(state,performance.from),promotionStarCap=performance.league==='first'&&performance.promoted,all=[...(summary.superRows||[]),...(summary.firstRows||[])].map(row=>row.team).filter((team,index,list)=>team!==performance.from&&list.indexOf(team)===index).map(team=>({team,stars:llV2TeamStarsInState(state,team),nextLeague:llManagerNextLeague(summary,team)})),eligible=promotionStarCap?all.filter(item=>item.stars<=currentStars):all,chosen=[],used=new Set(),seed=Number(summary.season)+'|'+performance.from;const add=(candidate,kind)=>{if(candidate&&!used.has(candidate.team)){used.add(candidate.team);chosen.push(llManagerOffer(state,summary,candidate.team,kind));}};const progression=!promotionStarCap&&!fired&&performance.winRate>=55&&performance.primaryAchieved&&currentStars<6,prestige=!promotionStarCap&&!fired&&(performance.superChampion||performance.cupFinal||performance.europeSuccess)&&profile.reputation>=55;if(prestige){const cap=performance.europeTrophy?6:Math.min(6,currentStars+2),pool=eligible.filter(item=>item.nextLeague==='super'&&item.stars>currentStars&&item.stars<=cap);add(llManagerStablePick(pool,seed+'|prestige',true),'prestige');}if(progression){const pool=eligible.filter(item=>item.stars===currentStars+1&&!used.has(item.team));add(llManagerStablePick(pool,seed+'|progress',false),'progress');}let safe=eligible.filter(item=>item.stars<=currentStars&&!used.has(item.team));if(fired) safe.sort((a,b)=>(a.nextLeague==='first'?0:1)-(b.nextLeague==='first'?0:1)||Math.abs(currentStars-a.stars)-Math.abs(currentStars-b.stars)||llManagerHash(a.team+seed)-llManagerHash(b.team+seed));else safe.sort((a,b)=>Math.abs(currentStars-a.stars)-Math.abs(currentStars-b.stars)||llManagerHash(a.team+seed)-llManagerHash(b.team+seed));for(const candidate of safe){if(chosen.length>=3)break;add(candidate,'safe');}if(chosen.length<3){for(const candidate of eligible.filter(item=>!used.has(item.team)).sort((a,b)=>a.stars-b.stars||llManagerHash(a.team+seed)-llManagerHash(b.team+seed))){if(chosen.length>=3)break;add(candidate,'safe');}}return {offers:chosen.slice(0,3),progression,prestige,promotionStarCap};}
function llEnsureManagerMarket(state=lexLeague.state){if(!state||!state.seasonEnded||state.careerEnded||!state.lastSeasonSummary)return null;const summary=state.lastSeasonSummary;if(state.managerMarket?.status==='chosen'&&Number(state.managerMarket.season)===Number(summary.season))return state.managerMarket;if([LL_MANAGER_MARKET_VERSION,LL_MANAGER_MARKET_VERSION+1].includes(Number(state.managerMarket?.version))&&Number(state.managerMarket.season)===Number(summary.season))return state.managerMarket;if(!summary.playerTeam)summary.playerTeam=state.playerTeam;const performance=llManagerPerformance(state,summary),profile=llManagerEvaluate(state,summary,performance),fired=performance.superRelegated||profile.failedPrimaryStreak>=2,fireReason=performance.superRelegated?'S\u00fcper Lig\u2019den d\u00fc\u015ft\u00fc\u011f\u00fcn i\u00e7in y\u00f6netim g\u00f6revine son verdi.':fired?'Ana y\u00f6netim hedefi \u00fcst \u00fcste iki sezon ba\u015far\u0131s\u0131z oldu.':'',built=llManagerBuildOffers(state,summary,performance,profile,fired);state.managerMarket={version:LL_MANAGER_MARKET_VERSION,season:Number(summary.season),fromTeam:performance.from,fromStars:llV2TeamStarsInState(state,performance.from),starUpgradeRefundPreview:llV2StarUpgradeRefundPreview(state,performance.from),winRate:performance.winRate,primaryAchieved:performance.primaryAchieved,goalsDone:performance.goalsDone,goalsTotal:performance.goalsTotal,progressionEligible:built.progression,prestigeEligible:built.prestige,promotionStarCap:built.promotionStarCap,fired,fireReason,canStay:!fired,offers:built.offers,status:'pending',selectedTeam:null,createdAt:new Date().toISOString()};llV2ArchiveSeason(state,summary);llSave();return state.managerMarket;}
function llManagerKindLabel(kind){if(kind==='fallen-giant')return 'KURTARMA PROJESİ';return kind==='prestige'?'PREST\u0130J TEKL\u0130F\u0130':kind==='progress'?'\u0130LERLEME TEKL\u0130F\u0130':kind==='stay'?'MEVCUT KUL\u00dcP':'G\u00dcVENL\u0130 TEKL\u0130F';}
function llManagerOfferHtml(offer,canChoose=true){return `<div class="ll-offer" style="border-color:${offer.kind==='prestige'?'rgba(234,179,8,.75)':offer.kind==='progress'?'rgba(45,212,191,.55)':'rgba(255,255,255,.12)'}"><div class="ll-rarity">${llManagerKindLabel(offer.kind)}</div><div style="display:flex;align-items:center;gap:10px;margin:9px 0"><div style="width:45px">${llTeamLogo(offer.team,'match')}</div><div><div class="ll-team-name">${llEscape(offer.team)}</div><div class="ll-stars">${llStars(offer.stars)}</div></div></div><div class="ll-sub"><b>Son sezon:</b> ${llEscape(offer.lastLeagueLabel)} \u00b7 ${offer.position||'\u2014'}. s\u0131ra \u00b7 ${llEscape(offer.movement)}<br><b>Gelecek sezon:</b> ${llEscape(offer.nextLeagueLabel)}<br><b>Y\u00f6netim hedefi:</b> ${llEscape(offer.targetLabel)}<br><b>Avrupa:</b> ${llEscape(offer.europe)}</div>${canChoose?`<button class="ll-btn ${offer.kind==='prestige'?'gold':'primary'}" style="width:100%;margin-top:13px" onclick="llChooseManagerOffer('${llEscape(offer.team)}')">${offer.kind==='stay'?'Tak\u0131mda Kal':'Teklifi Kabul Et'}</button>`:''}</div>`;}
function llRenderManagerMarket(tableKey='super'){const state=lexLeague.state,market=llEnsureManagerMarket(state);if(!market){llRenderSeasonEnd();return;}if(market.status!=='pending'){llRenderSeasonEnd();return;}const special=globalThis.llFallenGiants?.offers(state,market)||[],summary=state.lastSeasonSummary,key=tableKey==='first'?'first':'super',profile=llManagerProfile(state),stay=market.canStay?llManagerOffer(state,summary,market.fromTeam,'stay'):null,condition=market.progressionEligible?'%55 e\u015fi\u011fi ve ana hedef tamamland\u0131; +1 y\u0131ld\u0131zl\u0131 teklif havuzu a\u00e7\u0131ld\u0131.':`+1 y\u0131ld\u0131zl\u0131 teklif i\u00e7in lig galibiyet oran\u0131 en az %55 ve ana hedef ba\u015far\u0131l\u0131 olmal\u0131. Mevcut: %${market.winRate}.`;llSetWide(true);llArea().innerHTML=`<div class="ll-shell"><div class="ll-panel"><div class="ll-topbar"><div><div class="ll-title">Teknik Direkt\u00f6r <em>Teklifleri</em></div><div class="ll-muted">Sezon ${market.season} sonras\u0131 \u00b7 AP ve LP seninle, tak\u0131m g\u00fcc\u00fc ve kartlar kul\u00fcpte kal\u0131r \u00b7 Y\u0131ld\u0131z yat\u0131r\u0131m\u0131n\u0131n yar\u0131s\u0131 ayr\u0131l\u0131kta iade edilir</div></div><button class="ll-btn" onclick="llRenderSeasonEnd()">\u2190 Sezon Sonu</button></div><div class="ll-metrics"><div class="ll-metric"><strong>%${market.winRate}</strong><span>Lig Galibiyet Oran\u0131</span></div><div class="ll-metric"><strong>${market.primaryAchieved?'\u2713':'\u2715'}</strong><span>Ana Hedef</span></div><div class="ll-metric"><strong>${profile.reputation}/100</strong><span>\u0130tibar</span></div><div class="ll-metric"><strong>${market.fired?'KOVULDU':'DEVAM'}</strong><span>Y\u00f6netim Karar\u0131</span></div></div>${market.fired?`<div class="ll-notice" style="border-color:rgba(244,63,94,.65);margin-bottom:14px"><b>\u26d4 Tak\u0131mda kalamazs\u0131n:</b> ${llEscape(market.fireReason)}</div>`:`<div class="ll-notice" style="margin-bottom:14px"><b>Teklif \u00f6l\u00e7\u00fct\u00fc:</b> ${llEscape(condition)} Y\u00fckselmek tek ba\u015f\u0131na prestij teklifi olu\u015fturmaz.</div>`}${market.starUpgradeRefundPreview?.refundLp?`<div class="ll-notice" style="margin-bottom:14px;border-color:rgba(250,204,21,.48)"><b>\u2b50 Y\u0131ld\u0131z yat\u0131r\u0131m\u0131 iadesi:</b> ${market.fromTeam} tak\u0131m\u0131nda y\u0131ld\u0131z art\u0131\u015f\u0131na harcad\u0131\u011f\u0131n ${market.starUpgradeRefundPreview.refundableSpentLp} LP'nin yar\u0131s\u0131 olan <b>${market.starUpgradeRefundPreview.refundLp} LP</b>, ba\u015fka bir tak\u0131ma ge\u00e7ersen kasana eklenir. Tak\u0131mda kal\u0131rsan yat\u0131r\u0131m a\u00e7\u0131k kal\u0131r.</div>`:''}${globalThis.llFallenGiants?.section(special)||''}<div class="ll-card-title" style="margin:15px 0 10px">Karar\u0131n</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:12px">${stay?llManagerOfferHtml(stay):''}${market.offers.filter(o=>!special.some(x=>x.team===o.team)).map(offer=>llManagerOfferHtml(offer)).join('')}</div><div class="ll-card" style="margin-top:18px"><div class="ll-card-title">Sezon Sonu Puan Durumu</div><div class="ll-actions" style="margin-bottom:12px"><button class="ll-btn ${key==='super'?'primary':''}" onclick="llRenderManagerMarket('super')">S\u00fcper Lig</button><button class="ll-btn ${key==='first'?'primary':''}" onclick="llRenderManagerMarket('first')">TFF 1. Lig</button></div>${llV2ArchivedTableHtml(summary,key)}</div></div></div>`;}
const llManagerRenderStarCapBase=llRenderManagerMarket;
llRenderManagerMarket=function(tableKey='super'){
  llManagerRenderStarCapBase(tableKey);
  const market=lexLeague.state?.managerMarket;if(!market?.promotionStarCap||market.status!=='pending')return;
  const notices=[...llArea().querySelectorAll('.ll-notice')],notice=notices.find(node=>node.textContent.includes('Teklif ölçütü:'));
  if(notice)notice.innerHTML='<b>Teklif ölçütü:</b> TFF 1. Lig\u2019den yükseldiğin için mevcut kulübünün '+market.fromStars+'★ seviyesi tavan kabul edilir; daha güçlü takım önerilmez.';
};

function llChooseManagerOffer(teamName){
  const state=lexLeague.state,market=llEnsureManagerMarket(state);if(!market||market.status!=='pending')return;const staying=teamName===market.fromTeam,offer=globalThis.llFallenGiants?.offers(state,market).find(item=>item.team===teamName)||market.offers.find(item=>item.team===teamName);if((staying&&!market.canStay)||(!staying&&!offer))return;const target=staying?llManagerOffer(state,state.lastSeasonSummary,teamName,'stay'):offer,fromTeam=market.fromTeam,refundPreview=llV2StarUpgradeRefundPreview(state,fromTeam),refundText=!staying&&refundPreview.refundLp?` Ayrılık nedeniyle ${refundPreview.refundableSpentLp} LP yıldız yatırımının yarısı olan ${refundPreview.refundLp} LP iade edilecek.`:'';
  if(!confirm(staying?`${teamName} takımında kalmak istiyor musun? Yıldız yatırımı iade edilmez ve kulüpte açık kalır.`:`${teamName} teklifini kabul etmek istiyor musun? Takım ${target.stars} yıldız ve mevcut kartlarıyla devralınacak.${refundText}`))return;
  const refund=staying?{refundableSpentLp:refundPreview.refundableSpentLp,refundLp:0,settled:false}:llV2SettleStarUpgradeRefund(state,fromTeam,teamName);
  globalThis.llManagerSigningPending=true;
  market.status='chosen';market.selectedTeam=teamName;market.switched=!staying;market.selectedKind=target.kind;market.chosenAt=new Date().toISOString();market.starUpgradeRefundLp=refund.refundLp||0;market.starUpgradeRefundSpentLp=refund.refundableSpentLp||0;const profile=llManagerProfile(state);profile.history.push({season:market.season,from:market.fromTeam,to:teamName,kind:target.kind,fired:market.fired,winRate:market.winRate,reputation:profile.reputation,starUpgradeRefundLp:market.starUpgradeRefundLp});profile.currentTeam=teamName;state.lastSeasonSummary.nextManagerTeam=teamName;state.playerTeam=teamName;state.pendingManagerSigning={team:teamName,fromTeam:fromTeam,season:Number(state.season),marketSeason:Number(market.season),selectedAt:market.chosenAt,staying:staying,kind:target.kind};const giant=globalThis.llFallenGiants?.contract(state,target);if(giant)state.pendingManagerSigning.giant=giant;llManagerTransitionTrace(state,'TEAM_SELECTED',{team:teamName,fromTeam:fromTeam,season:Number(state.season),staying:staying});llSave();llRenderSeasonEnd();requestAnimationFrame(()=>llShowManagerSigning({...target,starUpgradeRefundLp:market.starUpgradeRefundLp},staying,fromTeam));
}
function llManagerFixArchivePlayer(html,entry){if(!entry?.playerTeam||typeof document==='undefined')return html;const template=document.createElement('template');template.innerHTML=html;[...template.content.querySelectorAll('tbody tr')].forEach(row=>{row.classList.remove('player');if((row.cells?.[1]?.textContent||'').includes(entry.playerTeam))row.classList.add('player');});return template.innerHTML;}
const llManagerRepairBase=llV2RepairState;
llV2RepairState=function(state){state=llManagerRepairBase(state);if(state)llManagerProfile(state);return state;};
const llManagerArchiveTableBase=llV2ArchivedTableHtml;
llV2ArchivedTableHtml=function(entry,key){return llManagerFixArchivePlayer(llManagerArchiveTableBase(entry,key),entry);};
const llManagerFinalizeBase=llV2FinalizeSeason;
llV2FinalizeSeason=function(playoffWinner){const state=lexLeague.state,fromTeam=state.playerTeam;llManagerFinalizeBase(playoffWinner);const summary=state.lastSeasonSummary;if(!summary)return;if(!summary.playerTeam)summary.playerTeam=fromTeam;llV2ArchiveSeason(state,summary);if(state.careerEnded){llSave();return;}state.managerMarket=null;llEnsureManagerMarket(state);llSave();llRenderSeasonEnd();};
const llManagerSeasonEndBase=llRenderSeasonEnd;
llRenderSeasonEnd=function(){llManagerSeasonEndBase();const state=lexLeague.state;if(!state||state.careerEnded||!state.seasonEnded)return;const market=llEnsureManagerMarket(state);if(!market)return;const title=llArea().querySelector('.quiz-start-title'),nextButton=llArea().querySelector('button[onclick="llStartNextSeason()"]');if(market.status==='pending'){llArea().querySelector('.ll-transfer-banner')?.remove();if(title)title.insertAdjacentHTML('afterend',`<div class="ll-notice" style="margin:14px 0;border-color:${market.fired?'rgba(244,63,94,.65)':'rgba(45,212,191,.45)'}"><b>${market.fired?'\u26d4 Y\u00f6netim g\u00f6revine son verdi':'\ud83d\udce8 Teknik direkt\u00f6r karar\u0131n bekleniyor'}</b><br>Transfer merkezinden ve yeni sezondan \u00f6nce tak\u0131m\u0131n\u0131 se\u00e7melisin.</div>`);if(nextButton){nextButton.setAttribute('onclick',"llRenderManagerMarket('super')");nextButton.textContent=market.fired?'Kovulma Karar\u0131 ve Teklifler':'Tak\u0131mda Kal veya Teklifleri G\u00f6r';}}else{if(title)title.insertAdjacentHTML('afterend',`<div class="ll-notice" style="margin:14px 0"><b>\u2713 Gelecek sezon:</b> ${llEscape(market.selectedTeam)} \u00b7 ${market.switched?'Yeni kul\u00fcbe ge\u00e7i\u015f onayland\u0131':'Mevcut kul\u00fcpte kal\u0131yorsun'}.${market.starUpgradeRefundLp?`<br><b>Y\u0131ld\u0131z yat\u0131r\u0131m\u0131 iadesi:</b> +${market.starUpgradeRefundLp} LP`:''}</div>`);if(nextButton)nextButton.textContent=`${market.selectedTeam} ile Yeni Sezona Ba\u015fla`;}};
const llManagerStartSeasonBase=llStartNextSeason;
llStartNextSeason=function(){const state=lexLeague.state;if(state?.careerEnded){llManagerStartSeasonBase();return;}const market=state?.seasonEnded?llEnsureManagerMarket(state):null;if(market?.status==='pending'){llRenderManagerMarket('super');return;}const selected=market?.selectedTeam||state?.playerTeam;llManagerStartSeasonBase();if(lexLeague.state){llManagerProfile(lexLeague.state).currentTeam=selected;lexLeague.state.managerMarket=null;llSave();llRenderDashboard();}};
const llManagerShopBase=llRenderShop;
llRenderShop=function(){const state=lexLeague.state,market=state?.seasonEnded?llEnsureManagerMarket(state):null;if(market?.status==='pending'){alert('\u00d6nce gelecek sezon \u00e7al\u0131\u015ft\u0131raca\u011f\u0131n tak\u0131m\u0131 se\u00e7melisin.');llRenderManagerMarket('super');return;}llManagerShopBase();};


/* Technical-director contract presentation after a real club choice. */
function llShowManagerSigning(target,staying,fromTeam){if(!target?.team)return;llCloseManagerSigning();document.body.classList.add('ll-cinematic-open');const detail=staying?`Kulüp yönetimi sözleşmeni yeniledi. ${llEscape(target.nextLeagueLabel)} · Yönetim hedefi: ${llEscape(target.targetLabel)} · ${llEscape(target.europe)}`:`${llEscape(fromTeam)} → ${llEscape(target.team)} · Geçen sezon: ${llEscape(target.lastLeagueLabel)} ${target.position?target.position+'. sıra':'—'} · Yeni sezon: ${llEscape(target.nextLeagueLabel)} · Hedef: ${llEscape(target.targetLabel)} · ${llEscape(target.europe)}${target.starUpgradeRefundLp?` · Yıldız yatırımı iadesi: +${target.starUpgradeRefundLp} LP`:''}`;document.body.insertAdjacentHTML('beforeend',`<div id="ll-manager-signing" class="ll-signing-cinematic ${staying?'stay':'elite'}" role="dialog" aria-modal="true" aria-label="${staying?'Sözleşme yenileme':'Yeni teknik direktör imzası'}"><div class="ll-pack-particles"></div><button class="ll-pack-skip" type="button" onclick="llSkipManagerSigningAnimation()">Animasyonu Geç</button><div class="ll-signing-stage"><div class="ll-signing-kicker">${staying?'Mevcut kulüp · Yeni sözleşme':'Teknik direktörlük anlaşması'}</div><div class="ll-signing-crest">${llTeamLogo(target.team,'match')}</div><div class="ll-signing-team"><h2>${llEscape(target.team)}</h2><p>TEKNİK DİREKTÖR · ${llStars(target.stars)}</p></div><div class="ll-signing-stamp">${staying?'SÖZLEŞME YENİLENDİ':'İMZALANDI'}</div><div class="ll-signing-detail">${detail}</div><div class="ll-signing-actions"><button class="ll-btn ${staying?'primary':'gold'}" type="button" onclick="llCompleteManagerSigning()">Yeni Sezona Geç</button></div></div></div>`);const root=document.getElementById('ll-manager-signing');requestAnimationFrame(()=>root?.classList.add('play'));llSpawnCinematicParticles(root,staying?42:74,staying?['#5eead4','#60a5fa','#f8fafc']:['#fde68a','#facc15','#60a5fa']);setTimeout(()=>{if(document.getElementById('ll-manager-signing')&&typeof navigator.vibrate==='function')navigator.vibrate([25,35,55]);},1180);if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)llSkipManagerSigningAnimation();}
function llSkipManagerSigningAnimation(){const root=document.getElementById('ll-manager-signing');if(!root)return;root.querySelectorAll('.ll-signing-crest,.ll-signing-team,.ll-signing-stamp,.ll-signing-detail,.ll-signing-actions').forEach(node=>{node.style.animation='none';node.style.opacity='1';node.style.transform='none';});const skip=root.querySelector('.ll-pack-skip');if(skip)skip.hidden=true;}
function llCloseManagerSigning(){document.getElementById('ll-manager-signing')?.remove();document.body?.classList.remove('ll-cinematic-open');}

/* Keep all full-screen presentations strictly serial.  The base function
   intentionally creates the signing screen on demand; this wrapper also
   reserves the hand-off period before it is inserted into the DOM. */
(()=>{
  const baseShow=llShowManagerSigning,baseClose=llCloseManagerSigning;
  llShowManagerSigning=function(...args){
    const blockers='#ll-achievement-cinematic,#ll-trophy-cinematic,#ll-penalty-shootout,#ll-pack-cinematic,.ll-relegation-cinematic';
    if(document.querySelector(blockers)){
      globalThis.llManagerSigningPending=true;
      window.setTimeout(()=>llShowManagerSigning(...args),220);
      return;
    }
    const result=baseShow(...args);
    globalThis.llManagerSigningPending=false;
    return result;
  };
  llCloseManagerSigning=function(...args){
    const hadSigning=!!document.getElementById('ll-manager-signing');
    const result=baseClose(...args);
    globalThis.llManagerSigningPending=false;
    if(hadSigning)window.setTimeout(()=>{
      if(typeof globalThis.llTryShowQueuedTrophyAnimation==='function'&&globalThis.llTryShowQueuedTrophyAnimation())return;
      if(typeof globalThis.llTryShowQueuedAchievements==='function')globalThis.llTryShowQueuedAchievements();
    },180);
    return result;
  };
})();

/* The signing cinematic used to close back to a season-end screen. On mobile
   this could leave the player on a stale screen with no usable transition
   action. Completing a signature now has one explicit, idempotent path into
   the already-selected club's next season. */
function llManagerTransitionTrace(state,stage,details){
  if(!state)return;
  if(!Array.isArray(state.managerTransitionTrace))state.managerTransitionTrace=[];
  state.managerTransitionTrace.push({at:new Date().toISOString(),stage:String(stage||'UNKNOWN'),details:details||{}});
  if(state.managerTransitionTrace.length>24)state.managerTransitionTrace.splice(0,state.managerTransitionTrace.length-24);
}
function llManagerTransitionFailure(state,message,details){
  const failure={message:String(message||'Bilinmeyen sezon gecisi hatasi'),team:details?.team||state?.pendingManagerSigning?.team||state?.managerMarket?.selectedTeam||null,season:Number(state?.season)||null,at:new Date().toISOString(),details:details||{}};
  globalThis.llLastSeasonTransitionError=failure;
  if(state){state.managerTransitionError=failure;llManagerTransitionTrace(state,'FAILED',failure);}
  if(typeof globalThis.llSave==='function')llSave();
  globalThis.llDiagnosticEvent?.('MANAGER_SIGNING_TRANSITION_FAILED',failure);
  return failure;
}
function llCompleteManagerSigning(){
  if(globalThis.llManagerSeasonTransitioning)return;
  const state=globalThis.lexLeague?.state,market=state?.managerMarket,pending=state?.pendingManagerSigning;
  // A separate manager-job application may have already changed playerTeam and
  // recorded a signed contract, even if a later market re-render reset the UI
  // selection. Recover ONLY with matching season, from/to and career history.
  const recordedTeam=state?.lastSeasonSummary?.nextManagerTeam;
  const signedHistory=Array.isArray(state?.managerProfile?.history)
    ?state.managerProfile.history.slice().reverse().find(entry=>
       Number(entry.season)===Number(state.season)&&
       entry.from===state?.lastSeasonSummary?.playerTeam&&
       entry.to===recordedTeam&&
       ['desired-application','application','stay','progress','prestige','safe'].includes(entry.kind))
    :null;
  const recoveredTeam=recordedTeam&&recordedTeam===state?.playerTeam&&signedHistory?recordedTeam:null;
  const selectedTeam=market?.selectedTeam||pending?.team||recoveredTeam||null;
  globalThis.llDiagnosticEvent?.('MANAGER_SIGNING_TRANSITION_ENTERED',{hasState:!!state,seasonEnded:!!state?.seasonEnded,hasSummary:!!state?.lastSeasonSummary,marketStatus:market?.status||null,selectedTeam:selectedTeam});
  if(!state||!selectedTeam){
    const failure=llManagerTransitionFailure(state,'Imza secimi bulunamadi; yeni sezon baslatilmadi.',{reason:'missing-selected-team'});
    alert('Imza secimi bulunamadi. Kariyerin korunuyor; Hata Kaydini Indir ile raporu gonderebilirsin.');
    return;
  }
  if(!state.lastSeasonSummary){
    llManagerTransitionFailure(state,'Sezon ozeti bulunamadi; yeni sezon takvimi olusturulamadi.',{reason:'missing-season-summary',team:selectedTeam});
    alert('Sezon ozeti bulunamadi. Kariyerin korunuyor; Hata Kaydini Indir ile raporu gonderebilirsin.');
    return;
  }
  globalThis.llManagerSeasonTransitioning=true;
  try{
    const seasonBefore=Number(state.season)||0;
    llManagerTransitionTrace(state,'TRANSITION_PREPARED',{team:selectedTeam,season:seasonBefore,marketStatus:market?.status||null,usedPendingFallback:!market?.selectedTeam&&!!pending?.team});
    if(!state.seasonEnded){
      state.seasonEnded=true;
      llManagerTransitionTrace(state,'SEASON_END_MARKER_RESTORED',{team:selectedTeam,season:seasonBefore});
    }
    if(!state.managerMarket||state.managerMarket.status!=='chosen'){
      state.managerMarket=Object.assign({},state.managerMarket||{},{version:LL_MANAGER_MARKET_VERSION+1,season:Number(state.season),fromTeam:pending?.fromTeam||state.playerTeam,offers:[],status:'chosen',selectedTeam:selectedTeam,chosenAt:pending?.selectedAt||new Date().toISOString()});
      llManagerTransitionTrace(state,'MARKET_SELECTION_RESTORED',{team:selectedTeam,season:seasonBefore});
    }
    state.playerTeam=selectedTeam;
    if(typeof globalThis.llMLCountryForTeam==='function')state.playerCountry=llMLCountryForTeam(state.playerTeam,state)||state.playerCountry;
    if(typeof globalThis.llMLAttachLegacyAliases==='function')llMLAttachLegacyAliases(state);
    state.managerTransitionError=null;
    if(typeof globalThis.llSave==='function')llSave();
    globalThis.llDiagnosticEvent?.('MANAGER_SIGNING_TRANSITION_STARTED',{team:selectedTeam,season:seasonBefore});
    if(typeof globalThis.llStartNextSeason!=='function')throw new Error('Sezon gecis fonksiyonu yuklenemedi.');
    globalThis.llStartNextSeason();
    const nextState=globalThis.lexLeague?.state;
    if(!nextState||nextState.seasonEnded||Number(nextState.season)===seasonBefore)throw new Error('Yeni sezon takvimi olusturulamadi; sezon gecisi tamamlanmadi.');
    delete nextState.pendingManagerSigning;
    nextState.managerTransitionError=null;
    llManagerTransitionTrace(nextState,'COMPLETED',{team:selectedTeam,fromSeason:seasonBefore,toSeason:Number(nextState.season)});
    globalThis.llLastSeasonTransitionError=null;
    if(typeof globalThis.llSave==='function')llSave();
    llCloseManagerSigning();
    globalThis.llDiagnosticEvent?.('MANAGER_SIGNING_TRANSITION_COMPLETED',{team:selectedTeam,season:nextState.season});
  }catch(error){
    console.error('Manager signing season transition failed',error);
    llManagerTransitionFailure(state,String(error?.message||error),{reason:'transition-exception',team:selectedTeam});
    alert('Yeni sezon baslatilamadi. Imza ekrani acik tutuldu ve kariyerin korunuyor. Hata Kaydini Indir ile raporu gonderebilirsin.');
  }finally{
    window.setTimeout(()=>{globalThis.llManagerSeasonTransitioning=false;},400);
  }
}
