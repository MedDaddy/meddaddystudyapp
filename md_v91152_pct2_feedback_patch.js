/* Med Daddy v9.11.52 — Source-indexed contact transmission correction and
 * meaningful after-answer explanations for PCT II instructor vocabulary.
 * Corrects the ambiguous contaminated-equipment vs common-vehicle item.
 * Retains correct-letter placement, all 147 term sets, and the original sources.
 * DO NOT change any live quiz question already in progress; start new quiz.
 */
(()=>{'use strict';
if(window.MD_PCT2_FEEDBACK_91152)return;
const words=window.MD_PCT2_REVIEW_KEYWORDS_1146;
const terms=[...(window.MD_PCT2_REVIEW_TERMS_A_1146||[]),...(window.MD_PCT2_REVIEW_TERMS_B_1146||[]),...(window.MD_PCT2_REVIEW_TERMS_C_1146||[])];
const byTerm=new Map(terms.map(item=>[item[0],item]));
const errors=[];
if(!words?.ready||words.questions.length!==441)errors.push('Instructor vocabulary question source unavailable');
const idx=new Map((words?.questions||[]).map(q=>[q.id,q]));
const normalize=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const fix=(oldId,edited)=>{
 const q=idx.get(oldId);
 if(!q){errors.push('Not found: '+oldId);return}
 if(q.answer!==edited.answer){errors.push('Unexpected existing key '+oldId);return}
 const options=edited.choices;
 if(new Set(options.map(normalize)).size!==4||options['ABCD'.indexOf(edited.answer)]!==edited.correct){errors.push('Invalid keyed options '+oldId);return}
 if(options.some(v=>normalize(v).length>=7&&normalize(edited.prompt).includes(normalize(v)))){errors.push('Choice echoed in stem '+oldId);return}
 q.id=q.id.replace(/-R48$/,'-R52');
 q.prompt=edited.prompt;q.choices=options;q.whyCorrect=edited.why;
 q.explanation=edited.why;q.whyWrong=edited.whyWrong;
 q.questionQA='v9.11.52 hand-verified: indirect contact vs common vehicle';
};
fix('PCT2-FINAL-KEYWORD-1146-022-1-R48',{
 answer:'C',correct:'Contact transmission',
 prompt:'A medic gets blood from a patient’s wound on their uncovered hand. The medic then directly touches the next patient without hand hygiene. Which major route of infection transmission is occurring?',
 choices:['Vector-borne transmission','Common-vehicle transmission','Contact transmission','Airborne transmission'],
 why:'This is contact transmission: organisms move from an infected or contaminated source through physical touch. Contact can be direct (person-to-person) or indirect (through contaminated hands, gloves, patient-care devices or surfaces). The immediate prevention steps are appropriate hand hygiene, fresh PPE and cleaning reusable equipment.',
 whyWrong:{
  'Vector-borne transmission':'A vector is a living transmitter, such as a mosquito spreading West Nile virus. No arthropod or other vector is involved.',
  'Common-vehicle transmission':'A common vehicle is a shared contaminated source, such as one food supply, multidose vial or IV fluid used for multiple recipients. The scenario describes transmission by touch between successive patient encounters.',
  'Airborne transmission':'Airborne spread occurs when infectious particles remain suspended in the air and are inhaled. Here the pathway is physical touch, not inhalation.'
 }
});
fix('PCT2-FINAL-KEYWORD-1146-022-2-R48',{
 answer:'B',correct:'Indirect contact transmission',
 prompt:'After treating a patient with a draining wound, a paramedic fails to change contaminated gloves before touching another patient. Which specific route of transmission best describes the risk?',
 choices:['Direct contact transmission between the two patients','Indirect contact transmission','Common-vehicle transmission from a shared contaminated infusion','Droplet transmission'],
 why:'B is correct because the contaminated gloves act as the intermediary (a fomite) carrying organisms from one patient encounter to another. That makes this INDIRECT CONTACT transmission. The important distinction is that contact transmission includes both direct touch and indirect contact through contaminated hands, gloves or equipment. Change gloves between patients, perform hand hygiene and disinfect reusable devices. Common-vehicle outbreaks instead involve a shared contaminated source—such as a multidose medication vial, food, water, or infusion—exposing multiple people.',
 whyWrong:{
  'Direct contact transmission between the two patients':'Direct contact between the two patients would require their bodies to touch. Here the organisms travel via an intermediate object—the clinician’s contaminated gloves—so this is indirect contact.',
  'Common-vehicle transmission from a shared contaminated infusion':'A single contaminated IV solution, food item or multidose vial exposing multiple recipients is a common vehicle. No shared infusion or similar common-source exposure is described. The intermediary here is the clinician’s contaminated gloves.',
  'Droplet transmission':'Droplets from coughs or sneezes contacting mucous membranes characterize droplet transmission. This scenario involves contaminated gloves contacting another patient rather than respiratory particles.'
 }
});
fix('PCT2-FINAL-KEYWORD-1146-022-3-R48',{
 answer:'B',correct:'Remove the gloves, perform hand hygiene and clean contaminated equipment before the next patient',
 prompt:'A medic has just treated a patient with an infectious draining wound. Which action most directly interrupts indirect contact transmission before assessing the next patient?',
 choices:[
  'Change gloves but omit hand hygiene after removing the soiled pair',
  'Remove the gloves, perform hand hygiene and clean contaminated equipment before the next patient',
  'Rely on a surgical mask while leaving touched equipment uncleaned',
  'Use a respirator instead of cleaning contaminated surfaces'],
 why:'Indirect contact is interrupted by removing contaminated gloves, performing hand hygiene, and cleaning or disinfecting equipment between patients. Gloves do NOT replace hand hygiene. The right intervention targets the contaminated hands and surfaces actually carrying organisms.',
 whyWrong:{
  'Change gloves but omit hand hygiene after removing the soiled pair':'Removing gloves can contaminate hands; hand hygiene remains essential even when clean gloves are about to be worn.',
  'Rely on a surgical mask while leaving touched equipment uncleaned':'A mask may address some respiratory exposures, but it cannot remove organisms from hands or equipment and does not replace cleaning.',
  'Use a respirator instead of cleaning contaminated surfaces':'Airborne respiratory protection is not a substitute for hand hygiene and disinfection when the transmission route is contact.'
 }
});
let strengthened=0;
for(const q of words?.questions||[]){
 const item=byTerm.get(q.keyword);
 if(!item){errors.push('Missing definition for '+q.keyword);continue}
 if(q.questionQA)continue;
 const [, ,definition,presentation,distinction]=item;
 if(q.id.endsWith('-1-R48')){
  q.whyCorrect='The correct term is '+q.keyword+': '+definition+'. The distinguishing detail for an exam is that '+distinction+'.';
  q.explanation=q.whyCorrect;strengthened++;
 }else if(q.id.endsWith('-2-R48')){
  q.whyCorrect='The clinical clue is: '+presentation+'. That best supports '+q.keyword+', meaning '+definition+'. Another useful distinction: '+distinction+'.';
  q.explanation=q.whyCorrect;strengthened++;
 }
}
const questions=words?.questions||[];
if(new Set(questions.map(q=>q.id)).size!==441)errors.push('Question ID collision after correction');
if(new Set(questions.map(q=>normalize(q.prompt))).size!==441)errors.push('Question stem repeated after correction');
for(const q of questions){
 if(q.choices.some(v=>normalize(v).length>=7&&normalize(q.prompt).includes(normalize(v))))errors.push('Answer echoed into prompt '+q.id);
 if(new Set(q.choices.map(normalize)).size!==4)errors.push('Same option repeated '+q.id);
 if(q.choices.some((v,i)=>'ABCD'[i]!==q.answer&&!q.whyWrong?.[v]))errors.push('Missing wrong rationale '+q.id);
}
window.MD_PCT2_FEEDBACK_91152={ready:errors.length===0,correctedQuestions:3,strengthenedExplanations:strengthened,source:'PHAC healthcare infection prevention: contact and common vehicle transmission',errors};
if(errors.length)console.error('v9.11.52 PCT II correction blocked',errors);
})();