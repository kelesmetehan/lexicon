/* Presentation only. Match screens reuse the domestic vocabulary layout.
 * Do not change the fixture, quiz, schedule, rewards or career persistence. */
(function(g){
  'use strict';
  const sync=g.llSyncEuropeMatchTheme;
  if(typeof sync!=='function'||typeof g.llArea!=='function')return;
  const keys=new Set(['ucl','uel','uecl','euro','wc','unl']);
  function competition(fixture,state){
    if(!fixture)return null;
    if(fixture.competition==='national'||fixture.nationalTournament){
      // The historical national theme is EURO for UNL; the campaign is authoritative.
      const campaign=fixture.nationalCampaignYear!=null?state?.nationalCampaigns?.editions?.[fixture.nationalCampaignYear]:null;
      const type=campaign?.type||fixture.nationalType;
      return ['euro','wc','unl'].includes(type)?type:null;
    }
    return keys.has(fixture.competition)?fixture.competition:null;
  }
  g.llSyncEuropeMatchTheme=function(){
    const game=g.lexLeague, area=g.llArea(), shell=area?.querySelector('.ll-shell.ll-quiz-card');
    const question=shell?.querySelector('.ll-question');
    const action=question?.getAttribute('onclick');
    const q=game?.quiz;
    const press=action==='llRevealPressQuiz()'&&!!game?.pressQuiz;
    const normal=action==='llRevealQuiz()'&&!!q&&!q.relativeClause&&!q.gerundInfinitive&&!q.tenseQuiz&&!q.inOnAtQuiz;
    const type=game?.active&&(press||normal)?competition(q?.fixture,game.state):null;
    if(type){
      // Old national shell decoration and match-day classes change the layout
      // and place artwork inside the question. Disable them ONLY for this view.
      shell.removeAttribute('data-ll-national-theme');
      g.llSetEuropeMatchTheme(null);
      document.body.dataset.llMatchPitch=type;
      return;
    }
    delete document.body.dataset.llMatchPitch;
    return sync.apply(this,arguments);
  };
  g.llSyncEuropeMatchTheme();
})(globalThis);
