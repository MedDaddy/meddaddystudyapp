/* Med Daddy v9.11.67 — PCT III Unit 2, native study workflow.
 * Additive course tile; uses existing registry, start(), results, saved-session
 * resume and seen/missed tracking. No legacy bank, storage key or directive edited.
 */
(()=>{'use strict';
if(window.MD_PCT3_PED_91166?.ready)return;
const data=window.MD_PCT3_PED_DATA,reg=window.MD_SAFE_QUESTIONS,home=document.getElementById('studyHub');
const grid=home?.querySelector('.course-tile-grid');
const errors=[];
const courseTile=document.getElementById('courseTilePct3');
if(!courseTile||!window.MD_PCT3_OB_91164?.ready)errors.push('Existing PCT III course launcher unavailable');
if(!data||data.authored?.length!==250||data.mock?.length!==25)errors.push('PCT III question data is missing or incomplete');
if(!(reg instanceof Map)||typeof BANK==='undefined'||!Array.isArray(BANK)||typeof start!=='function'||typeof show!=='function'||typeof shuffle!=='function')errors.push('Native study engine is unavailable');
if(!home||!grid||!home.parentNode)errors.push('Study course library is unavailable');
const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const idset=new Set(),stems=new Set();
const adapt=(q,mock=false)=>({id:q.id,course:'PCT III',unit:'Pediatrics & Abuse',topic:q.lane,objective:q.objective,bankType:mock?'pct3-ped-preserved-moodle':'pct3-ped-authored',difficulty:mock?'Source mock':'High',prompt:q.question,choices:q.options.slice(),answer:'ABCD'[q.answer],whyCorrect:q.explanation,explanation:q.explanation,source:q.source,sourceTitle:q.source,sourceLocator:q.objective,whyWrong:q.whyWrong||undefined});
const authored=(data?.authored||[]).map(q=>adapt(q)),mock=(data?.mock||[]).map(q=>adapt(q,true));
for(const q of [...authored,...mock]){
 const k=q.choices['ABCD'.indexOf(q.answer)],stem=norm(q.prompt);
 if(!q.id||!stem||idset.has(q.id)||stems.has(stem)||q.choices.length!==4||new Set(q.choices.map(norm)).size!==4||!k||!q.explanation||!q.source||(' '+stem+' ').includes(' '+norm(k)+' '))errors.push('Structure or duplicate: '+q.id);
 if(typeof mdLeakReason==='function'&&mdLeakReason(q))errors.push('Safety gate: '+q.id+' '+mdLeakReason(q));
 if(reg instanceof Map&&reg.has(q.id))errors.push('Existing question ID collision: '+q.id);
 idset.add(q.id);stems.add(stem);
}
const pools={
 all:authored,
 review:authored.filter(q=>q.topic.startsWith('Review')),
 numbered:authored.filter(q=>q.topic==='Review — numbered questions'),
 definitions:authored.filter(q=>q.topic==='Review — definitions & key concepts'),
 lecture:authored.filter(q=>q.topic==='Lecture — Chapters 44 & 46'),
 high:authored.filter(q=>q.topic==='High-Yield 50'),
 combos:authored.filter(q=>q.topic==='Clinical care — combination selection'),
 caitlin:authored.filter(q=>(data.caitlin?.ids||[]).includes(q.id)),
 mock
};
const expected={all:250,review:75,numbered:42,definitions:33,lecture:67,high:50,combos:14,caitlin:120,mock:25};
for(const [key,count] of Object.entries(expected))if(pools[key].length!==count)errors.push('Bank count: '+key);
if(errors.length){window.MD_PCT3_PED_91166={ready:false,errors};console.error('PCT III unit blocked',errors);return;}
for(const q of [...authored,...mock])reg.set(q.id,q);
// Preserve old lecture IDs for saved-session resolution only; never add them to new pools or BANK.

// Scored source mock stays separately selectable, not in the authored/custom pool.
for(const q of authored)if(!BANK.some(x=>x.id===q.id))BANK.push(q);
const tile=document.createElement('button');tile.type='button';tile.id='pct3Unit2Tile';tile.className='md-ped-tile';tile.innerHTML='<span>🧸</span><strong>Unit 2 · Pediatrics &amp; Abuse</strong><small>250 authored questions · 25 scored Moodle items</small>';
const page=document.createElement('section');page.id='pct3PedStudyPage';page.className='panel hidden';page.setAttribute('aria-hidden','true');
const decks=[
 ['all','🏆','Full unit','250 authored questions across six banks'],
 ['review','📝','Instructor study guide','75 questions · numbered review and key concepts'],
 ['numbered','📋','Numbered review','42 questions · all 14 review prompts × 3'],
 ['definitions','🧠','Definitions & key concepts','33 questions · 11 additional concept groups'],
 ['lecture','📚','Lecture slides','67 questions · focused lecture highlights, embedded questions and clinical essentials'],
 ['high','🎯','High-Yield 50','Independent textbook-based exam preparation'],
 ['combos','🚑','Treatment combinations','14 multi-statement clinical care decisions'],
 ['caitlin','📝','Caitlin’s Review','120 questions · all 20 study prompts and 29 unique keywords'],
 ['mock','📄','Original Moodle mock','25 scored questions · 5 flagged separately']
];
page.innerHTML='<div class="topbar"><div><span class="companion-kicker">PATIENT CARE &amp; THEORY III · UNIT 2</span><h1>Pediatrics &amp; Abuse</h1><p class="muted">Choose a source tile and practice with the same Med Daddy study engine.</p></div><button type="button" class="secondary" id="md-ped-ob-back">← Study Home</button></div>'+
 '<div class="md-ped-shell"><div class="md-ped-top"><div><strong>250 authored questions</strong><p>42 numbered review · 33 guide concepts · 67 lecture · 50 high-yield · 14 combinations · 44 new Caitlin review questions</p></div><div id="md-ped-progress"></div></div>'+
 '<div class="md-ped-grid" role="group" aria-label="Choose PCT III question bank">'+decks.map(d=>'<button type="button" data-md-ped-bank="'+d[0]+'" class="md-ped-tile" aria-pressed="false"><span>'+d[1]+'</span><strong>'+d[2]+'</strong><small>'+d[3]+'</small></button>').join('')+'</div>'+
 '<div class="md-ped-controls"><label>Session length<select id="md-ped-size"><option value="20">20 questions</option><option value="50" selected>50 questions</option><option value="100">100 questions</option><option value="all">Entire selected bank</option></select></label>'+
 '<label>Question selection<select id="md-ped-filter"><option value="all">All eligible questions</option><option value="adaptive">Missed + unseen (missed first)</option><option value="missed">Previously missed only</option><option value="unseen">Unseen only</option></select></label>'+
 '<button class="primary" type="button" id="md-ped-start">Start selected bank →</button></div>'+
 '<p id="md-ped-status" role="status" aria-live="polite"></p>'+
 '<details><summary>Sources, coverage and clinical scope</summary><div id="md-ped-sources"></div><p>All 14 numbered review prompts have three authored questions each, with 33 additional key-concept questions. Lecture questions prioritize instructor highlights, embedded scenarios, clinically important concepts and applicable PCP directives. Independent textbook questions reference retrieved pages. Full slide figure/bullet certification and separate distractor rationales for every MCQ are not claimed. Use uploaded Ontario standards and local authorization for clinical decisions.</p></details>'+
 '<details><summary>Caitlin’s Review — coverage</summary><p>120 unique questions: 44 new, 76 shared with existing banks (same IDs and progress). All 20 study prompts have at least three questions. All 29 distinct keywords are covered; duplicate Croup listing counted once. Two keyword groups have two targeted questions.</p></details>'+
 '<details><summary>Five flagged original Moodle items — unscored reference</summary><div id="md-ped-flagged"></div></details></div>';
home.parentNode.insertBefore(page,home.nextSibling);
const coursePage=document.createElement('section');coursePage.id='pct3CourseStudyPage';coursePage.className='panel hidden';coursePage.setAttribute('aria-hidden','true');coursePage.innerHTML='<div class="topbar"><div><span class="companion-kicker">SEMESTER 3</span><h1>Patient Care &amp; Theory III</h1><p class="muted">Choose a unit to continue in the native study engine.</p></div><button type="button" class="secondary" id="pct3-course-back">← Study Home</button></div><div class="md-ped-shell"><div class="md-ped-grid" id="pct3-course-unit-grid"></div></div>';home.parentNode.insertBefore(coursePage,home.nextSibling);
const obTile=document.createElement('button');obTile.type='button';obTile.id='pct3Unit1Tile';obTile.className='md-ped-tile';obTile.innerHTML='<span>👶</span><strong>Unit 1 · Obstetrics &amp; Neonatal Care</strong><small>460 authored questions · 11 scored Moodle items</small>';const ug=coursePage.querySelector('#pct3-course-unit-grid');ug.append(obTile,tile);
const css=document.createElement('style');css.id='md-ped-ob-style';
css.textContent='#pct3PedStudyPage .md-ped-shell{max-width:1160px;margin:12px auto;padding:20px;border:1px solid #46677f;border-radius:16px;background:#10253a;color:#eaf4ff}'+
 '#pct3PedStudyPage .md-ped-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}#pct3PedStudyPage .md-ped-top strong{font-size:1.25rem}#pct3PedStudyPage p{line-height:1.5}'+
 '#pct3PedStudyPage .md-ped-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0}'+
 '#pct3PedStudyPage .md-ped-tile{display:flex;flex-direction:column;gap:7px;align-items:flex-start;text-align:left;min-height:120px;background:#17344b;border:1px solid #52758d;color:#f0f8ff;border-radius:12px;padding:15px;cursor:pointer;white-space:normal}'+
 '#pct3PedStudyPage .md-ped-tile[aria-pressed=true]{border:2px solid #77d9e6;background:#17485a}#pct3PedStudyPage .md-ped-tile:hover{background:#1b455d}#pct3PedStudyPage .md-ped-tile strong{font-size:1.05rem}#pct3PedStudyPage .md-ped-tile small{line-height:1.4;color:#bdd3e5}'+
 '#pct3PedStudyPage .md-ped-controls{display:grid;grid-template-columns:1fr 1fr auto;gap:12px;align-items:end;padding:14px;background:#0a1c2c;border-radius:12px}#pct3PedStudyPage label{display:flex;flex-direction:column;gap:5px;font-weight:700}#pct3PedStudyPage select{width:100%;min-height:44px;background:#10283a;color:#f0f8ff;border:1px solid #577b95;border-radius:8px;padding:8px;font:inherit}#md-ped-start{min-height:44px;font-weight:750}'+
 '#pct3PedStudyPage details{padding:12px;margin:12px 0;border:1px solid #46677f;border-radius:8px}#pct3PedStudyPage summary{cursor:pointer;font-weight:700}#pct3PedStudyPage .md-ped-flag{padding:12px 0;border-bottom:1px solid #46677f}'+
 '#quiz #qtext>div:last-child{white-space:pre-line}'+
 '@media(max-width:760px){#pct3PedStudyPage .md-ped-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#pct3PedStudyPage .md-ped-controls{grid-template-columns:1fr 1fr}#md-ped-start{grid-column:1/-1}}'+
 '@media(max-width:480px){#pct3PedStudyPage .md-ped-grid,#pct3PedStudyPage .md-ped-controls{grid-template-columns:1fr}#pct3PedStudyPage .md-ped-shell{padding:12px}}';
css.textContent+=' #pct3CourseStudyPage .md-ped-shell{max-width:1160px;margin:12px auto;padding:20px;border:1px solid #46677f;border-radius:16px;background:#10253a;color:#eaf4ff}#pct3CourseStudyPage .md-ped-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}#pct3CourseStudyPage .md-ped-tile{display:flex;flex-direction:column;gap:8px;align-items:flex-start;text-align:left;min-height:120px;background:#17344b;border:1px solid #52758d;color:#f0f8ff;border-radius:12px;padding:16px;cursor:pointer;white-space:normal}#pct3CourseStudyPage .md-ped-tile:hover{background:#1b455d}#pct3CourseStudyPage .md-ped-tile small{color:#bdd3e5}';document.head.appendChild(css);
const $=id=>document.getElementById(id),size=$('md-ped-size'),filter=$('md-ped-filter'),status=$('md-ped-status'),startButton=$('md-ped-start');
let active='all';
const seen=()=>typeof getSeenIds==='function'?getSeenIds():new Set(safeGet('msk_seen_v11',[]));
const missed=()=>typeof getMissedIds==='function'?getMissedIds():new Set(safeGet('msk_missed_v1',[]));
function eligible(key,mode){
 const pool=pools[key]||[],s=seen(),m=missed();
 if(mode==='missed')return pool.filter(q=>m.has(q.id));
 if(mode==='unseen')return pool.filter(q=>!s.has(q.id)&&!m.has(q.id));
 if(mode==='adaptive')return pool.filter(q=>m.has(q.id)||!s.has(q.id));
 return pool.slice();
}
function build(key='all',length='50',mode='all'){
 const p=eligible(key,mode),m=missed();
 const ordered=mode==='adaptive'?[...shuffle(p.filter(q=>m.has(q.id))),...shuffle(p.filter(q=>!m.has(q.id)))]:shuffle(p.slice());
 return ordered.slice(0,length==='all'?ordered.length:Math.min(Number(length)||50,ordered.length));
}
function refresh(){
 const p=eligible(active,filter.value),s=seen(),m=missed(),n=size.value==='all'?p.length:Math.min(Number(size.value)||50,p.length);
 const name=decks.find(d=>d[0]===active)[2];
 $('md-ped-progress').textContent=authored.filter(q=>s.has(q.id)).length+' / 250 seen · '+authored.filter(q=>m.has(q.id)).length+' to review';
 status.textContent=name+' · '+p.length+' eligible · '+n+' questions in this session.';
 startButton.disabled=n===0;
 for(const t of page.querySelectorAll('[data-md-ped-bank]'))t.setAttribute('aria-pressed',String(t.dataset.mdPedBank===active));
}
function select(key){if(!pools[key])return;active=key;size.value=(key==='high'||key==='combos'||key==='mock'||key==='caitlin')?'all':'50';filter.value='all';refresh();}
function open(){show('pct3PedStudyPage');refresh();}
tile.onclick=open;
$('md-ped-ob-back').textContent='← PCT III units';
$('md-ped-ob-back').onclick=()=>show('pct3CourseStudyPage');
$('pct3-course-back').onclick=()=>show('studyHub');
obTile.onclick=()=>window.MD_PCT3_OB_91164.open();
const obBack=$('md-pct3-ob-back');
if(obBack){obBack.textContent='← PCT III units';obBack.onclick=()=>show('pct3CourseStudyPage');}
courseTile.innerHTML='<span aria-hidden="true">🩺</span><div><small>SEMESTER 3</small><strong>Patient Care &amp; Theory III</strong><p>Obstetrics &amp; Neonatal Care · Pediatrics &amp; Abuse</p><b>2 units · 710 authored questions →</b></div>';
courseTile.onclick=()=>show('pct3CourseStudyPage');
for(const t of page.querySelectorAll('[data-md-ped-bank]'))t.onclick=()=>select(t.dataset.mdPedBank);
size.onchange=filter.onchange=refresh;
startButton.onclick=()=>{
 const selection=build(active,size.value,filter.value),n=selection.length;
 if(!n||new Set(selection.map(q=>q.id)).size!==n||selection.some(q=>reg.get(q.id)!==q||(typeof mdLeakReason==='function'&&mdLeakReason(q)))){status.textContent='No valid questions match this session. Progress unchanged.';return;}
 for(const id of ['recycle','adaptiveNext']){const el=$(id);if(el)el.checked=false;}
 start(selection);
 const actual=typeof quiz!=='undefined'&&Array.isArray(quiz)?quiz.length:null;
 window.MD_PCT3_PED_LAST={bank:active,requested:n,actual,filter:filter.value};
 if(actual!==null&&actual!==n)alert('PCT III expected '+n+' questions but the native engine loaded '+actual+'.');
};
for(const source of data.sourceFiles||[]){const p=document.createElement('p');p.textContent=source;$('md-ped-sources').appendChild(p);}
for(const item of data.flaggedMock||[]){const el=document.createElement('div');el.className='md-ped-flag';const h=document.createElement('strong');h.textContent='Original Q'+item.number+': '+item.question;const p=document.createElement('p');p.textContent='Supplied key: '+item.originalAnswer+' — '+item.note;el.append(h,p);$('md-ped-flagged').appendChild(el);}
for(const id of ['dashboardTotal','md5QuestionCount']){const el=$(id);if(el)el.textContent=BANK.length.toLocaleString();}
refresh();
window.MD_PCT3_PED_91166={ready:true,version:'9.11.67',nativeWorkflow:true,counts:expected,build,open,errors:[]};
if(window.MED_DADDY_RELEASE){window.MED_DADDY_RELEASE.version='9.11.67';window.MED_DADDY_RELEASE.pct3Pediatrics={questions:250,scoredMock:25,caitlinReview:120};}
document.title='Med Daddy v9.11.67 — Study Mode';
document.querySelectorAll('span').forEach(el=>{if(/^v\d+\.\d+\.\d+$/.test(el.textContent.trim()))el.textContent='v9.11.67';});
})();
