/*
 * Lexicon League diagnostic trail.
 * This module is deliberately fail-open: a diagnostic failure must never stop
 * a save, match, quiz, render, or normal button handler.
 */
// Aynı kelime, yönü tersine dönse bile son 30 farklı kelime içinde yeniden
// sorulmaz. Bu sayı "tercih" değil, zorunlu soğuma mesafesidir; fallback
// bu korumayı delmez.
const LL_RECENT_QUIZ_WORD_LIMIT=30;
const LL_DIAGNOSTIC_LOG_VERSION=2;
const LL_DIAGNOSTIC_STORAGE_KEY='lexiconLeagueDiagnosticRollingV2';
const LL_DIAGNOSTIC_MAX_EVENTS=1000;
const LL_DIAGNOSTIC_MAX_STORAGE_BYTES=1024*1024;
const LL_DIAGNOSTIC_FLUSH_DELAY=900;
const LL_DIAGNOSTIC_POINTER_TIMEOUT=1100;
const LL_DIAGNOSTIC_HANDLER_TIMEOUT=350;
const LL_DIAGNOSTIC_UI_RESPONSE_TIMEOUT=1150;
const LL_DIAGNOSTIC_BUSY_TIMEOUT=2800;
const LL_DIAGNOSTIC_EVENTS=[];
const LL_DIAGNOSTIC_INTERACTIONS=new Map();
const LL_DIAGNOSTIC_POINTERS=new WeakMap();
let LL_DIAGNOSTIC_NEXT_ID=1;
let LL_DIAGNOSTIC_APPROX_BYTES=0;
let LL_DIAGNOSTIC_DIRTY=false;
let LL_DIAGNOSTIC_FLUSH_TIMER=null;
let LL_DIAGNOSTIC_STORAGE_FAILED=false;
let LL_DIAGNOSTIC_LAST_INTERACTION_ID=null;

function llDiagnosticNow(){return new Date().toISOString();}
function llDiagnosticStorage(){try{return typeof localStorage==='undefined'?null:localStorage;}catch(error){return null;}}
function llDiagnosticBytes(value){
  try{const text=typeof value==='string'?value:JSON.stringify(value);if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(text).length;return unescape(encodeURIComponent(text)).length;}
  catch(error){return 0;}
}
function llDiagnosticCompact(value,depth=0){
  if(value===null||value===undefined||typeof value==='number'||typeof value==='boolean')return value??null;
  if(typeof value==='string')return value.length>1200?value.slice(0,1200)+'...':value;
  if(value instanceof Error)return {name:value.name||'Error',message:String(value.message||value).slice(0,1200),stack:String(value.stack||'').slice(0,1600)};
  if(depth>3)return '[trimmed]';
  if(Array.isArray(value))return value.slice(0,16).map(item=>llDiagnosticCompact(item,depth+1));
  if(typeof value==='object'){
    const output={};Object.keys(value).filter(key=>key!=='__diagBytes').slice(0,24).forEach(key=>{output[String(key).slice(0,80)]=llDiagnosticCompact(value[key],depth+1);});return output;
  }
  return String(value).slice(0,1200);
}
function llDiagnosticLeagueContext(){
  try{if(typeof lexLeague!=='undefined')return lexLeague;}catch(error){}
  return globalThis.lexLeague||null;
}
function llDiagnosticStateSnapshot(){
  try{
    const league=llDiagnosticLeagueContext(),state=league?.state||{},q=league?.quiz||null;
    return {season:Number(state.season)||null,week:Number(state.week)||null,team:state.playerTeam||null,ap:Number(state.ap)||0,lp:Number(state.lp)||0,matchPhase:league?.match?.phase||null,quiz:q?{index:Number(q.index)||0,correct:Number(q.correct)||0,revealed:!!q.revealed,answerBusy:!!q.answerBusy,committed:!!q.committed,wordId:q.queue?.[Number(q.index)||0]?.id||null}:null};
  }catch(error){return {snapshotError:String(error?.message||error)};}
}
function llDiagnosticScreen(){
  try{
    const league=llDiagnosticLeagueContext();if(league?.quiz)return 'league_quiz';if(league?.match)return 'match';
    const area=typeof document==='undefined'?null:document.getElementById('flashcard-area');return area?.dataset?.screen||'app';
  }catch(error){return 'unknown';}
}
function llDiagnosticTargetSnapshot(element){
  if(!element)return null;
  try{
    const style=typeof getComputedStyle==='function'?getComputedStyle(element):null;
    return {tag:String(element.tagName||'').toLowerCase()||null,id:element.id||null,className:String(element.className||'').slice(0,180)||null,label:String(element.getAttribute?.('aria-label')||element.dataset?.quizAnswer||element.textContent||'').replace(/\s+/g,' ').trim().slice(0,120)||null,disabled:!!element.disabled,pointerEvents:style?.pointerEvents||element.style?.pointerEvents||null,display:style?.display||element.style?.display||null,visibility:style?.visibility||element.style?.visibility||null,connected:element.isConnected!==false};
  }catch(error){return {targetError:String(error?.message||error)};}
}
function llDiagnosticActionForElement(element){
  if(!element)return null;
  const onclick=String(element.getAttribute?.('onclick')||'');
  if(element.dataset?.quizAnswer)return 'quiz_'+String(element.dataset.quizAnswer);
  if(onclick.includes('llRateLeagueQuiz'))return 'quiz_answer';
  if(onclick.includes('llSkipLeagueQuiz'))return 'quiz_skip';
  if(onclick.includes('llRevealQuiz'))return 'quiz_reveal';
  if(onclick.includes('llStartMatchPreparation'))return 'match_preparation';
  if(onclick.includes('llRollCurrentMatch'))return 'match_roll';
  if(onclick.includes('llUseReroll'))return 'match_reroll_use';
  if(onclick.includes('llSkipRerolls'))return 'match_reroll_skip';
  if(onclick.includes('llFinalizeCurrentMatch'))return 'match_finalize';
  if(onclick.includes('llCommitCurrentMatch'))return 'match_commit';
  if(onclick.includes('llSaveMatch'))return 'match_save';
  if(onclick.includes('llReroll'))return 'match_reroll';
  if(onclick.includes('llDownloadDiagnosticLog'))return 'diagnostic_download';
  if(onclick)return onclick.match(/([A-Za-z0-9_]+)\s*\(/)?.[1]||'inline_action';
  if(element.matches?.('select'))return 'select_change';
  if(element.matches?.('input[type="checkbox"]'))return 'checkbox_change';
  if(element.matches?.('a[href]'))return 'navigation';
  if(element.matches?.('button,[role="button"]'))return 'button';
  return null;
}
function llDiagnosticDiff(before,after){
  const changes=[];const visit=(left,right,path,depth=0)=>{
    if(depth>2||changes.length>=18)return;
    if(left===right)return;
    const leftObject=left&&typeof left==='object',rightObject=right&&typeof right==='object';
    if(leftObject&&rightObject){const keys=new Set([...Object.keys(left),...Object.keys(right)]);keys.forEach(key=>visit(left[key],right[key],path?path+'.'+key:key,depth+1));return;}
    changes.push({field:path,before:llDiagnosticCompact(left),after:llDiagnosticCompact(right)});
  };visit(before,after,'');return changes;
}
function llDiagnosticLevelFor(type,level){if(level)return level;const text=String(type||'').toLowerCase();return text.includes('error')||text.includes('exception')?'ERROR':text.includes('warn')||text.includes('ignored')||text.includes('blocked')||text.includes('timeout')?'WARN':'INFO';}
function llDiagnosticSetBytes(event,bytes){try{Object.defineProperty(event,'__diagBytes',{value:Number(bytes)||0,writable:true,configurable:true,enumerable:false});}catch(error){event.__diagBytes=Number(bytes)||0;}return event;}
function llDiagnosticTrimRuntime(){
  while(LL_DIAGNOSTIC_EVENTS.length>LL_DIAGNOSTIC_MAX_EVENTS||LL_DIAGNOSTIC_APPROX_BYTES>LL_DIAGNOSTIC_MAX_STORAGE_BYTES){const removed=LL_DIAGNOSTIC_EVENTS.shift();LL_DIAGNOSTIC_APPROX_BYTES-=Number(removed?.__diagBytes)||0;}
  LL_DIAGNOSTIC_APPROX_BYTES=Math.max(0,LL_DIAGNOSTIC_APPROX_BYTES);
}
function llDiagnosticScheduleFlush(immediate=false){
  if(LL_DIAGNOSTIC_STORAGE_FAILED)return;
  if(immediate){if(LL_DIAGNOSTIC_FLUSH_TIMER){clearTimeout(LL_DIAGNOSTIC_FLUSH_TIMER);LL_DIAGNOSTIC_FLUSH_TIMER=null;}llDiagnosticFlush();return;}
  if(LL_DIAGNOSTIC_FLUSH_TIMER)return;
  LL_DIAGNOSTIC_FLUSH_TIMER=setTimeout(()=>{LL_DIAGNOSTIC_FLUSH_TIMER=null;llDiagnosticFlush();},LL_DIAGNOSTIC_FLUSH_DELAY);
}
function llDiagnosticFlush(){
  if(!LL_DIAGNOSTIC_DIRTY||LL_DIAGNOSTIC_STORAGE_FAILED)return true;
  try{
    const storage=llDiagnosticStorage();if(!storage)return false;
    let payload={version:LL_DIAGNOSTIC_LOG_VERSION,nextId:LL_DIAGNOSTIC_NEXT_ID,events:LL_DIAGNOSTIC_EVENTS};let encoded=JSON.stringify(payload);
    while(LL_DIAGNOSTIC_EVENTS.length&&llDiagnosticBytes(encoded)>LL_DIAGNOSTIC_MAX_STORAGE_BYTES){const removed=LL_DIAGNOSTIC_EVENTS.shift();LL_DIAGNOSTIC_APPROX_BYTES-=Number(removed?.__diagBytes)||0;payload={version:LL_DIAGNOSTIC_LOG_VERSION,nextId:LL_DIAGNOSTIC_NEXT_ID,events:LL_DIAGNOSTIC_EVENTS};encoded=JSON.stringify(payload);}
    storage.setItem(LL_DIAGNOSTIC_STORAGE_KEY,encoded);LL_DIAGNOSTIC_DIRTY=false;return true;
  }catch(error){LL_DIAGNOSTIC_STORAGE_FAILED=true;return false;}
}
function llDiagnosticLoadRollingLog(){
  try{
    const raw=llDiagnosticStorage()?.getItem(LL_DIAGNOSTIC_STORAGE_KEY);if(!raw)return;
    const parsed=JSON.parse(raw),events=Array.isArray(parsed?.events)?parsed.events:[];
    events.slice(-LL_DIAGNOSTIC_MAX_EVENTS).forEach(event=>{const safe=llDiagnosticCompact(event);safe.id=Number(safe.id)||LL_DIAGNOSTIC_NEXT_ID++;llDiagnosticSetBytes(safe,llDiagnosticBytes(safe)+1);LL_DIAGNOSTIC_EVENTS.push(safe);LL_DIAGNOSTIC_APPROX_BYTES+=safe.__diagBytes;LL_DIAGNOSTIC_NEXT_ID=Math.max(LL_DIAGNOSTIC_NEXT_ID,safe.id+1);});
    LL_DIAGNOSTIC_NEXT_ID=Math.max(LL_DIAGNOSTIC_NEXT_ID,Number(parsed?.nextId)||1);llDiagnosticTrimRuntime();
  }catch(error){/* A corrupt diagnostic log is intentionally discarded, never game data. */}
}
function llDiagnosticEvent(type,details={},meta={}){
  try{
    const event={id:LL_DIAGNOSTIC_NEXT_ID++,at:llDiagnosticNow(),ts:Date.now(),level:llDiagnosticLevelFor(type,meta.level),type:String(type||'EVENT'),interactionId:meta.interactionId||LL_DIAGNOSTIC_LAST_INTERACTION_ID||null,screen:meta.screen||llDiagnosticScreen(),action:meta.action||null,target:meta.target||null,details:llDiagnosticCompact(details),context:llDiagnosticStateSnapshot()};
    llDiagnosticSetBytes(event,llDiagnosticBytes(event)+1);LL_DIAGNOSTIC_EVENTS.push(event);LL_DIAGNOSTIC_APPROX_BYTES+=event.__diagBytes;llDiagnosticTrimRuntime();LL_DIAGNOSTIC_DIRTY=true;llDiagnosticScheduleFlush(event.level==='ERROR');return event;
  }catch(error){return null;}
}
function llDiagnosticNewInteraction(action,target,details={}){
  const id='i'+Date.now().toString(36)+'-'+LL_DIAGNOSTIC_NEXT_ID.toString(36);const record={id,action,createdAt:Date.now(),target,clicked:false,handlerStarted:false,renderStarted:false,renderCompleted:false,uiObserved:false,completed:false,before:llDiagnosticStateSnapshot(),pointerTimer:null,handlerTimer:null,responseTimer:null,observer:null};LL_DIAGNOSTIC_INTERACTIONS.set(id,record);LL_DIAGNOSTIC_LAST_INTERACTION_ID=id;
  llDiagnosticEvent('INTERACTION_POINTERDOWN',details,{level:'DEBUG',interactionId:id,action,target});return record;
}
function llDiagnosticRecordForCurrent(action){
  const current=LL_DIAGNOSTIC_INTERACTIONS.get(LL_DIAGNOSTIC_LAST_INTERACTION_ID);if(current&&current.action===action&&Date.now()-current.createdAt<1800)return current;
  const record={id:'i'+Date.now().toString(36)+'-'+LL_DIAGNOSTIC_NEXT_ID.toString(36),action,createdAt:Date.now(),target:null,clicked:true,handlerStarted:false,renderStarted:false,renderCompleted:false,uiObserved:false,completed:false,before:llDiagnosticStateSnapshot(),pointerTimer:null,handlerTimer:null,responseTimer:null,observer:null};LL_DIAGNOSTIC_INTERACTIONS.set(record.id,record);LL_DIAGNOSTIC_LAST_INTERACTION_ID=record.id;return record;
}
function llDiagnosticObserveUi(record){
  try{
    if(typeof MutationObserver==='undefined'||typeof document==='undefined'||!document.body)return;
    record.observer=new MutationObserver(()=>{record.uiObserved=true;});record.observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','class','style']});
  }catch(error){}
}
function llDiagnosticStopObservation(record){try{record?.observer?.disconnect?.();}catch(error){}}
function llDiagnosticHandlerStarted(action,details={}){
  try{const record=llDiagnosticRecordForCurrent(action);record.action=action||record.action;record.handlerStarted=true;if(record.handlerTimer){clearTimeout(record.handlerTimer);record.handlerTimer=null;}llDiagnosticObserveUi(record);llDiagnosticEvent('HANDLER_STARTED',details,{level:'DEBUG',interactionId:record.id,action:record.action,target:record.target});return record.id;}catch(error){return null;}
}
function llDiagnosticHandlerEnded(interactionId,result='SUCCESS',details={}){
  try{const record=LL_DIAGNOSTIC_INTERACTIONS.get(interactionId);if(!record)return;record.completed=true;const after=llDiagnosticStateSnapshot(),changes=llDiagnosticDiff(record.before,after);if(!changes.length&&result==='SUCCESS')llDiagnosticEvent('STATE_NOT_CHANGED',{result,reason:'expected_state_change_missing'},{level:'WARN',interactionId,action:record.action,target:record.target});llDiagnosticEvent('ACTION_COMPLETED',{result,stateChanges:changes,...details},{level:result==='ERROR'||result==='TIMEOUT'?'ERROR':result==='IGNORED'||result==='BLOCKED'||result==='NO_EFFECT'?'WARN':'INFO',interactionId,action:record.action,target:record.target});
    setTimeout(()=>{if(!record.uiObserved&&!record.renderCompleted&&result==='SUCCESS')llDiagnosticEvent('UI_NO_RESPONSE',{timeoutMs:LL_DIAGNOSTIC_UI_RESPONSE_TIMEOUT},{level:'WARN',interactionId,action:record.action,target:record.target});llDiagnosticStopObservation(record);LL_DIAGNOSTIC_INTERACTIONS.delete(interactionId);},LL_DIAGNOSTIC_UI_RESPONSE_TIMEOUT+20);
  }catch(error){}
}
function llDiagnosticRenderStarted(interactionId,name){const record=LL_DIAGNOSTIC_INTERACTIONS.get(interactionId);if(record)record.renderStarted=true;llDiagnosticEvent('RENDER_STARTED',{name},{level:'DEBUG',interactionId,action:record?.action||name,target:record?.target||null});}
function llDiagnosticRenderEnded(interactionId,name){const record=LL_DIAGNOSTIC_INTERACTIONS.get(interactionId);if(record)record.renderCompleted=true;llDiagnosticEvent('RENDER_COMPLETED',{name},{level:'DEBUG',interactionId,action:record?.action||name,target:record?.target||null});}
function llDiagnosticRenderError(interactionId,name,error){llDiagnosticEvent('RENDER_EXCEPTION',{name,message:String(error?.message||error),stack:String(error?.stack||'').slice(0,1600)},{level:'ERROR',interactionId,action:name});}
function llDiagnosticSaveEvent(interactionId,phase,details={}){llDiagnosticEvent('PERSISTENCE_'+String(phase||'').toUpperCase(),details,{level:phase==='error'?'ERROR':'DEBUG',interactionId,action:'save'});}
function llDiagnosticQuizAnswerStart(correct){return llDiagnosticHandlerStarted('quiz_answer',{phase:'rate_enter',correct:!!correct,quiz:llDiagnosticStateSnapshot().quiz});}
function llDiagnosticQuizIgnored(interactionId,reason,correct,q){llDiagnosticHandlerEnded(interactionId,'IGNORED',{reason,correct:!!correct,quiz:{index:Number(q?.index)||0,revealed:!!q?.revealed,answerBusy:!!q?.answerBusy,committed:!!q?.committed,wordId:q?.queue?.[Number(q?.index)||0]?.id||null}});}
function llDiagnosticQuizBusy(interactionId,value,q){llDiagnosticEvent('QUIZ_BUSY_CHANGED',{value:!!value,quiz:{index:Number(q?.index)||0,wordId:q?.queue?.[Number(q?.index)||0]?.id||null}},{level:'DEBUG',interactionId,action:'quiz_answer'});if(value){setTimeout(()=>{if(q?.answerBusy)llDiagnosticEvent('QUIZ_BUSY_STUCK',{timeoutMs:LL_DIAGNOSTIC_BUSY_TIMEOUT,quiz:{index:Number(q?.index)||0,wordId:q?.queue?.[Number(q?.index)||0]?.id||null}},{level:'WARN',interactionId,action:'quiz_answer'});},LL_DIAGNOSTIC_BUSY_TIMEOUT);}}
function llDiagnosticQuizCompleted(interactionId,details={}){llDiagnosticHandlerEnded(interactionId,'SUCCESS',details);}
function llDiagnosticShuffle(items){if(typeof llShuffle==='function')return llShuffle(items);const result=[...items];for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}return result;}
function llOrderQuizCandidates(pool,recentIds,blockedIds){
  const recent=recentIds instanceof Set?recentIds:new Set(recentIds||[]);
  const blocked=blockedIds instanceof Set?blockedIds:new Set(blockedIds||[]);
  return llDiagnosticShuffle(pool.filter(word=>!blocked.has(word.id)&&!recent.has(word.id)));
}
function llTakeQuizCandidates(pool,count,recent,blocked,{allowCooldownFallback=false}={}){
  const selected=llOrderQuizCandidates(pool,recent,blocked).slice(0,count);
  // 30 kelimelik cooldown artık sert kuraldır. Mevcut döngüde yeterli kelime
  // kalmadıysa recent kelimeleri geri almak yerine çağıran kod yeni döngüden
  // güvenli kelimelerle tamamlar. Küçük havuzlarda da recent kuralı delinmez.
  if(selected.length<count&&allowCooldownFallback){
    llDiagnosticEvent('QUIZ_COOLDOWN_BLOCKED',{requested:count,selected:selected.length,missing:count-selected.length,reason:'hard_recent_cooldown_30'},{level:'INFO'});
  }
  return selected;
}
function llSimulatedRecentPush(recentIds,id){
  const next=(Array.isArray(recentIds)?recentIds:[]).filter(item=>item!==id);
  next.push(id);
  return next.slice(-LL_RECENT_QUIZ_WORD_LIMIT);
}
function llWordLearningProgress(word){
  try{return typeof globalThis.llNewWordCorrectCount==='function'?globalThis.llNewWordCorrectCount(word):Math.min(5,Math.max(0,Number(word?.reviewCount)||0));}catch{return 0;}
}
function llExposureDue(value,current){
  const numeric=Number(value);
  return !Number.isFinite(numeric)||numeric<=current;
}
function llPriorityReviewRefs(words,state,target,limit=2){
  if(target!==10&&target!==15)return [];
  const current=Math.max(0,Number(state?.wordExposureSeq)||0),seen=new Set(),refs=[];
  const mistakes=(Array.isArray(words)?words:[]).filter(word=>word?.id&&word.isActiveMistake===true&&llExposureDue(word.mistakeNextExposure,current)).sort((a,b)=>(Number(a.mistakeNextExposure)||0)-(Number(b.mistakeNextExposure)||0)||(Number(b.wrongCount)||0)-(Number(a.wrongCount)||0));
  const learning=(Array.isArray(words)?words:[]).filter(word=>{
    if(!word?.id||word.isActiveMistake===true)return false;
    const progress=llWordLearningProgress(word);
    const introduced=!!word.firstExposureAt||(Number(word.reviewCount)||0)>0;
    return introduced&&progress<5&&llExposureDue(word.learningNextExposure,current);
  }).sort((a,b)=>(Number(a.learningNextExposure)||0)-(Number(b.learningNextExposure)||0)||llWordLearningProgress(a)-llWordLearningProgress(b)||String(a.en||'').localeCompare(String(b.en||''),'en'));
  for(const word of mistakes){
    if(refs.length>=limit)break;if(seen.has(word.id))continue;seen.add(word.id);
    refs.push({word,kind:'mistake',askTrToEn:typeof word.mistakeAskTrToEn==='boolean'?word.mistakeAskTrToEn:Math.random()>.5});
  }
  for(const word of learning){
    if(refs.length>=limit)break;if(seen.has(word.id))continue;seen.add(word.id);
    refs.push({word,kind:'learning',askTrToEn:typeof word.learningNextAskTrToEn==='boolean'?word.learningNextAskTrToEn:Math.random()>.5});
  }
  return refs;
}
// Balanced due queues: the two pools cannot starve each other when both have candidates.
function llBalancedDueRefs(words,state,limit,excluded=[],preview=false,wrongQuotaOverride=null,allowWrongOverflow=true){
  const current=Math.max(0,Number(state?.wordExposureSeq)||0),blocked=new Set(excluded),seen=new Set();
  const eligible=words.filter(w=>w?.id&&!blocked.has(w.id));
  const dueValue=(w,k)=>Number.isFinite(Number(w[k]))?Number(w[k]):0;
  const compare=k=>(a,b)=>dueValue(a,k)-dueValue(b,k)||String(a.lastReviewed||'').localeCompare(String(b.lastReviewed||''))||String(a.id).localeCompare(String(b.id));
  const wrong=eligible.filter(w=>w.isActiveMistake===true&&llExposureDue(w.mistakeNextExposure,current)).sort(compare('mistakeNextExposure'));
  const learning=eligible.filter(w=>w.isActiveMistake!==true&&(!!w.firstExposureAt||(Number(w.reviewCount)||0)>0)&&llWordLearningProgress(w)<5&&llExposureDue(w.learningNextExposure,current)).sort(compare('learningNextExposure'));
  const refs=[];
  const take=(pool,kind,n)=>{let count=0;while(pool.length&&count<n&&refs.length<limit){const word=pool.shift();if(seen.has(word.id))continue;seen.add(word.id);const direction=kind==='mistake'?word.mistakeAskTrToEn:word.learningNextAskTrToEn;refs.push({word,kind,askTrToEn:typeof direction==='boolean'?direction:preview?false:Math.random()>.5});count++;}};
  const wrongQuota=wrongQuotaOverride===null?Math.floor(limit/2):Math.min(limit,Math.max(0,wrongQuotaOverride));take(wrong,'mistake',wrongQuota);take(learning,'learning',limit-wrongQuota);
  // Spare slots can flow to the other due pool, never to future-due words.
  take(learning,'learning',limit-refs.length);if(allowWrongOverflow)take(wrong,'mistake',limit-refs.length);
  // Interleave by due sequence across the selected pools for display order.
  return refs.sort((a,b)=>dueValue(a.word,a.kind==='mistake'?'mistakeNextExposure':'learningNextExposure')-dueValue(b.word,b.kind==='mistake'?'mistakeNextExposure':'learningNextExposure'));
}
// Mini games use scheduled learning cards first and overdue errors only for spare slots.
globalThis.llPickMiniDueWords=function(count,excludedIds=[],preview=false){
  const state=llDiagnosticLeagueContext()?.state;
  if(!state||typeof loadUserWords!=='function')return [];
  return llBalancedDueRefs(loadUserWords(),state,count,excludedIds,preview,0,true)
    .sort((a,b)=>Number(a.kind==="mistake")-Number(b.kind==="mistake"))
    .map(({word,kind,askTrToEn})=>({id:word.id,askTrToEn:!!askTrToEn,cycleStart:false,
      introPriority:false,learningPriority:kind==='learning',mistakePriority:kind==='mistake'}));
};
globalThis.llHasMiniDueWords=count=>llPickMiniDueWords(count,[],true).length===count;
globalThis.llPickPressConferenceWords=({preview=false}={})=>llPickMiniDueWords(5,[],preview);
// Diagnostic summary: same exposure-based eligibility as the priority selector.
// No calendar-time or SM2 nextReview field is used; no random choice or state mutation.
globalThis.llGetDueWordSummary=function(){
  const state=llDiagnosticLeagueContext()?.state,words=typeof loadUserWords==='function'?loadUserWords():[];
  if(!state)return null;
  const refs=llBalancedDueRefs(words,state,words.length,[],true);
  const mistake=refs.filter(ref=>ref.kind==='mistake').length,learning=refs.length-mistake;
  return {exposureSeq:Math.max(0,Number(state.wordExposureSeq)||0),total:refs.length,mistake,learning,unit:'wordExposureSeq'};
};
function llPrioritySlots(count,reserved,target=10){
  const blocked=reserved instanceof Set?reserved:new Set(reserved||[]),preferred=target===15?[0,6,2,8,4,10,12,14,11,13,1,3,5,7,9]:[0,6,2,8,4,1,3,5,7,9],slots=[];
  for(const position of preferred){if(slots.length>=count)break;if(!blocked.has(position))slots.push(position);}
  return slots;
}
function llBuildStrictQuizQueue({normalPool,priorities,reviewRefs,target,usedIds,recentIds,introSlots,reviewSlots,currentExposureSeq,normalMistakeCap=Infinity}){
  const normal=(Array.isArray(normalPool)?normalPool:[]).filter(word=>word&&word.id);
  const intros=(Array.isArray(priorities)?priorities:[]).filter(word=>word&&word.id);
  const reviews=(Array.isArray(reviewRefs)?reviewRefs:[]).filter(item=>item?.word?.id);
  const normalIds=new Set(normal.map(word=>word.id));
  let simulatedUsed=new Set((Array.isArray(usedIds)?usedIds:[]).filter(id=>normalIds.has(id)));
  let simulatedRecent=(Array.isArray(recentIds)?recentIds:[]).slice(-LL_RECENT_QUIZ_WORD_LIMIT);
  const introPositions=Array.isArray(introSlots)?introSlots:[],reviewPositions=Array.isArray(reviewSlots)?reviewSlots:[];
  const priorityAt=new Map();
  introPositions.forEach((position,index)=>{const word=intros[index];if(word)priorityAt.set(position,{word,kind:'intro',askTrToEn:Math.random()>.5});});
  reviewPositions.forEach((position,index)=>{const item=reviews[index];if(item)priorityAt.set(position,item);});
  const reservedPriorityIds=new Set([...priorityAt.values()].map(item=>item.word.id));
  const queue=[];const queuedIds=new Set();let cycleStartPending=false;let blocked=null;let normalMistakes=0;

  const pushPriority=item=>{
    if(!item?.word?.id||queuedIds.has(item.word.id))return false;
    const kind=item.kind||'learning';
    queue.push({id:item.word.id,askTrToEn:!!item.askTrToEn,cycleStart:false,introPriority:kind==='intro',learningPriority:kind==='learning',mistakePriority:kind==='mistake'});
    queuedIds.add(item.word.id);simulatedRecent=llSimulatedRecentPush(simulatedRecent,item.word.id);
    return true;
  };

  for(let position=0;position<target;position++){
    if(priorityAt.has(position)&&pushPriority(priorityAt.get(position)))continue;
    const availableNormal=normal.filter(word=>!reservedPriorityIds.has(word.id)&&!queuedIds.has(word.id)&&(word.isActiveMistake!==true||normalMistakes<normalMistakeCap));
    let remaining=availableNormal.filter(word=>!simulatedUsed.has(word.id));
    if(!remaining.length&&availableNormal.length){simulatedUsed=new Set();remaining=availableNormal.slice();cycleStartPending=true;}
    let recentSet=new Set(simulatedRecent),eligible=llDiagnosticShuffle(remaining.filter(word=>!recentSet.has(word.id)));
    if(!eligible.length){
      if(remaining.length&&availableNormal.length){
        const deferredIds=remaining.filter(word=>recentSet.has(word.id)).map(word=>word.id);
        simulatedUsed=new Set();remaining=availableNormal.slice();cycleStartPending=true;recentSet=new Set(simulatedRecent);
        eligible=llDiagnosticShuffle(remaining.filter(word=>!recentSet.has(word.id)));
        if(eligible.length)llDiagnosticEvent('QUIZ_CYCLE_ROLLED_OVER_COOLDOWN',{position,deferredCount:deferredIds.length,deferredIds:deferredIds.slice(0,40),reason:'cycle_tail_blocked_by_recent_cooldown'},{level:'INFO'});
      }
      if(!eligible.length){blocked={position,remainingInCycle:remaining.length,recentBlocked:remaining.filter(word=>recentSet.has(word.id)).map(word=>word.id).slice(0,40),reason:normal.length?'all_normal_words_inside_recent_cooldown':'no_normal_words'};break;}
    }
    const word=eligible[0],progress=llWordLearningProgress(word),current=Math.max(0,Number(currentExposureSeq)||0);
    let askTrToEn=Math.random()>.5;
    if(word.isActiveMistake===true&&llExposureDue(word.mistakeNextExposure,current)&&typeof word.mistakeAskTrToEn==='boolean')askTrToEn=word.mistakeAskTrToEn;
    else if(progress<5&&llExposureDue(word.learningNextExposure,current)&&typeof word.learningNextAskTrToEn==='boolean')askTrToEn=word.learningNextAskTrToEn;
    queue.push({id:word.id,askTrToEn,cycleStart:cycleStartPending,introPriority:false,learningPriority:false,mistakePriority:false});
    if(word.isActiveMistake===true)normalMistakes++;
    cycleStartPending=false;queuedIds.add(word.id);simulatedUsed.add(word.id);simulatedRecent=llSimulatedRecentPush(simulatedRecent,word.id);
  }
  return {queue,blocked,simulatedUsed:[...simulatedUsed],simulatedRecent};
}
globalThis.llPickQuizWords=function(count=15){
  const words=typeof loadUserWords==='function'?loadUserWords():[];if(!words.length)return [];
  const state=llDiagnosticLeagueContext()?.state;if(!state)return [];
  if(!Array.isArray(state.usedWords))state.usedWords=[];if(!Array.isArray(state.recentQuizWords))state.recentQuizWords=[];
  if(!Number.isFinite(Number(state.wordExposureSeq)))state.wordExposureSeq=0;
  if(Number(count)===15&&words.length<15)return [];
  const target=Math.min(Math.max(0,Number(count)||0),words.length),recent=state.recentQuizWords.slice(-LL_RECENT_QUIZ_WORD_LIMIT),current=Math.max(0,Number(state.wordExposureSeq)||0);
  const needsIntro=word=>typeof globalThis.llNeedsPriorityIntroduction==='function'?llNeedsPriorityIntroduction(word):!!(word&&word.id&&(Number(word.reviewCount)||0)===0&&!word.firstExposureAt);
  const orderPending=list=>{
    if(typeof globalThis.llPriorityIntroductionOrder==='function')return llPriorityIntroductionOrder(list);
    const pending=(Array.isArray(list)?list:[]).map((word,index)=>({word,index})).sort((a,b)=>String(b.word?.addedAt||'').localeCompare(String(a.word?.addedAt||''))||b.index-a.index).map(item=>item.word),ordered=[];
    while(pending.length){for(let i=0;i<3&&pending.length;i++)ordered.push(pending.shift());for(let i=0;i<2&&pending.length;i++)ordered.push(pending.pop());}
    return ordered;
  };
  const pending=(target===10||target===15)?orderPending(words.filter(needsIntro)):[];
  const introduced=(target===10||target===15)?words.filter(word=>!needsIntro(word)):words;
  // Henüz planlı tekrar zamanı gelmemiş yeni/yanlış kelime normal döngüden erken
  // çekilmez. Zamanı gelenler ise normal havuzda kalabilir ve ayrıca ayrılan
  // öğrenme önceliği slotundan yararlanır (15 soruda 7–10, 10 soruda 2).
  const normalPool=(target===10||target===15)?introduced.filter(word=>{
    if(word.isActiveMistake===true&&!llExposureDue(word.mistakeNextExposure,current))return false;
    const progress=llWordLearningProgress(word);
    if(progress<5&&Number.isFinite(Number(word.learningNextExposure))&&!llExposureDue(word.learningNextExposure,current))return false;
    return true;
  }):words;
  const desiredIntroCount=(target===10||target===15)?Math.min(target===15?3:5,pending.length):0;
  const canInjectIntroductions=(target===10||target===15)&&desiredIntroCount>0&&normalPool.length>=target-desiredIntroCount;
  const priorities=canInjectIntroductions?pending.slice(0,desiredIntroCount):[];
  const introSlots=priorities.length===5?[1,3,5,7,9]:priorities.length===4?[1,3,6,8]:priorities.length===3?[1,4,7]:priorities.length===2?[2,6]:priorities.length===1?[3]:[];
  // With introductions: 3 new + 1 active mistake + 7 other due + 4 normal.
  // With no introductions: preserve the existing 5+5+5 allocation.
  const withNew=target===15&&priorities.length>0;
  const reviewLimit=target===15?(withNew?11:10)-priorities.length:2;
  const reviewRefs=(target===15?llBalancedDueRefs(words,state,reviewLimit,priorities.map(word=>word.id),false,withNew?1:null,!withNew):llPriorityReviewRefs(words,state,target,reviewLimit)).filter(item=>!priorities.some(word=>word.id===item.word.id));
  const reviewSlots=llPrioritySlots(reviewRefs.length,new Set(introSlots),target);
  const built=llBuildStrictQuizQueue({normalPool,priorities,reviewRefs,target,usedIds:state.usedWords,recentIds:recent,introSlots,reviewSlots,currentExposureSeq:current,normalMistakeCap:target===15?(withNew?Math.max(0,1-reviewRefs.filter(item=>item.kind==='mistake').length):1):Infinity});
  const queue=built.queue;
  if(built.blocked)llDiagnosticEvent('QUIZ_STRICT_LOOP_BLOCKED',{requested:target,selected:queue.length,...built.blocked},{level:'WARN'});
  const usedNormalIds=new Set(state.usedWords.filter(id=>normalPool.some(word=>word.id===id)));
  llDiagnosticEvent('QUIZ_QUEUE_CREATED',{requested:count,selected:queue.length,totalWords:words.length,normalPool:normalPool.length,usedInCycle:usedNormalIds.size,recentCooldown:recent.length,cycleCrossed:queue.some(ref=>ref.cycleStart),introPriorityIds:priorities.map(word=>word.id),introPriorityCount:priorities.length,reviewPriorityIds:reviewRefs.map(item=>item.word.id),reviewPriorityKinds:reviewRefs.map(item=>item.kind),pendingFirstExposure:pending.length,strictLoop:true,ids:queue.map(ref=>ref.id)});
  return queue;
};
// Special-event draws use the existing normal-cycle builder, with due-time and
// recent-word protection. No special quota changes; optional excluded IDs are
// used by penalty refills to prevent a duplicate within the shootout.
globalThis.llPickSpecialQuizWords=function(count,excludedIds=[]){
  const words=typeof loadUserWords==='function'?loadUserWords():[],state=llDiagnosticLeagueContext()?.state;
  if(!state||!words.length)return [];
  const current=Math.max(0,Number(state.wordExposureSeq)||0),excluded=new Set(excludedIds||[]);
  const normalPool=words.filter(word=>word?.id&&!excluded.has(word.id)&&
    !(word.isActiveMistake===true&&!llExposureDue(word.mistakeNextExposure,current))&&
    !(llWordLearningProgress(word)<5&&!llExposureDue(word.learningNextExposure,current)));
  const target=Math.min(Math.max(0,Number(count)||0),words.length);
  const built=llBuildStrictQuizQueue({normalPool,priorities:[],reviewRefs:[],target,usedIds:state.usedWords,recentIds:state.recentQuizWords,introSlots:[],reviewSlots:[],currentExposureSeq:current});
  return built.queue;
};
globalThis.llRecordQuizWordShown=function(ref,word,quizContext=null,source='normalMatch'){
  const league=llDiagnosticLeagueContext(),state=league?.state,q=quizContext||league?.quiz;if(!state||!q||!ref)return;
  if(!Array.isArray(q.shownWordRefs))q.shownWordRefs=[];const shownKey=`${Number(q.index)||0}:${ref.id}`;
  if(q.shownWordRefs.includes(shownKey))return;q.shownWordRefs.push(shownKey);
  if(!Number.isFinite(Number(state.wordExposureSeq)))state.wordExposureSeq=0;state.wordExposureSeq=Math.max(0,Number(state.wordExposureSeq)||0)+1;ref.shownExposureSeq=state.wordExposureSeq;
  // Aynı kelime ileride yeniden gelirse onu tekrar listenin sonuna taşır; yön değişse
  // bile normal döngüdeki 30 kelimelik mesafe yeniden başlar. Planlı öğrenme/hata
  // tekrarları kendi aralıkları dolduğunda bu genel cooldown'un kontrollü istisnasıdır.
  if(!Array.isArray(state.recentQuizWords))state.recentQuizWords=[];
  state.recentQuizWords=[...state.recentQuizWords.filter(id=>id!==ref.id),ref.id].slice(-LL_RECENT_QUIZ_WORD_LIMIT);
  // Existing normal-match statistics, counted once per actual display.
  const specialSource=['penalty-shootout','financial-crisis','legend','hell','dice-lock-risk','talent','europe-draw','national-draw'].includes(source);
  const practice=source==='flashcard'||source==='dice-cup-reroll'||source==='dice-ucl-reroll';
  if((practice||specialSource||source==='pressConference'||q.wordTrackingVersion===2&&!q.relativeClause&&!q.gerundInfinitive&&!q.tenseQuiz&&!q.inOnAtQuiz)&&typeof loadUserWords==='function'&&typeof saveWordsToStorage==='function'){
    try{
      const words=loadUserWords(),card=words.find(item=>item.id===ref.id);
      if(card){
        const counter=practice?'practiceExposureCount':specialSource?'specialQuizExposureCount':source==='pressConference'?'pressConferenceExposureCount':'normalMatchExposureCount';
        card[counter]=(Number(card[counter])||0)+1;
        if(practice&&!card.firstExposureAt&&!Number(card.reviewCount))card.firstExposureAt=new Date().toISOString();
        card.totalExposureCount=(Number(card.totalExposureCount)||0)+1;
        card.lastExposureSource=source;card.lastExposureAt=new Date().toISOString();
        card.lastExposureEventKey=`${source}:${q.dailyWordGoalMatchId||'league-'+state.season+'-'+state.week}:${Number(q.index)||0}:${ref.id}`;
        if(!card.statsTrackingStartedAt)card.statsTrackingStartedAt=card.lastExposureAt;
        if(!card.statsTrackingVersion)card.statsTrackingVersion=1;
        saveWordsToStorage(words);
      }
    }catch(error){llDiagnosticEvent('QUIZ_EXPOSURE_STATS_ERROR',{id:ref.id,message:String(error?.message||error)},{level:'WARN'});}
  }
  llDiagnosticEvent('QUIZ_WORD_SHOWN',{id:ref.id,question:Number(q.index)+1,cycleStart:!!ref.cycleStart,askTrToEn:!!ref.askTrToEn,direction:ref.askTrToEn?'TR_TO_EN':'EN_TO_TR',exposureSeq:state.wordExposureSeq,priority:ref.mistakePriority?'mistake':ref.learningPriority?'learning':ref.introPriority?'intro':'normal'});if(typeof llSave==='function')llSave();
};
function llDiagnosticRepeatDistances(ids){const last=new Map(),repeats=[];(ids||[]).forEach((id,index)=>{if(last.has(id))repeats.push({id,previousIndex:last.get(id),index,distance:index-last.get(id)});last.set(id,index);});return repeats;}
function llDiagnosticCareerSummary(state){
  if(!state)return null;const team=state.teams?.[state.playerTeam]||{},league=(state.leagues?.super||[]).includes(state.playerTeam)?'super':(state.leagues?.first||[]).includes(state.playerTeam)?'first':null;
  return {playerTeam:state.playerTeam||null,season:Number(state.season)||null,week:Number(state.week)||null,league,stars:Number(team.stars)||null,ap:Number(state.ap)||0,lp:Number(state.lp)||0,seasonEnded:!!state.seasonEnded,careerEnded:!!state.careerEnded,pendingCompetition:state.pendingFixture?.competition||null,pendingRound:state.pendingFixture?.roundLabel||null,resultCount:Array.isArray(state.results)?state.results.length:0,managerMarketStatus:state.managerMarket?.status||null,managerSelectedTeam:state.managerMarket?.selectedTeam||state.pendingManagerSigning?.team||null,pendingManagerSigning:state.pendingManagerSigning||null,managerTransitionError:state.managerTransitionError||null,managerTransitionTrace:Array.isArray(state.managerTransitionTrace)?state.managerTransitionTrace.slice(-12):[]};
}
function llDiagnosticResult(result){return {season:result.season,week:result.week,competition:result.competition,roundLabel:result.roundLabel||null,home:result.home,away:result.away,homeGoals:result.homeGoals,awayGoals:result.awayGoals,penalties:result.penalties||null};}
function llDiagnosticStorageSummary(){
  const rows={};try{const storage=llDiagnosticStorage();if(!storage)return {available:false};for(let index=0;index<storage.length;index++){const key=storage.key(index);if(!key)continue;rows[key]={characters:(storage.getItem(key)||'').length};}rows[LL_DIAGNOSTIC_STORAGE_KEY]={characters:(storage.getItem(LL_DIAGNOSTIC_STORAGE_KEY)||'').length,approxBytes:LL_DIAGNOSTIC_APPROX_BYTES};}catch(error){rows.error=String(error?.message||error);}return rows;
}
function llDiagnosticSuspiciousInteractions(){
  const suspicious=[];LL_DIAGNOSTIC_EVENTS.forEach(event=>{const type=String(event.type||''),ignored=type==='ACTION_COMPLETED'&&/^(IGNORED|BLOCKED|NO_EFFECT|TIMEOUT|ERROR)$/.test(String(event.details?.result||''));if(/POINTER_WITHOUT_CLICK|CLICK_WITHOUT_HANDLER|ACTION_IGNORED|STATE_NOT_CHANGED|STATE_CHANGED_WITHOUT_RENDER|UI_NO_RESPONSE|EXCEPTION|UNHANDLED|BUSY_STUCK|TIMEOUT/.test(type)||ignored)suspicious.push({id:event.id,at:event.at,type:event.type,interactionId:event.interactionId,action:event.action,details:event.details});});return suspicious.slice(-160);
}
function llDiagnosticEventSummary(){const counts={DEBUG:0,INFO:0,WARN:0,ERROR:0,byType:{}};LL_DIAGNOSTIC_EVENTS.forEach(event=>{counts[event.level]=(counts[event.level]||0)+1;const type=String(event.type||'EVENT');counts.byType[type]=(counts.byType[type]||0)+1;});return counts;}
function llBuildDiagnosticReport(){
  const league=llDiagnosticLeagueContext(),state=league?.state||null,q=league?.quiz||null,recent=Array.isArray(state?.recentQuizWords)?state.recentQuizWords.slice(-LL_RECENT_QUIZ_WORD_LIMIT):[],used=Array.isArray(state?.usedWords)?state.usedWords:[],queue=Array.isArray(q?.queue)?q.queue:[];
  const scripts=typeof document==='undefined'?[]:[...document.scripts].map(script=>script.getAttribute('src')).filter(Boolean);
  return {app:'lexicon-league',type:'diagnostic',diagnosticVersion:LL_DIAGNOSTIC_LOG_VERSION,eventCount:LL_DIAGNOSTIC_EVENTS.length,maxEvents:LL_DIAGNOSTIC_MAX_EVENTS,maxStorageBytes:LL_DIAGNOSTIC_MAX_STORAGE_BYTES,approxStorageBytes:LL_DIAGNOSTIC_APPROX_BYTES,exportedAt:llDiagnosticNow(),page:{origin:typeof location==='undefined'?null:location.origin,path:typeof location==='undefined'?null:location.pathname,scripts},device:{userAgent:typeof navigator==='undefined'?null:navigator.userAgent,language:typeof navigator==='undefined'?null:navigator.language,online:typeof navigator==='undefined'?null:navigator.onLine,viewport:typeof window==='undefined'?null:{width:window.innerWidth,height:window.innerHeight,pixelRatio:window.devicePixelRatio}},activeSlot:typeof llGetActiveSaveSlot==='function'?llGetActiveSaveSlot():null,career:llDiagnosticCareerSummary(state),storedCareer:typeof globalThis.llStorageActiveCareerSummary==='function'?globalThis.llStorageActiveCareerSummary():null,storageBoot:typeof globalThis.llStorageBootStatus==='function'?globalThis.llStorageBootStatus():{available:false,events:Array.isArray(globalThis.llStorageBootEvents)?globalThis.llStorageBootEvents.slice(-40):[]},seasonTransitionError:globalThis.llLastSeasonTransitionError||null,wordCycle:{dueSummary:globalThis.llGetDueWordSummary(),totalWords:typeof loadUserWords==='function'?loadUserWords().length:0,usedInCurrentCycle:used.length,usedIds:used.slice(-100),recentLimit:LL_RECENT_QUIZ_WORD_LIMIT,recentShownIds:recent,recentRepeats:llDiagnosticRepeatDistances(recent),currentQuiz:q?{index:q.index,correct:q.correct,revealed:!!q.revealed,skipped:!!q.skipped,shownWordRefs:(q.shownWordRefs||[]),queue:queue.map(ref=>({id:ref.id,cycleStart:!!ref.cycleStart,askTrToEn:!!ref.askTrToEn}))}:null},recentOfficialResults:(state?.results||[]).slice(-30).map(llDiagnosticResult),summary:llDiagnosticEventSummary(),suspiciousInteractions:llDiagnosticSuspiciousInteractions(),runtimeEvents:[...LL_DIAGNOSTIC_EVENTS],storage:llDiagnosticStorageSummary()};
}
function llDiagnosticFileStamp(){return new Date().toISOString().replace(/[:.]/g,'-');}
globalThis.llDownloadDiagnosticLog=function(){
  try{llDiagnosticEvent('DIAGNOSTIC_DOWNLOAD_REQUESTED',{});llDiagnosticFlush();const report=llBuildDiagnosticReport(),team=(report.career?.playerTeam||'kayit').replace(/[^a-z0-9_-]+/gi,'-'),filename=`lexicon-diagnostic-${team}-${llDiagnosticFileStamp()}.json`;if(typeof llDownloadJson==='function')llDownloadJson(filename,report);else{const blob=new Blob([JSON.stringify(report,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),anchor=document.createElement('a');anchor.href=url;anchor.download=filename;document.body.appendChild(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}}catch(error){try{alert('Diagnostic download failed: '+(error?.message||error));}catch(ignore){}};
};
function llInstallDiagnosticButton(){
  if(typeof document==='undefined'||document.getElementById('ll-diagnostic-download'))return;const area=document.getElementById('flashcard-area'),card=area?.querySelector('.quiz-start-card');if(!card)return;
  card.insertAdjacentHTML('beforeend',`<div id="ll-diagnostic-download" style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,.09);text-align:center"><button class="btn btn-outline" style="width:100%;max-width:320px" onclick="llDownloadDiagnosticLog()">&#128203; Hata Kayd&#305;n&#305; &#304;ndir</button><div style="color:var(--text3);font-size:11px;line-height:1.45;margin:8px auto 0;max-width:470px">Bu dosya yaln&#305;zca hata tan&#305;s&#305; i&#231;indir: son kullan&#305;c&#305; eylemleri, hata zinciri ve k&#305;sa oyun durumu bulunur. Tam yedek de&#287;ildir.</div></div>`);
}
function llDiagnosticRelevantElement(target){return target?.closest?.('button,[role="button"],[onclick],select,input[type="checkbox"],a[href]')||null;}
function llDiagnosticInstallInteractionListeners(){
  if(typeof document==='undefined'||document.__llDiagnosticInteractionListeners)return;document.__llDiagnosticInteractionListeners=true;
  document.addEventListener('pointerdown',event=>{try{const element=llDiagnosticRelevantElement(event.target),action=llDiagnosticActionForElement(element);if(!element||!action)return;const record=llDiagnosticNewInteraction(action,llDiagnosticTargetSnapshot(element),{pointerType:event.pointerType||'mouse'});LL_DIAGNOSTIC_POINTERS.set(element,record.id);record.pointerTimer=setTimeout(()=>{if(!record.clicked)llDiagnosticEvent('POINTER_WITHOUT_CLICK',{timeoutMs:LL_DIAGNOSTIC_POINTER_TIMEOUT},{level:'WARN',interactionId:record.id,action:record.action,target:record.target});},LL_DIAGNOSTIC_POINTER_TIMEOUT);}catch(error){}},true);
  document.addEventListener('click',event=>{try{const element=llDiagnosticRelevantElement(event.target),action=llDiagnosticActionForElement(element);if(!element||!action)return;const interactionId=LL_DIAGNOSTIC_POINTERS.get(element),record=LL_DIAGNOSTIC_INTERACTIONS.get(interactionId)||llDiagnosticRecordForCurrent(action);record.clicked=true;if(record.pointerTimer){clearTimeout(record.pointerTimer);record.pointerTimer=null;}LL_DIAGNOSTIC_LAST_INTERACTION_ID=record.id;llDiagnosticEvent('INTERACTION_CLICK',{},{level:'DEBUG',interactionId:record.id,action,target:llDiagnosticTargetSnapshot(element)});if(/^(quiz_answer|quiz_skip|quiz_reveal|match_preparation|match_roll|match_reroll_use|match_reroll_skip|match_finalize|match_commit|match_save|match_reroll|diagnostic_download)$/.test(action)){record.handlerTimer=setTimeout(()=>{if(!record.handlerStarted)llDiagnosticEvent('CLICK_WITHOUT_HANDLER',{timeoutMs:LL_DIAGNOSTIC_HANDLER_TIMEOUT},{level:'WARN',interactionId:record.id,action,target:record.target});},LL_DIAGNOSTIC_HANDLER_TIMEOUT);}}catch(error){}},true);
}
function llDiagnosticSafeActionArgs(args){
  return Array.from(args||[]).slice(0,4).map(value=>typeof value==='string'?value.slice(0,100):typeof value==='number'||typeof value==='boolean'?value:typeof value);
}
function llDiagnosticWrapKnownAction(functionName,action){
  try{
    const original=globalThis[functionName];
    if(typeof original!=='function'||original.__llDiagnosticWrapped)return false;
    const wrapped=function(){
      const interactionId=llDiagnosticHandlerStarted(action,{handler:functionName,args:llDiagnosticSafeActionArgs(arguments)});
      try{
        const result=original.apply(this,arguments);
        if(result&&typeof result.then==='function'){
          llDiagnosticEvent('ASYNC_HANDLER_STARTED',{handler:functionName},{level:'DEBUG',interactionId,action});
          return result.then(value=>{llDiagnosticHandlerEnded(interactionId,'SUCCESS',{handler:functionName,async:true});return value;},error=>{llDiagnosticEvent('HANDLER_EXCEPTION',{handler:functionName,message:String(error?.message||error),stack:String(error?.stack||'').slice(0,1600)},{level:'ERROR',interactionId,action});llDiagnosticHandlerEnded(interactionId,'ERROR',{handler:functionName,async:true});throw error;});
        }
        llDiagnosticHandlerEnded(interactionId,'SUCCESS',{handler:functionName});
        return result;
      }catch(error){
        llDiagnosticEvent('HANDLER_EXCEPTION',{handler:functionName,message:String(error?.message||error),stack:String(error?.stack||'').slice(0,1600)},{level:'ERROR',interactionId,action});
        llDiagnosticHandlerEnded(interactionId,'ERROR',{handler:functionName});
        throw error;
      }
    };
    Object.defineProperty(wrapped,'__llDiagnosticWrapped',{value:true});
    globalThis[functionName]=wrapped;
    return true;
  }catch(error){return false;}
}
function llDiagnosticInstallKnownActionWrappers(){
  [
    ['llStartMatchPreparation','match_preparation'],
    ['llRollCurrentMatch','match_roll'],
    ['llUseReroll','match_reroll_use'],
    ['llSkipRerolls','match_reroll_skip'],
    ['llFinalizeCurrentMatch','match_finalize'],
    ['llCommitCurrentMatch','match_commit'],
    ['llRevealQuiz','quiz_reveal'],
    ['llSkipLeagueQuiz','quiz_skip']
  ].forEach(([functionName,action])=>llDiagnosticWrapKnownAction(functionName,action));
}
llDiagnosticLoadRollingLog();
if(typeof window!=='undefined'){
  window.addEventListener('error',event=>llDiagnosticEvent('RUNTIME_EXCEPTION',{message:event.message,source:(event.filename||'').split('/').pop(),line:event.lineno,column:event.colno,stack:String(event.error?.stack||'').slice(0,1600)},{level:'ERROR'}));
  window.addEventListener('unhandledrejection',event=>llDiagnosticEvent('UNHANDLED_REJECTION',{message:String(event.reason?.message||event.reason||'Unknown promise rejection'),stack:String(event.reason?.stack||'').slice(0,1600)},{level:'ERROR'}));
  window.addEventListener('pagehide',()=>llDiagnosticFlush());
}
if(typeof globalThis.renderPreStart==='function'){const base=globalThis.renderPreStart;globalThis.renderPreStart=function(){const result=base.apply(this,arguments);llInstallDiagnosticButton();return result;};}
if(typeof document!=='undefined'){llDiagnosticInstallInteractionListeners();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',llInstallDiagnosticButton,{once:true});else llInstallDiagnosticButton();}
llDiagnosticInstallKnownActionWrappers();
globalThis.llDiagnosticEvent=llDiagnosticEvent;
globalThis.llDiagnosticHandlerStarted=llDiagnosticHandlerStarted;
globalThis.llDiagnosticHandlerEnded=llDiagnosticHandlerEnded;
globalThis.llDiagnosticRenderStarted=llDiagnosticRenderStarted;
globalThis.llDiagnosticRenderEnded=llDiagnosticRenderEnded;
globalThis.llDiagnosticRenderError=llDiagnosticRenderError;
globalThis.llDiagnosticSaveEvent=llDiagnosticSaveEvent;
globalThis.llDiagnosticQuizAnswerStart=llDiagnosticQuizAnswerStart;
globalThis.llDiagnosticQuizIgnored=llDiagnosticQuizIgnored;
globalThis.llDiagnosticQuizBusy=llDiagnosticQuizBusy;
globalThis.llDiagnosticQuizCompleted=llDiagnosticQuizCompleted;
globalThis.llDiagnosticTestHooks={orderCandidates:llOrderQuizCandidates,buildStrictQuizQueue:llBuildStrictQuizQueue,repeatDistances:llDiagnosticRepeatDistances,buildReport:llBuildDiagnosticReport,recentLimit:LL_RECENT_QUIZ_WORD_LIMIT,maxEvents:LL_DIAGNOSTIC_MAX_EVENTS,maxStorageBytes:LL_DIAGNOSTIC_MAX_STORAGE_BYTES,events:()=>LL_DIAGNOSTIC_EVENTS,clear:()=>{LL_DIAGNOSTIC_EVENTS.splice(0);LL_DIAGNOSTIC_APPROX_BYTES=0;LL_DIAGNOSTIC_DIRTY=true;},flush:llDiagnosticFlush,load:llDiagnosticLoadRollingLog,event:llDiagnosticEvent,actionForElement:llDiagnosticActionForElement,wrapKnownActions:llDiagnosticInstallKnownActionWrappers,storageKey:LL_DIAGNOSTIC_STORAGE_KEY};
