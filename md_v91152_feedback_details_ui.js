/* Med Daddy v9.11.52 — Click-to-expand wrong-answer teaching, after reveal ONLY.
 * Read existing source-linked q.whyWrong, do not invent rationales.
 * The original quiz engine and its answer, progress, new-only, wrong-only,
 * image and navigation behavior are not replaced.
 */
(()=>{'use strict';
if(window.MD_EXPLAIN_WRONG_OPTIONS_91152?.ready)return;
const registry=window.MD_SAFE_QUESTIONS;
if(!(registry instanceof Map)){
 window.MD_EXPLAIN_WRONG_OPTIONS_91152={ready:false,error:'Safe question registry unavailable'};return;
}
const normal=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
function hasMeaningfulText(v){return typeof v==='string'&&v.trim().length>3;}
function getCurrentQuestion(){
 const questionSelectors=['#question','#questionText','#question-text','#qText','#prompt','#questionPrompt','.question-text','.question-prompt','.question-stem','.qstem','.question'];
 const candidates=[];
 for(const sel of questionSelectors){
  const node=document.querySelector(sel);
  if(node&&node.textContent&&node.textContent.trim().length>15)candidates.push(node.textContent.trim());
 }
 // Some variants put the question in a named container inside the quiz.
 const quizRoot=document.getElementById('quiz')||document.getElementById('quizPage');
 if(quizRoot){
  for(const node of quizRoot.querySelectorAll('h1,h2,h3,p,[data-question-id],.prompt,.qtext')){
   const value=String(node.textContent||'').trim();
   if(value.length>15&&value.length<1200&&candidates.length<35)candidates.push(value);
  }
 }
 const cNorm=candidates.map(normal).filter(Boolean);
 const options=[...registry.values()].filter(q=>q?.prompt&&Array.isArray(q.choices)&&q.choices.length===4);
 for(const displayed of cNorm){
  const match=options.find(q=>normal(q.prompt)===displayed);
  if(match)return match;
 }
 for(const displayed of cNorm){
  const match=options.find(q=>normal(q.prompt).length>=24&&displayed.includes(normal(q.prompt))&&displayed.length<=normal(q.prompt).length+85);
  if(match)return match;
 }
 return null;
}
function findFeedbackPanel(){
 const selectors=['#feedback','#answerFeedback','#answer-feedback','#answerResult','.feedback','.answer-feedback','.answer-result','.quiz-feedback','[data-feedback]'];
 const panels=[];
 for(const sel of selectors){
  for(const el of document.querySelectorAll(sel)){
   const t=String(el.textContent||'');
   if(t.length>10&&t.length<18000&&/why this answer is correct|correct answer\s*:/i.test(t))panels.push(el);
  }
 }
 if(panels.length)return panels.sort((a,b)=>a.textContent.length-b.textContent.length)[0];
 // Use a feedback heading when older/newer quiz styles have no stable container ID.
 for(const heading of document.querySelectorAll('h2,h3,h4,strong')){
  if(!/why this answer is correct/i.test(String(heading.textContent||'')))continue;
  let el=heading.parentElement;
  for(let i=0;i<4&&el;i++,el=el.parentElement){
   const t=el.textContent||'';
   if(/correct answer\s*:/i.test(t)&&t.length<17000)return el;
  }
 }
 return null;
}
const styles=document.createElement('style');
styles.id='md-explain-wrong-options-css-91152';
styles.textContent=
'.md-explain-wrong-91152{margin:16px 0 0;padding:0;border:1px solid #587d96;border-radius:12px;background:#102537;color:#e7f4ff;overflow:hidden}'+
'.md-explain-wrong-91152 summary{display:flex;justify-content:space-between;align-items:center;gap:9px;cursor:pointer;padding:15px 18px;font-size:1rem;font-weight:750;list-style:none;min-height:45px;color:#bde9ff}'+
'.md-explain-wrong-91152 summary::-webkit-details-marker{display:none}'+
'.md-explain-wrong-91152 summary:after{content:"+";font-size:1.28em;color:#afe2ee}'+
'.md-explain-wrong-91152[open] summary:after{content:"−"}'+
'.md-explain-wrong-91152[open] summary{border-bottom:1px solid #3e6175}'+
'.md-explain-wrong-91152 .md-reason-row{padding:12px 16px;border-top:1px solid #2b4b61}'+
'.md-explain-wrong-91152 .md-reason-row:first-child{border-top:none}'+
'.md-explain-wrong-91152 .md-reason-title{font-weight:750;color:#f0d8d8;margin-bottom:5px;overflow-wrap:anywhere}'+
'.md-explain-wrong-91152 .md-reason-text{line-height:1.5;font-size:.94rem;overflow-wrap:anywhere}'+
'.md-explain-wrong-91152 .md-reason-intro{font-size:.88rem;color:#b5cedb;padding:10px 16px 2px}';
document.head.appendChild(styles);
let appended=0;
function enhance(){
 const feedback=findFeedbackPanel();
 if(!feedback||feedback.classList?.contains('hide')||feedback.hasAttribute?.('hidden'))return;
 const q=getCurrentQuestion();
 if(!q||!q.whyWrong||!q.answer||!Array.isArray(q.choices))return;
 const old=feedback.querySelector('.md-explain-wrong-91152');
 if(old){
  if(old.dataset.mdQuestionId===q.id)return;
  old.remove();
 }
 const items=q.choices.map((option,index)=>({
  option,label:'ABCD'[index],reason:q.whyWrong?.[option]
 })).filter(({label,reason})=>label!==q.answer&&hasMeaningfulText(reason));
 if(items.length!==3)return;
 const details=document.createElement('details');
 details.className='md-explain-wrong-91152';
 details.dataset.mdQuestionId=q.id;
 const summary=document.createElement('summary');
 summary.textContent='Why the other three answers are wrong';
 summary.setAttribute('aria-label','Expand explanations for the three incorrect choices');
 details.appendChild(summary);
 const body=document.createElement('div');
 const intro=document.createElement('div');intro.className='md-reason-intro';
 intro.textContent='Compare each alternative with the patient findings or mechanism in the question.';
 body.appendChild(intro);
 for(const item of items){
  const row=document.createElement('div');row.className='md-reason-row';
  const head=document.createElement('div');head.className='md-reason-title';
  head.textContent=item.label+'. '+item.option;
  const explanation=document.createElement('div');explanation.className='md-reason-text';
  explanation.textContent=item.reason;
  row.appendChild(head);row.appendChild(explanation);body.appendChild(row);
 }
 details.appendChild(body);
 feedback.appendChild(details);
 appended++;
}
let scheduled=false;
function schedule(){
 if(scheduled)return;
 scheduled=true;
 const invoke=()=>{scheduled=false;enhance()};
 if(typeof requestAnimationFrame==='function')requestAnimationFrame(invoke);
 else Promise.resolve().then(invoke);
}
const target=document.body||document.documentElement;
const obs=new MutationObserver(mutations=>{
 if(mutations.length&&mutations.every(m=>m.target?.closest?.('.md-explain-wrong-91152')))return;
 schedule();
});
obs.observe(target,{childList:true,subtree:true,characterData:true});
document.addEventListener('click',schedule,true);
schedule();
window.MD_EXPLAIN_WRONG_OPTIONS_91152={
 ready:true,version:'9.11.52',scope:'After-answer feedback for all source-linked questions with 3 separate rationales',
 findCurrent:getCurrentQuestion,refresh:enhance,getCount:()=>appended,dispose:()=>obs.disconnect()
};
})();