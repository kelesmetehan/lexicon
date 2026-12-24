/* Lexicon League save/backup hardening. Loaded after league-v2.js. */
if(typeof globalThis.llOpenModal!=='function'&&typeof llShowModal==='function')globalThis.llOpenModal=llShowModal;
const LL_BACKUP_MAX_FILE_BYTES=64*1024*1024;
const LL_BACKUP_MAX_TREE_DEPTH=48;
const LL_BACKUP_MAX_ARRAY_ITEMS=100000;
let llBackupOperationBusy=false;
let llSaveStoreReadError=false;
let llSaveStoreWarningShown=false;
function llIsPlainObject(value){if(!value||typeof value!=='object'||Array.isArray(value))return false;const proto=Object.getPrototypeOf(value);return proto===Object.prototype||proto===null;}
function llAssertSafeJsonTree(value,path='yedek',depth=0){
  if(depth>LL_BACKUP_MAX_TREE_DEPTH)throw new Error(path+': veri yapısı çok derin.');
  if(value===null||typeof value==='string'||typeof value==='boolean')return;
  if(typeof value==='number'){if(!Number.isFinite(value))throw new Error(path+': geçersiz sayı.');return;}
  if(Array.isArray(value)){if(value.length>LL_BACKUP_MAX_ARRAY_ITEMS)throw new Error(path+': çok fazla kayıt içeriyor.');value.forEach((item,index)=>llAssertSafeJsonTree(item,path+'['+index+']',depth+1));return;}
  if(!llIsPlainObject(value))throw new Error(path+': desteklenmeyen nesne yapısı.');
  Object.keys(value).forEach(key=>{if(key==='__proto__'||key==='prototype'||key==='constructor')throw new Error(path+': güvenli olmayan “'+key+'” alanı.');if(key.length>240)throw new Error(path+': aşırı uzun alan adı.');llAssertSafeJsonTree(value[key],path+'.'+key,depth+1);});
}
function llBackupInteger(value,min,max,label){const number=Number(value);if(!Number.isInteger(number)||number<min||number>max)throw new Error(label+' geçerli aralıkta değil.');return number;}
function llBackupText(value,label,max=500){if(typeof value!=='string'||!value.trim()||value.length>max)throw new Error(label+' geçerli değil.');return value;}
function llValidateImportedCareer(state){
  llAssertSafeJsonTree(state,'kariyer');
  if(!llIsPlainObject(state)||Number(state.version)!==2)throw new Error('Kariyer sürümü desteklenmiyor.');
  const playerTeam=llBackupText(state.playerTeam,'Takım adı',120);llBackupInteger(state.season,1,10000,'Sezon');llBackupInteger(state.week,1,2000,'Hafta');
  [['ap','AP'],['lp','LP']].forEach(([field,label])=>{if(state[field]!=null){const number=Number(state[field]);if(!Number.isFinite(number)||number<0||number>1000000000)throw new Error(label+' değeri geçerli değil.');}});
  if(!llIsPlainObject(state.teams)||!llIsPlainObject(state.teams[playerTeam]))throw new Error('Oyuncunun takımı takım listesinde bulunmuyor.');
  if(!llIsPlainObject(state.leagues))throw new Error('Lig listeleri geçerli değil.');
  const legacyLeagues=Array.isArray(state.leagues.super)&&Array.isArray(state.leagues.first),leagueTree=legacyLeagues?{TUR:{tier1:state.leagues.super,tier2:state.leagues.first}}:state.leagues;
  const countries=Object.keys(leagueTree).filter(country=>llIsPlainObject(leagueTree[country])&&Array.isArray(leagueTree[country].tier1)&&Array.isArray(leagueTree[country].tier2));if(!countries.length)throw new Error('Ülke bazlı lig listeleri geçerli değil.');
  const seen=new Set();
  if(!legacyLeagues&&countries.some(c=>'tier3' in leagueTree[c])){if(countries.some(c=>'tier3' in leagueTree[c]&&(!LL_TIER3_POOLS[c]||!Array.isArray(leagueTree[c].tier3))))throw Error('Üçüncü kademe geçersiz');llValidateDomesticTree(leagueTree);}
  for(const code of countries)if(!legacyLeagues&&leagueTree[code]?.tier3){
    const league=llMLLeagueLabel(code,'tier3');
    const names=new Set(leagueTree[code].tier3),weeks=state.schedules?.[code]?.tier3,pairs=new Set();
    if(!Array.isArray(weeks)||weeks.length!==(code==='POR'?4:2)*((llGroupSize(code)||names.size)-1))throw Error(league+' hafta sayısı geçersiz.');
    for(const [index,week] of weeks.entries()){
      if(code==='POR'&&index===weeks.length/2)pairs.clear();
      const used=new Set();
      if(!Array.isArray(week)||week.length!==names.size/2)throw Error(league+' haftası eksik.');
      for(const f of week){
        const key=JSON.stringify([f.home,f.away]);
        if(llGroupSize(code)&&llTRGroup(state,f.home,code)!==llTRGroup(state,f.away,code))throw Error(league+' grupları arasında lig maçı olamaz.');
        if(!names.has(f.home)||!names.has(f.away)||f.home===f.away||used.has(f.home)||used.has(f.away)||pairs.has(key))throw Error(league+' fikstürü geçersiz.');
        used.add(f.home);used.add(f.away);pairs.add(key);
      }
    }
  }
  countries.forEach(country=>llActiveTiers({leagues:leagueTree},country).forEach(tier=>{const names=leagueTree[country][tier];if(names.length<1||names.length>100)throw new Error(country+' '+tier+' ligindeki takım sayısı geçerli değil.');names.forEach(name=>{llBackupText(name,'Lig takım adı',120);if(seen.has(name))throw new Error('“'+name+'” birden fazla ligde bulunuyor.');seen.add(name);if(!llIsPlainObject(state.teams[name]))throw new Error('“'+name+'” takım verilerinde bulunmuyor.');});}));
  if(!seen.has(playerTeam)){
    // Existing national final engine temporarily uses the selected country as playerTeam.
    // Accept only a genuine active final record with a valid domestic club to restore.
    const active=Object.values(state.nationalTournaments?.seasons||{}).filter(rec=>rec?.status==='active'&&rec.completed!==true&&Number(rec.season)===Number(state.season)&&rec.selectedTeam===playerTeam&&['euro','wc'].includes(rec.type)&&rec.edition?.managedTeam===playerTeam&&rec.clubTeam===rec.edition.clubTeam&&seen.has(rec.clubTeam));
    if(!state.seasonEnded||active.length!==1)throw new Error('Oyuncunun takımı hiçbir ligde bulunmuyor ve geçerli bir millî final kaydı yok.');
  }if(!llIsPlainObject(state.standings))throw new Error('Puan tabloları geçerli değil.');
  countries.forEach(country=>llActiveTiers({leagues:leagueTree},country).forEach(tier=>{const table=legacyLeagues?state.standings[tier==='tier1'?'super':'first']:state.standings?.[country]?.[tier];if(!llIsPlainObject(table))throw new Error(country+' '+tier+' puan tablosu geçerli değil.');leagueTree[country][tier].forEach(name=>{const row=table[name];if(!llIsPlainObject(row)||row.team!==name)throw new Error('“'+name+'” puan tablosu kaydı eksik veya tutarsız.');['P','W','D','L','GF','GA','Pts'].forEach(field=>{const number=Number(row[field]);if(!Number.isFinite(number)||number<0||number>1000000)throw new Error('“'+name+'” '+field+' değeri geçerli değil.');});const gd=Number(row.GD);if(!Number.isFinite(gd)||Math.abs(gd)>1000000)throw new Error('“'+name+'” averaj değeri geçerli değil.');});}));  if(state.results!=null&&!Array.isArray(state.results))throw new Error('Maç sonuçları liste biçiminde değil.');if(state.seasonHistory!=null&&!Array.isArray(state.seasonHistory))throw new Error('Sezon arşivi liste biçiminde değil.');if(state.trophies!=null&&!Array.isArray(state.trophies))throw new Error('Kupa arşivi liste biçiminde değil.');return true;
}
function llValidateImportedVocabulary(words,meta){
  llAssertSafeJsonTree(words,'kelimeler');llAssertSafeJsonTree(meta,'kelime istatistikleri');if(!Array.isArray(words)||words.length>LL_BACKUP_MAX_ARRAY_ITEMS||!llIsPlainObject(meta))throw new Error('Kelime veya çalışma istatistiği verisi geçerli değil.');
  words.forEach((word,index)=>{if(!llIsPlainObject(word))throw new Error((index+1)+'. kelime kaydı geçerli değil.');llBackupText(word.en,(index+1)+'. İngilizce kelime',500);llBackupText(word.tr,(index+1)+'. Türkçe karşılık',1000);if(word.example!=null&&typeof word.example!=='string')throw new Error((index+1)+'. örnek cümle geçerli değil.');});return true;
}
function llStorageSnapshot(keys){const snapshot={};keys.forEach(key=>snapshot[key]=localStorage.getItem(key));return snapshot;}
function llRestoreStorageSnapshot(snapshot){Object.entries(snapshot).forEach(([key,value])=>{if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value);});}
function llAtomicStorageUpdate(values,removals=[]){const keys=[...new Set([...Object.keys(values),...removals])],snapshot=llStorageSnapshot(keys);try{Object.entries(values).forEach(([key,value])=>localStorage.setItem(key,String(value)));removals.forEach(key=>{if(!Object.prototype.hasOwnProperty.call(values,key))localStorage.removeItem(key);});return true;}catch(error){try{llRestoreStorageSnapshot(snapshot);}catch(rollbackError){error.rollbackError=rollbackError;}throw error;}}
function llStoreValues(store){
  return {
    values: {
      [LL_SAVE_SLOTS_KEY]: JSON.stringify(store),
      [LL_ACTIVE_SLOT_KEY]: String(store.activeSlot)
    },

    // Eski ve büyük mükerrer kariyer kaydını kaldır.
    removals: [LL_V2_SAVE_KEY]
  };
}
function llPersistStoreAndMirror(store){const prepared=llStoreValues(store);return llAtomicStorageUpdate(prepared.values,prepared.removals);}
function llStorageFailure(error,prefix='Kayıt yapılamadı'){console.error(prefix,error);const note=error?.rollbackError?' Geri alma işlemi de tamamlanamadı; otomatik indirilen son yedeği sakla.':' Mevcut veriler geri yüklendi.';alert(prefix+'. Tarayıcı depolama alanı dolu veya yazmaya kapalı olabilir.'+note+' Tam yedek indirmen önerilir.');}
llSlotWriteStore=function(store){if(llSaveStoreReadError)return false;try{llPersistStoreAndMirror(store);return true;}catch(error){llStorageFailure(error,'Kariyer yuvaları kaydedilemedi');return false;}};
llEnsureSaveSlots=function(){
  const stored=localStorage.getItem(LL_SAVE_SLOTS_KEY),store=llSlotEmptyStore();llSaveStoreReadError=false;
  if(stored!==null){let raw;try{raw=JSON.parse(stored);}catch(error){llSaveStoreReadError=true;if(!llSaveStoreWarningShown){llSaveStoreWarningShown=true;alert('Kariyer yuvası deposu okunamadı. Veri güvenliği için bozuk kayıt otomatik olarak silinmedi. JSON yedeğini kontrol et.');}return store;}
    if(!llIsPlainObject(raw)||!llIsPlainObject(raw.slots)){llSaveStoreReadError=true;return store;}
    for(let slot=1;slot<=LL_SAVE_SLOT_COUNT;slot++){const source=raw.slots[String(slot)],record=source?llSlotNormalizeRecord(source):null;if(source&&!record){llSaveStoreReadError=true;return store;}store.slots[String(slot)]=record;}
    store.activeSlot=llSlotNumber(localStorage.getItem(LL_ACTIVE_SLOT_KEY))||llSlotNumber(raw.activeSlot)||1;return store;
  }
  let legacy=null;try{legacy=JSON.parse(localStorage.getItem(LL_V2_SAVE_KEY)||'null');}catch(error){legacy=null;}if(llSlotCareerLooksValid(legacy))store.slots['1']={state:llSlotClone(legacy),updatedAt:legacy.updatedAt||legacy.createdAt||new Date().toISOString()};
  try{llPersistStoreAndMirror(store);}catch(error){llStorageFailure(error,'Eski kariyer yeni yuva sistemine taşınamadı');}return store;
};
llGetActiveSaveSlot=function(){const store=llEnsureSaveSlots();return llSlotNumber(localStorage.getItem(LL_ACTIVE_SLOT_KEY))||store.activeSlot||1;};
llMirrorActiveCareer = function(){
  try {
    localStorage.removeItem(LL_V2_SAVE_KEY);
    return true;
  } catch(error) {
    llStorageFailure(error, 'Eski uyumluluk kaydı temizlenemedi');
    return false;
  }
};
llSetActiveSaveSlot=function(slot){const selected=llSlotNumber(slot);if(!selected)return false;const store=llEnsureSaveSlots();if(llSaveStoreReadError)return false;store.activeSlot=selected;try{llPersistStoreAndMirror(store);return true;}catch(error){llStorageFailure(error,'Aktif kariyer değiştirilemedi');return false;}};
llSave=function(){if(!lexLeague.state)return false;const store=llEnsureSaveSlots();if(llSaveStoreReadError){alert('Kariyer deposu güvenli biçimde okunamadığı için üzerine yazılmadı. Önce mevcut JSON yedeğini kontrol et.');return false;}const slot=llSlotNumber(store.activeSlot)||1,now=new Date().toISOString(),state=llSlotClone(lexLeague.state);state.updatedAt=now;store.activeSlot=slot;store.slots[String(slot)]={state,updatedAt:now};try{llPersistStoreAndMirror(store);lexLeague.state.updatedAt=now;return true;}catch(error){llStorageFailure(error,'Kariyer kaydedilemedi');return false;}};
llLoad=function(slot=null){globalThis.llLastCareerLoadError=null;const store=llEnsureSaveSlots(),selected=llSlotNumber(slot)||llSlotNumber(store.activeSlot)||1,record=store.slots[String(selected)];if(!record)return null;let state;try{state=llRepairPortableCareer(record.state);}catch(error){globalThis.llLastCareerLoadError=error;console.error('Kariyer yüklenemedi.',error);return null;}store.activeSlot=selected;store.slots[String(selected)]={state:llSlotClone(state),updatedAt:record.updatedAt||new Date().toISOString()};try{llPersistStoreAndMirror(store);}catch(error){llStorageFailure(error,'Kariyer açıldı fakat depolama aynası güncellenemedi');}return state;};
llContinueGame=function(slot=null){const selected=llSlotNumber(slot)||llGetActiveSaveSlot(),store=llEnsureSaveSlots(),record=store.slots[String(selected)];if(!record){llCreateCareerInSlot(selected);return;}const state=llLoad(selected);if(!state){const detail=globalThis.llLastCareerLoadError?.message||'Bilinmeyen kayıt onarım hatası';alert('Kariyer açılamadı; mevcut kayıt korunuyor ve yeni kariyer başlatılmadı.\n\nHata: '+detail);return;}lexLeague.state=state;lexLeague.active=true;llSetWide(true);llSave();if(!state.starterPackClaimed)llRenderStarterShop();else if(state.seasonEnded)llRenderSeasonEnd();else llRenderDashboard();};
llResetGame=function(slot=null){const selected=llSlotNumber(slot)||llGetActiveSaveSlot(),store=llEnsureSaveSlots(),record=store.slots[String(selected)];if(!record||llSaveStoreReadError)return;if(!confirm(selected+'. kariyer yuvasındaki '+record.state.playerTeam+' kaydı kalıcı olarak silinsin mi?\n\nKelime ve sözlük ilerlemen silinmez.'))return;store.slots[String(selected)]=null;const next=Object.keys(store.slots).find(key=>store.slots[key]);store.activeSlot=next?Number(next):1;try{llPersistStoreAndMirror(store);}catch(error){llStorageFailure(error,'Kariyer silinemedi');return;}lexLeague.state=null;llClearTransient();renderLexiconLeagueLanding();};
llStartCareer=function(teamName){const store=llEnsureSaveSlots();if(llSaveStoreReadError)return;const slot=llSlotNumber(llSaveSlotPendingCareer)||Number(Object.keys(store.slots).find(key=>!store.slots[key]))||store.activeSlot||1,record=store.slots[String(slot)];if(record&&!confirm(slot+'. yuvadaki '+record.state.playerTeam+' kariyerinin üzerine yeni kariyer yazılsın mı?'))return;const previous=lexLeague.state;try{lexLeague.state=llNewState(teamName);llAssignStarterCardsToAi();const now=new Date().toISOString();lexLeague.state.updatedAt=now;store.activeSlot=slot;store.slots[String(slot)]={state:llSlotClone(lexLeague.state),updatedAt:now};llPersistStoreAndMirror(store);llSaveSlotPendingCareer=null;llRenderStarterShop();}catch(error){lexLeague.state=previous;llStorageFailure(error,'Yeni kariyer oluşturulamadı');}};
function llStoreWithLiveCareer(){const store=llEnsureSaveSlots();if(llSaveStoreReadError)throw new Error('Kariyer yuvası deposu güvenli biçimde okunamadı.');if(lexLeague.state){const slot=llSlotNumber(store.activeSlot)||1,now=lexLeague.state.updatedAt||new Date().toISOString();store.slots[String(slot)]={state:llSlotClone(lexLeague.state),updatedAt:now};}return store;}
llBuildFullBackup=function(){const store=llStoreWithLiveCareer();let words=[],meta={};try{words=JSON.parse(localStorage.getItem(DB_KEY)||'[]');}catch(error){throw new Error('Kelime verisi okunamadı.');}try{meta=JSON.parse(localStorage.getItem(META_KEY)||'{}');}catch(error){throw new Error('Kelime istatistikleri okunamadı.');}return {app:'lexicon-league',type:'full',formatVersion:LL_BACKUP_FORMAT_VERSION,exportedAt:new Date().toISOString(),activeSlot:store.activeSlot,careerSlots:llSlotClone(store.slots),vocabulary:{words:Array.isArray(words)?words:[],meta:llIsPlainObject(meta)?meta:{}}};};
function llSetBackupStatus(message,kind='ok'){const node=document.getElementById('ll-backup-status');if(node){node.textContent=message;node.dataset.kind=kind;node.hidden=false;}}
llExportFullBackup=function(){try{llDownloadJson('lexicon-league-tam-yedek_'+llBackupFileStamp()+'.json',llBuildFullBackup());llSetBackupStatus('Tam yedek indirildi: 3 kariyer yuvası ve ortak kelime ilerlemesi dosyada.');}catch(error){llSetBackupStatus('Tam yedek indirilemedi.','error');alert('Tam yedek indirilemedi: '+error.message);}};
llExportCareerSlot=function(slot){const selected=llSlotNumber(slot),store=llStoreWithLiveCareer(),record=store.slots[String(selected)];if(!record)return;const filename=record.state.playerTeam.replace(/[^a-z0-9çğıöşü_-]+/gi,'-');llDownloadJson('lexicon-league-'+filename+'-yuva-'+selected+'_'+llBackupFileStamp()+'.json',{app:'lexicon-league',type:'career',formatVersion:LL_BACKUP_FORMAT_VERSION,exportedAt:new Date().toISOString(),career:llSlotClone(record)});llSetBackupStatus(selected+'. yuvadaki '+record.state.playerTeam+' kariyeri indirildi. Kelime ilerlemesi bu dosyada yok.');};
llValidateBackup=function(payload){
  llAssertSafeJsonTree(payload,'yedek');
  if(!llIsPlainObject(payload)||payload.app!=='lexicon-league'||payload.formatVersion!==LL_BACKUP_FORMAT_VERSION)throw new Error('Bu dosya geçerli veya desteklenen bir Lexicon League yedeği değil.');
  if(payload.type==='career'){if(!llIsPlainObject(payload.career))throw new Error('Dosyada kariyer kaydı bulunamadı.');const state=payload.career.state||payload.career;llValidateImportedCareer(state);const record=llSlotNormalizeRecord(payload.career);if(!record)throw new Error('Dosyada geçerli kariyer bulunamadı.');return {type:'career',record};}
  if(payload.type!=='full'||!llIsPlainObject(payload.careerSlots)||!llIsPlainObject(payload.vocabulary))throw new Error('Yedek türü veya ana alanları desteklenmiyor.');
  Object.keys(payload.careerSlots).forEach(key=>{if(!['1','2','3'].includes(key))throw new Error('Desteklenmeyen kariyer yuvası: '+key);});
  const slots={};for(let slot=1;slot<=LL_SAVE_SLOT_COUNT;slot++){const raw=payload.careerSlots[String(slot)];if(raw!=null){const state=raw.state||raw;llValidateImportedCareer(state);const record=llSlotNormalizeRecord(raw);if(!record)throw new Error(slot+'. kariyer yuvası bozuk.');slots[String(slot)]=record;}else slots[String(slot)]=null;}
  llValidateImportedVocabulary(payload.vocabulary.words,payload.vocabulary.meta);return {type:'full',activeSlot:llSlotNumber(payload.activeSlot)||1,slots,words:llSlotClone(payload.vocabulary.words),meta:llSlotClone(payload.vocabulary.meta),exportedAt:payload.exportedAt||null};
};
function llReadBackupFile(file){if(file&&typeof file.text==='function')return file.text();return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result||''));reader.onerror=()=>reject(reader.error||new Error('Dosya okunamadı.'));reader.readAsText(file,'utf-8');});}
llHandleBackupFile=async function(input){
  const file=input?.files?.[0];if(!file)return;input.value='';if(llBackupOperationBusy||llSaveSlotPendingImport){alert('Başka bir yedek seçimi devam ediyor. Önce açık aktarım penceresini kapat veya tamamla.');return;}if(Number(file.size)>LL_BACKUP_MAX_FILE_BYTES){alert('Yedek dosyası 64 MB sınırını aşıyor.');return;}
  llBackupOperationBusy=true;try{const text=await llReadBackupFile(file);if(!text.trim())throw new Error('Dosya boş.');const validated=llValidateBackup(JSON.parse(text));if(validated.type==='career'){llSaveSlotPendingImport=validated.record;const store=llEnsureSaveSlots(),choices=[1,2,3].map(slot=>{const label=store.slots[String(slot)]?llEscape(store.slots[String(slot)].state.playerTeam):'Boş';return '<button class="ll-team-option" onclick="llApplyCareerImport('+slot+')"><b>'+slot+'. Yuva</b><div class="ll-range">'+label+'</div></button>';}).join('');llShowModal('<div class="ll-card-title">Kariyeri Hangi Yuvaya Aktaralım?</div><div class="ll-sub" style="margin-bottom:12px"><b>'+llEscape(validated.record.state.playerTeam)+'</b> · Sezon '+(Number(validated.record.state.season)||1)+'. Dolu bir yuva seçilirse yalnızca o kariyerin üzerine yazılır; kelime ilerlemesi değişmez.</div><div class="ll-save-grid">'+choices+'</div>');return;}llApplyFullBackup(validated);}catch(error){console.error(error);llSetBackupStatus('Yedek içe aktarılamadı. Mevcut kayıtlar değiştirilmedi.','error');alert('Yedek içe aktarılamadı: '+(error.message||'Geçersiz dosya'));}finally{llBackupOperationBusy=false;}
};
llApplyCareerImport=function(slot){
  const selected=llSlotNumber(slot),record=llSaveSlotPendingImport;if(!selected||!record)return;const store=llEnsureSaveSlots();if(llSaveStoreReadError)return;const existing=store.slots[String(selected)];if(existing&&!confirm(selected+'. yuvadaki '+existing.state.playerTeam+' kariyerinin üzerine yazılsın mı?'))return;
  try{const state=llRepairPortableCareer(record.state);llDownloadJson('lexicon-league-aktarim-oncesi_'+llBackupFileStamp()+'.json',llBuildFullBackup());store.slots[String(selected)]={state:llSlotClone(state),updatedAt:record.updatedAt||new Date().toISOString()};store.activeSlot=selected;llPersistStoreAndMirror(store);lexLeague.state=null;llSaveSlotPendingImport=null;llCloseModal();renderLexiconLeagueLanding();llSetBackupStatus('Kariyer içe aktarıldı. Ortak kelime ilerlemesi değiştirilmedi.');alert('Kariyer başarıyla içe aktarıldı. Kelime ilerlemesi değiştirilmedi.');}catch(error){llStorageFailure(error,'Kariyer içe aktarılamadı');}
};
llApplyFullBackup=function(validated){
  const careerCount=Object.values(validated.slots).filter(Boolean).length,wordCount=validated.words.length;if(!confirm('Yedekte '+careerCount+' kariyer ve '+wordCount+' kelime kaydı var.\n\nMevcut üç kariyer yuvası ve ortak kelime ilerlemesi bu yedekle değiştirilecek. Devam edilsin mi?'))return;
  try{const repaired={};for(let slot=1;slot<=LL_SAVE_SLOT_COUNT;slot++){const record=validated.slots[String(slot)];repaired[String(slot)]=record?{state:llRepairPortableCareer(record.state),updatedAt:record.updatedAt||new Date().toISOString()}:null;}llDownloadJson('lexicon-league-aktarim-oncesi_'+llBackupFileStamp()+'.json',llBuildFullBackup());const store={version:1,activeSlot:validated.activeSlot,slots:repaired};if(!store.slots[String(store.activeSlot)]){const first=Object.keys(store.slots).find(key=>store.slots[key]);store.activeSlot=first?Number(first):1;}const prepared=llStoreValues(store);prepared.values[DB_KEY]=JSON.stringify(validated.words);prepared.values[META_KEY]=JSON.stringify(validated.meta);llAtomicStorageUpdate(prepared.values,prepared.removals);lexLeague.state=null;llSetBackupStatus('Tam yedek içe aktarıldı. Kariyerler ve ortak kelime ilerlemesi geri yüklendi.');alert('Tam yedek başarıyla içe aktarıldı. Sayfa yeni kariyerleri ve kelime ilerlemesini yüklemek için yenilenecek.');location.reload();}catch(error){console.error(error);llStorageFailure(error,'Tam yedek içe aktarılamadı');}
};
const llBackupCloseModalBase=llCloseModal;
llCloseModal=function(){llSaveSlotPendingImport=null;return llBackupCloseModalBase();};
const llBackupLandingBase=renderLexiconLeagueLanding;
renderLexiconLeagueLanding=function(){llBackupLandingBase();const panel=llArea()?.querySelector('.ll-backup-panel');if(panel&&!panel.querySelector('#ll-backup-status'))panel.insertAdjacentHTML('beforeend','<div id="ll-backup-status" class="ll-notice" role="status" aria-live="polite" hidden style="margin-top:10px"></div>');};
llEnsureSaveSlots();
