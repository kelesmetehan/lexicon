/* Competition Badge Dice v3: one-season, club-owned, competition-specific title rewards. */
(()=>{
  const LL_BADGE_POSITIONS=['Kaleci','Orta Saha','Forvet'];
  const LL_BADGE_EURO_TYPES=['ucl','uel','uecl'];
  const LL_BADGE_LABELS={league:'Lig Şampiyonluğu',cup:'Yerel Kupa',ucl:'Sampiyonlar Ligi',uel:'Avrupa Ligi',uecl:'Konferans Ligi'};
  const llBadgeText=key=>LL_BADGE_LABELS[key]||key||'Yarisma';
  function llBadgeEnsure(state){
    if(!state)return [];
    if(!Array.isArray(state.competitionDiceBadges))state.competitionDiceBadges=[];
    /* v2 migration: title badges are a club reward, never a manager reward.
       Recover the winning club for old saves before filtering expired items. */
    state.competitionDiceBadges.forEach(badge=>{
      if(!badge||badge.ownerTeam)return;
      const history=Array.isArray(state.managerProfile?.history)?state.managerProfile.history:[];
      const transfer=[...history].reverse().find(item=>item?.to===state.playerTeam&&Number(item?.season)>=Number(badge.awardedSeason||0));
      const summaryOwner=Number(state.lastSeasonSummary?.season)===Number(badge.awardedSeason)
        ?state.lastSeasonSummary?.playerTeam:null;
      badge.ownerTeam=badge.awardedTeam||summaryOwner||transfer?.from||state.playerTeam||null;
      badge.ownerMigrated=true;
    });
    state.competitionDiceBadges=state.competitionDiceBadges.filter(badge=>badge&&Number(badge.activeSeason||0)>=Number(state.season||1));
    return state.competitionDiceBadges;
  }
  function llBadgeKey(season,competition,team){return `${Number(season)||0}:${competition}:${team||''}`;}
  function llBadgeAward(state,competition){
    if(!state||!['league','cup',...LL_BADGE_EURO_TYPES].includes(competition))return null;
    const ownerTeam=state.playerTeam||'';
    const badges=llBadgeEnsure(state),key=llBadgeKey(state.season,competition,ownerTeam);
    if(badges.some(badge=>badge.key===key))return null;
    const badge={key,ownerTeam,sourceCompetition:competition,targetCompetition:competition,scope:LL_BADGE_EURO_TYPES.includes(competition)?'europe':'exact',role:null,awardedSeason:Number(state.season||1),activeSeason:Number(state.season||1)+1,homeOnly:true};
    badges.push(badge);state.competitionDiceBadges=badges;return badge;
  }
  /* A European trophy follows its winning club into whichever UEFA tier the
     club actually enters the following season. Resolve from current season
     state on every read: other season-start modules can finalize qualification
     after this module's season-transition hook has run. */
  function llBadgeTarget(state,badge){
    if(badge?.scope!=='europe')return badge?.sourceCompetition||badge?.targetCompetition||null;
    const current=state?.europe?.type;
    return LL_BADGE_EURO_TYPES.includes(current)?current:null;
  }
  function llBadgeCurrentFixture(){return lexLeague?.match?.fixture||llPlayerFixture?.()||null;}
  function llBadgeForFixture(state,fixture,position){
    if(!state||!fixture||!LL_BADGE_POSITIONS.includes(position))return null;
    const competition=fixture.competition||'league';
    return llBadgeEnsure(state).find(badge=>badge.ownerTeam===state.playerTeam&&Number(badge.activeSeason)===Number(state.season)&&badge.role===position&&llBadgeTarget(state,badge)===competition)||null;
  }
  function llBadgeIsActive(teamName,position){
    const state=lexLeague?.state,match=lexLeague?.match,fixture=llBadgeCurrentFixture();
    return !!(state&&match&&teamName===state.playerTeam&&match.playerHome&&llBadgeForFixture(state,fixture,position));
  }
  function llBadgeNormalRange(teamName,position){
    const team=llTeamState(teamName);
    const stars=typeof llDieProgressionStar==='function'?llDieProgressionStar(team,position):(team?.stars||1);
    return llRange(stars);
  }
  function llBadgeRange(teamName,position){
    const normal=llBadgeNormalRange(teamName,position);
    return llBadgeIsActive(teamName,position)?[normal[0],Math.max(normal[1],7)]:normal;
  }
  function llBadgeCompetitionForNextSeason(state,badge){
    return llBadgeTarget(state,badge)||badge.sourceCompetition;
  }
  function llBadgePrepareNewSeason(state){
    llBadgeEnsure(state).forEach(badge=>{
      if(badge.ownerTeam===state.playerTeam&&Number(badge.activeSeason)===Number(state.season))badge.targetCompetition=llBadgeCompetitionForNextSeason(state,badge);
    });
  }
  function llBadgePending(state){return llBadgeEnsure(state).filter(badge=>{
    if(badge.ownerTeam!==state.playerTeam||Number(badge.activeSeason)!==Number(state.season)||LL_BADGE_POSITIONS.includes(badge.role))return false;
    /* A European-title badge may follow its owner into a different European
       competition, but it is not selectable in a season with no Europe. */
    return badge.scope!=='europe'||LL_BADGE_EURO_TYPES.includes(state.europe?.type);
  });}
  function llBadgeSelectionHtml(badge){
    const target=llBadgeText(llBadgeTarget(lexLeague?.state,badge)||badge.targetCompetition);
    return `<div class="ll-card-title">\uD83C\uDFC5 Rozetli Zar \u00d6d\u00fcl\u00fc</div><div class="ll-sub" style="margin:8px 0 14px"><b>${llEscape(target)}</b> zaferi i\u00e7in bir rol se\u00e7. Bu rol, Sezon ${Number(badge.activeSeason)} boyunca yaln\u0131zca ${llEscape(target)} i\u00e7 saha ma\u00e7lar\u0131nda normal tavan\u0131 yerine <b>7</b> atabilir.</div><div class="ll-save-grid">${LL_BADGE_POSITIONS.map(position=>`<button class="ll-team-option" onclick="llChooseCompetitionBadgeRole('${llEscape(badge.key)}','${llEscape(position)}')"><b>${LL_POSITION_ICONS[position]} ${llEscape(position)}</b><div class="ll-range">Rozetli aral\u0131k: normal taban \u2192 7</div></button>`).join('')}</div>`;
  }
  window.llChooseCompetitionBadgeRole=function(key,position){
    const state=lexLeague?.state,badge=llBadgeEnsure(state).find(item=>item.key===key&&item.ownerTeam===state?.playerTeam);
    if(!badge||!LL_BADGE_POSITIONS.includes(position))return;
    badge.role=position;badge.selectedAt=new Date().toISOString();
    if(typeof llSave==='function')llSave();
    if(typeof llCloseModal==='function')llCloseModal();
    if(typeof llRenderDashboard==='function')llRenderDashboard();
  };
  function llBadgePromptSelection(){
    const state=lexLeague?.state,pending=llBadgePending(state)[0];
    if(!pending||typeof llShowModal!=='function'||document.getElementById('ll-modal'))return;
    llShowModal(llBadgeSelectionHtml(pending));
  }
  function llBadgeAwardNotice(badge){
    if(!badge)return;
    const state=lexLeague?.state;
    state.badgeAwardNotice=`${badge.ownerTeam} · ${llBadgeText(badge.sourceCompetition)} zaferi: sonraki sezon Rozetli Zar Odulu hazir.`;
    if(typeof llSave==='function')llSave();
  }
  const llBadgeRollValueBase=llRollValue;
  llRollValue=function(teamName,position){
    const team=llTeamState(teamName),range=llBadgeRange(teamName,position),locked=team?.lockedDice?.[position];
    let value;
    if(Number.isFinite(locked)){delete team.lockedDice[position];value=locked;}
    else if(range[1]!==llRange(team?.stars||1)[1])value=llRandomInt(range[0],range[1]);
    else return llBadgeRollValueBase(teamName,position);
    const bonus=Number(team?.nextMatchBonuses?.[position]||0);
    if(bonus){delete team.nextMatchBonuses[position];value+=bonus;}
    const card=llCard(llActiveCardId(teamName,position));
    if(llBaseName(card)==='Y\u0131ld\u0131z Oyuncu'&&team.stars>=3)value=Math.max(4,value);
    return value;
  };
  const llBadgeMakeDiceBase=llMakeDice;
  llMakeDice=function(teamName,plusPos=null){
    const dice=llBadgeMakeDiceBase(teamName,plusPos);
    dice.forEach(die=>{die.badgeActive=llBadgeIsActive(teamName,die.position);});
    return dice;
  };
  const llBadgeDieRowBase=llDieRow;
  llDieRow=function(die,...args){
    let html=llBadgeDieRowBase(die,...args);
    if(!die?.badgeActive)return html;
    html=html.replace('class="ll-die ',`class="ll-die ll-badge-die ${Number(die.value)===7?'ll-badge-seven':''} `);
    html=html.replace('<div class="ll-die-card">',`<div class="ll-die-card"><span class="ll-badge-mark">\uD83C\uDFC5 Rozetli: ${llBadgeNormalRange(lexLeague.state.playerTeam,die.position)[0]}-7</span><br>`);
    return html;
  };
  const llBadgeRenderMatchBase=llRenderMatch;
  llRenderMatch=function(){
    llBadgeRenderMatchBase();
    const state=lexLeague?.state,match=lexLeague?.match,fixture=llBadgeCurrentFixture();
    if(!state||!match||!fixture||!match.playerHome)return;
    const badges=LL_BADGE_POSITIONS.map(position=>({position,badge:llBadgeForFixture(state,fixture,position)})).filter(item=>item.badge);
    if(!badges.length)return;
    const host=llArea()?.querySelector('.ll-next-match');if(!host||host.querySelector('[data-competition-badge]'))return;
    const text=badges.map(item=>`${LL_POSITION_ICONS[item.position]} ${item.position}: ${llBadgeNormalRange(state.playerTeam,item.position)[0]}-7`).join(' \u00b7 ');
    host.insertAdjacentHTML('afterend',`<div class="ll-competition-badge" data-competition-badge>\uD83C\uDFC5 <b>${llEscape(llBadgeText(fixture.competition||'league'))} Rozeti aktif</b> \u00b7 ${llEscape(text)} \u00b7 7 geldiginde cyan zar</div>`);
  };
  const llBadgeFinishCupRoundBase=llV2FinishCupRound;
  llV2FinishCupRound=function(winner){
    const before=lexLeague?.state?.cup?.winner||null;
    const result=llBadgeFinishCupRoundBase(winner),state=lexLeague?.state;
    if(!before&&state?.cup?.winner===state.playerTeam)llBadgeAwardNotice(llBadgeAward(state,'cup'));
    return result;
  };
  const llBadgeFinishEuropeRoundBase=llV2FinishEuropeRound;
  llV2FinishEuropeRound=function(winner){
    const before=lexLeague?.state?.europe?.winner||null;
    const result=llBadgeFinishEuropeRoundBase(winner),state=lexLeague?.state,type=state?.europe?.type;
    if(!before&&state?.europe?.phase==='winner'&&state.europe.winner===state.playerTeam&&LL_BADGE_EURO_TYPES.includes(type))llBadgeAwardNotice(llBadgeAward(state,type));
    return result;
  };
  const llBadgeFinalizeSeasonBase=llV2FinalizeSeason;
  llV2FinalizeSeason=function(...args){
    const result=llBadgeFinalizeSeasonBase(...args),state=lexLeague?.state,summary=state?.lastSeasonSummary;
    const champion=summary?.countrySummaries?.[state.playerCountry]?.groupChampions?.includes(state.playerTeam)?state.playerTeam:summary?.playerLeague==="tier3"?summary?.tier3Rows?.[0]?.team:summary?.tier1Rows?.[0]?.team||summary?.superRows?.[0]?.team;
    if(champion&&champion===state.playerTeam)llBadgeAwardNotice(llBadgeAward(state,'league'));
    return result;
  };
  const llBadgeStartNextSeasonBase=llStartNextSeason;
  llStartNextSeason=function(...args){
    const result=llBadgeStartNextSeasonBase(...args),state=lexLeague?.state;
    if(state){llBadgePrepareNewSeason(state);if(typeof llSave==='function')llSave();}
    return result;
  };
  function llBadgeRenderDashboardPanel(){
    const state=lexLeague?.state,root=typeof llArea==='function'?llArea():null;
    if(!state||!root||root.querySelector('[data-competition-badge-dashboard]'))return;
    const badges=llBadgeEnsure(state).filter(badge=>
      badge.ownerTeam===state.playerTeam&&Number(badge.activeSeason)===Number(state.season));
    if(!badges.length)return;
    const rows=badges.map(badge=>{
      const target=llBadgeTarget(state,badge);
      const role=LL_BADGE_POSITIONS.includes(badge.role)?badge.role:null;
      const active=!!target;
      const scopeText=badge.scope==='europe'&&target&&target!==badge.sourceCompetition
        ?`${llBadgeText(badge.sourceCompetition)} zaferi → ${llBadgeText(target)}`
        :llBadgeText(badge.sourceCompetition);
      const status=!active?'Bu sezon Avrupa kupası yok · pasif':!role?'Zar rolü seçilecek'
        :`${LL_POSITION_ICONS[role]} ${role} zarı: ${llBadgeNormalRange(state.playerTeam,role)[0]}-7`;
      return `<div class="ll-badge-dashboard-item"><b>${llEscape(scopeText)}</b><span>${llEscape(status)}</span><small>${active?`${llEscape(llBadgeText(target))} · yalnızca iç saha maçları`:'Bir sonraki sezona devretmez'}</small></div>`;
    }).join('');
    const html=`<div class="ll-competition-badge ll-badge-dashboard" data-competition-badge-dashboard><b>🏅 Sezonluk Rozetli Zar</b><div class="ll-badge-dashboard-grid">${rows}</div><div class="ll-muted">Rozetler yalnızca şampiyon olan kulüpte, kazanıldıktan sonraki tek sezonda geçerlidir. Lig ve yerel kupa rozetleri kendi turnuvalarında; UEFA rozetleri sonraki sezon katılınan UEFA turnuvasında kullanılır.</div></div>`;
    const anchor=root.querySelector('.ll-topbar')||root.querySelector('.ll-panel');
    if(anchor)anchor.insertAdjacentHTML('afterend',html);
  }
  function llBadgeRenderDashboardRanges(){
    const state=lexLeague?.state,fixture=llBadgeCurrentFixture(),root=typeof llArea==='function'?llArea():null;
    if(!state||!fixture||!root)return;
    const team=llTeamState(state.playerTeam),home=fixture.home===state.playerTeam;
    const slots=typeof root.querySelectorAll==='function'?[...root.querySelectorAll('.ll-squad .ll-slot')]:[];
    slots.forEach((slot,index)=>{
      const position=LL_BADGE_POSITIONS[index],die=slot.querySelector('.ll-die-mini');
      if(!position||!die)return;
      const badge=home?llBadgeForFixture(state,fixture,position):null;
      const normal=llBadgeNormalRange(state.playerTeam,position);
      die.classList.toggle('ll-badge-range',!!badge);
      die.textContent=badge?`${normal[0]}-7`:`${normal[0]}-${normal[1]}`;
      slot.querySelector('[data-badge-dashboard-label]')?.remove();
      if(badge)slot.insertAdjacentHTML('beforeend',`<div class="ll-badge-dashboard-label" data-badge-dashboard-label>\uD83C\uDFC5 ${llEscape(llBadgeText(fixture.competition||'league'))} rozeti · ${normal[0]}-7</div>`);
    });
  }
  const llBadgeRenderDashboardBase=llRenderDashboard;
  llRenderDashboard=function(){llBadgeRenderDashboardBase();llBadgeRenderDashboardPanel();llBadgeRenderDashboardRanges();setTimeout(llBadgePromptSelection,0);};
  function llBadgeInjectCss(){
    if(document.getElementById('ll-competition-badge-style'))return;
    const style=document.createElement('style');style.id='ll-competition-badge-style';style.textContent=`
      .ll-competition-badge{margin:12px 0 0;padding:10px 13px;border:1px solid rgba(34,211,238,.72);border-radius:10px;background:linear-gradient(90deg,rgba(8,47,73,.82),rgba(8,145,178,.14));color:#baf6ff;font-size:12px;line-height:1.5}.ll-badge-mark{display:inline-block;margin-bottom:3px;color:#67e8f9;font-size:10px;font-weight:800;letter-spacing:.04em}.ll-die.ll-badge-seven,.ll-die-mini.ll-badge-range{background:#22d3ee!important;color:#082f49!important;border-color:#a5f3fc!important;box-shadow:0 0 0 3px rgba(34,211,238,.22),0 0 22px rgba(34,211,238,.42)}.ll-badge-dashboard-label{margin:7px 0 0;padding:5px 6px;border-radius:6px;background:rgba(8,145,178,.16);border:1px solid rgba(34,211,238,.4);color:#a5f3fc;font-size:9px;font-weight:800;line-height:1.3;text-align:center}.ll-badge-dashboard{margin:12px 0 16px}.ll-badge-dashboard-grid{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}.ll-badge-dashboard-item{display:flex;flex-direction:column;gap:3px;min-width:190px;flex:1;padding:10px;border:1px solid rgba(34,211,238,.3);border-radius:8px;background:rgba(8,47,73,.35)}.ll-badge-dashboard-item b{color:#a5f3fc}.ll-badge-dashboard-item small{color:#9bd4e1}
    `;document.head.appendChild(style);
  }
  llBadgeInjectCss();
})();
