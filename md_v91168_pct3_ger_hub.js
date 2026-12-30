/* Med Daddy 9.11.68 — PCT III Unit 3, additive native study workflow. */
(()=>{'use strict';
if(window.MD_PCT3_GER_91168?.ready)return;
const data=window.MD_PCT3_GER_DATA,reg=window.MD_SAFE_QUESTIONS;
const home=document.getElementById('studyHub'),course=document.getElementById('courseTilePct3'),grid=document.getElementById('pct3-course-unit-grid');
const errors=[];
if(!window.MD_PCT3_PED_91166?.ready||!grid||!home?.parentNode||!course)errors.push('Existing PCT III course launcher unavailable');
if(data?.authored?.length!==175||data?.mock?.length!==28||data?.flaggedMock?.length!==2||data?.highIds?.length!==50)errors.push('Incomplete Unit 3 question data');
if(!(reg instanceof Map)||typeof BANK==='undefined'||!Array.isArray(BANK)||typeof start!=='function'||typeof show!=='function'||typeof shuffle!=='function')errors.push('Native study engine unavailable');
const norm=s=>String(s||'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const adapt=(q,mock=false)=>({id:q.id,course:'PCT III',unit:'Geriatrics',topic:q.lane,objective:q.objective,bankType:mock?'pct3-ger-preserved-moodle':'pct3-ger-authored',difficulty:mock?'Source mock':'High',prompt:q.question,choices:q.options.slice(),answer:'ABCD'[q.answer],whyCorrect:q.explanation,explanation:q.explanation,source:q.source,sourceTitle:q.source,sourceLocator:q.objective,whyWrong:q.whyWrong||undefined});
const authored=(data?.authored||[]).map(q=>adapt(q)),mock=(data?.mock||[]).map(q=>adapt(q,true)),ids=new Set(),stems=new Set();
for(const q of [...authored,...mock]){
 const k=q.choices['ABCD'.indexOf(q.answer)],stem=norm(q.prompt);
 if(!q.id||!stem||ids.has(q.id)||stems.has(stem)||q.choices.length!==4||new Set(q.choices.map(norm)).size!==4||!k||!q.explanation||!q.source||(' '+stem+' ').includes(' '+norm(k)+' '))errors.push('Invalid structure or duplicate: '+q.id);
 if(typeof mdLeakReason==='function'&&mdLeakReason(q))errors.push('Safety gate: '+q.id+' '+mdLeakReason(q));
 if(reg instanceof Map&&reg.has(q.id))errors.push('ID collision: '+q.id);
 if(q.bankType==='pct3-ger-authored'&&Object.keys(q.whyWrong||{}).length!==3)errors.push('Rationale coverage '+q.id);
 ids.add(q.id);stems.add(stem);
}
const pools={all:authored,review:authored.filter(q=>q.topic==='Instructor review'),lecture:authored.filter(q=>q.topic==='Lecture and directive application'),high:authored.filter(q=>data.highIds.includes(q.id)),mock};
const expected={all:175,review:125,lecture:50,high:50,mock:28};
for(const [key,count] of Object.entries(expected))if(pools[key].length!==count)errors.push('Wrong deck count '+key);
for(let i=1;i<=25;i++)if(pools.review.filter(q=>q.objective===String(i)).length!==5)errors.push('Review coverage '+i);
if(errors.length){window.MD_PCT3_GER_91168={ready:false,errors};console.error('PCT III Geriatrics unavailable',errors);return;}
for(const q of [...authored,...mock])reg.set(q.id,q);
for(const q of authored)if(!BANK.some(x=>x.id===q.id))BANK.push(q);
const tile=document.createElement('button');tile.type='button';tile.id='pct3Unit3Tile';tile.className='md-ped-tile';tile.innerHTML='<span>🩺</span><strong>Unit 3 · Geriatrics, Special Needs &amp; Chronic Care</strong><small>175 authored questions · 28 scored Moodle items</small>';grid.appendChild(tile);
const page=document.createElement('section');page.id='pct3GerStudyPage';page.className='panel hidden';page.setAttribute('aria-hidden','true');
const decks=[
 ['all','🏆','Full unit','175 authored questions · randomized'],
 ['review','📝','Instructor review','125 questions · 25 review prompts × 5'],
 ['lecture','📚','Slides & clinical care','50 additional questions · Chapters 45, 47 and 48 / Ontario directives'],
 ['high','🎯','High-Yield 50','Curated subset of review and lecture items · shared progress'],
 ['mock','📄','Original Moodle mock','28 scored in original order · 2 flagged separately']
];
page.innerHTML='<div class="topbar"><div><span class="companion-kicker">PATIENT CARE &amp; THEORY III · UNIT 3</span><h1>Geriatrics, Special Needs &amp; Chronic Care</h1></div><button type="button" class="secondary" id="md-ger-back">← PCT III units</button></div>'+
 '<div class="md-ped-shell"><div class="md-ped-top"><div><strong>175 authored questions</strong><p>125 review · 50 lecture and directive application</p></div><div id="md-ger-progress"></div></div>'+
 '<div class="md-ped-grid" role="group" aria-label="Choose Geriatrics question bank">'+decks.map(d=>'<button type="button" data-md-ger-bank="'+d[0]+'" class="md-ped-tile" aria-pressed="false"><span>'+d[1]+'</span><strong>'+d[2]+'</strong><small>'+d[3]+'</small></button>').join('')+'</div>'+
 '<div class="md-ped-controls"><label>Session length<select id="md-ger-size"><option value="50" selected>50 questions</option><option value="75">75 questions</option><option value="100">100 questions</option><option value="all">Entire selected bank</option></select></label>'+
 '<label>Question selection<select id="md-ger-filter"><option value="all">All eligible questions</option><option value="adaptive">Missed + unseen (missed first)</option><option value="missed">Previously missed only</option><option value="unseen">Unseen only</option></select></label>'+
 '<button class="primary" type="button" id="md-ger-start">Start selected bank →</button></div>'+
 '<p id="md-ger-status" role="status" aria-live="polite"></p>'+
 '<details><summary>Relevant Ontario directives</summary><div id="md-ger-directives"></div><p>Study only. Full official standards, local authorization and patient eligibility govern practice.</p></details>'+
 '<details><summary>Sources and coverage</summary><div id="md-ger-sources"></div><p>Five nonduplicate questions for each numbered review prompt. Lecture bank focuses on high-yield applications rather than every slide bullet or embedded prompt. High-Yield 50 reuses authored IDs to preserve shared progress. Original Moodle keys are source-provided, not independently certified. Clinical scope is PCP.</p></details>'+
 '<details><summary>Two ambiguous original Moodle items — unscored reference</summary><div id="md-ger-flagged"></div></details></div>';
home.parentNode.insertBefore(page,home.nextSibling);
const originalCss=document.getElementById('md-ped-ob-style');
if(originalCss){
 const css=document.createElement('style');css.id='md-ger-style';
 css.textContent=originalCss.textContent.split(' #pct3CourseStudyPage')[0].replaceAll('pct3PedStudyPage','pct3GerStudyPage').replaceAll('md-ped-start','md-ger-start').replaceAll('md-ped-flag','md-ger-flag');
 document.head.appendChild(css);
}
const $=id=>document.getElementById(id),size=$('md-ger-size'),filter=$('md-ger-filter'),status=$('md-ger-status'),startButton=$('md-ger-start');
let active='all';
const seen=()=>typeof getSeenIds==='function'?getSeenIds():new Set(safeGet('msk_seen_v11',[]));
const missed=()=>typeof getMissedIds==='function'?getMissedIds():new Set(safeGet('msk_missed_v1',[]));
function eligible(key,mode){
 const pool=pools[key]||[],s=seen(),m=missed();
 if(key==='mock')return pool.slice();
 if(mode==='missed')return pool.filter(q=>m.has(q.id));
 if(mode==='unseen')return pool.filter(q=>!s.has(q.id)&&!m.has(q.id));
 if(mode==='adaptive')return pool.filter(q=>m.has(q.id)||!s.has(q.id));
 return pool.slice();
}
function build(key='all',length='50',mode='all'){
 const p=eligible(key,mode),m=missed();
 if(key==='mock')return p; // source order and original choices retained
 const ordered=mode==='adaptive'?[...shuffle(p.filter(q=>m.has(q.id))),...shuffle(p.filter(q=>!m.has(q.id)))]:shuffle(p.slice());
 if(length==='all')return ordered;
 const n=Number(length)||50;return n<=ordered.length?ordered.slice(0,n):[];
}
function refresh(){
 const p=eligible(active,filter.value),s=seen(),m=missed(),isMock=active==='mock';
 const n=isMock||size.value==='all'?p.length:Number(size.value)||50;
 for(const o of size.options)o.disabled=isMock?o.value!=='all':o.value!=='all'&&Number(o.value)>p.length;
 if(!isMock&&size.options[size.selectedIndex]?.disabled){size.value='all';}
 const actual=isMock||size.value==='all'?p.length:Number(size.value)||50;
 const name=decks.find(d=>d[0]===active)[2];
 $('md-ger-progress').textContent=authored.filter(q=>s.has(q.id)).length+' / 175 seen · '+authored.filter(q=>m.has(q.id)).length+' to review';
 status.textContent=name+' · '+p.length+' eligible · '+actual+' questions in this session.'+(!isMock&&p.length<50?' Targeted review: fewer than 50 eligible; choose entire selected bank or change filter.':'');
 size.disabled=isMock;filter.disabled=isMock;startButton.disabled=p.length===0||actual>p.length;
 for(const t of page.querySelectorAll('[data-md-ger-bank]'))t.setAttribute('aria-pressed',String(t.dataset.mdGerBank===active));
}
function select(key){if(!pools[key])return;active=key;size.value=key==='mock'||key==='high'||key==='lecture'?'all':'50';filter.value='all';refresh();}
function open(){show('pct3GerStudyPage');refresh();}
tile.onclick=open;
$('md-ger-back').onclick=()=>show('pct3CourseStudyPage');
course.innerHTML='<span aria-hidden="true">🩺</span><div><small>SEMESTER 3</small><strong>Patient Care &amp; Theory III</strong><p>Obstetrics &amp; Neonatal Care · Pediatrics &amp; Abuse · Geriatrics</p><b>3 units · 885 authored questions →</b></div>';
for(const t of page.querySelectorAll('[data-md-ger-bank]'))t.onclick=()=>select(t.dataset.mdGerBank);
size.onchange=filter.onchange=refresh;
startButton.onclick=()=>{
 const selection=build(active,size.value,filter.value),n=selection.length;
 if(!n||new Set(selection.map(q=>q.id)).size!==n||selection.some(q=>reg.get(q.id)!==q||(typeof mdLeakReason==='function'&&mdLeakReason(q)))){status.textContent='No valid questions match this session. Progress unchanged.';return;}
 for(const id of ['recycle','adaptiveNext']){const el=$(id);if(el)el.checked=false;}
 start(selection);
 const actual=typeof quiz!=='undefined'&&Array.isArray(quiz)?quiz.length:null;
 window.MD_PCT3_GER_LAST={bank:active,requested:n,actual,filter:filter.value};
 if(actual!==null&&actual!==n)alert('PCT III expected '+n+' questions but the native engine loaded '+actual+'.');
};
for(const source of data.sourceFiles||[]){const p=document.createElement('p');p.textContent=source;$('md-ger-sources').appendChild(p);}
for(const item of data.flaggedMock||[]){const el=document.createElement('div');el.className='md-ger-flag';const h=document.createElement('strong');h.textContent='Original Q'+item.objective+': '+item.question;el.appendChild(h);for(let i=0;i<item.options.length;i++){const p=document.createElement('p');p.textContent='ABCD'[i]+'. '+item.options[i];el.appendChild(p);}const p=document.createElement('p');p.textContent='Supplied key: '+item.options[item.answer]+' — '+item.note;el.appendChild(p);$('md-ger-flagged').appendChild(el);}
const als='https://www.ontario.ca/files/2025-04/moh-advanced-life-support-als-patient-care-standards-pcs-5.4-en-2025-04-23.pdf#page=',bls='https://files.ontario.ca/moh_2/moh-standards-basic-life-support-patient-care-standards-v3-4-en-2023-03-10.pdf#page=';
for(const [label,url] of [
 ['Advanced Airway & Tracheostomy Suctioning & Reinsertion (ALS p. 32)',als+44],
 ['Home Dialysis Emergency Disconnect (ALS p. 73)',als+85],['General Geriatric Standard (BLS p. 51)',bls+59],['Do Not Resuscitate Standard (BLS p. 38)',bls+46],['Deceased Patient Standard (BLS p. 42)',bls+50],
 ['Cardiac Ischemia (ALS p. 51)',als+63],['Acute Cardiogenic Pulmonary Edema (ALS p. 54)',als+66],['Hypoglycemia (ALS p. 56)',als+68],['Bronchoconstriction (ALS p. 24)',als+36],['Analgesia (ALS p. 67)',als+79],['Current Ontario standards index','https://www.ontario.ca/document/patient-care-documents-reference']
]){const p=document.createElement('p'),link=document.createElement('a');link.href=url;link.textContent=label;link.target='_blank';link.rel='noopener noreferrer';p.appendChild(link);$('md-ger-directives').appendChild(p);}
for(const id of ['dashboardTotal','md5QuestionCount']){const el=$(id);if(el)el.textContent=BANK.length.toLocaleString();}
refresh();
window.MD_PCT3_GER_91168={ready:true,version:'9.11.68',nativeWorkflow:true,counts:expected,build,open,errors:[]};
if(window.MED_DADDY_RELEASE){window.MED_DADDY_RELEASE.version='9.11.68';window.MED_DADDY_RELEASE.pct3Geriatrics={questions:175,review:125,lecture:50,highYield:50,scoredMock:28,flaggedMock:2};}
document.title='Med Daddy v9.11.68 — Study Mode';
document.querySelectorAll('span').forEach(el=>{if(/^v\d+\.\d+\.\d+$/.test(el.textContent.trim()))el.textContent='v9.11.68';});
})();
