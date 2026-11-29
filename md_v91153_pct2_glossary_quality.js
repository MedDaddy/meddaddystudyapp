/* Med Daddy v9.11.53 — fix reservoir question and exclude templated association questions from recommended graded practice.
   The 441 authored glossary questions remain in source, but the unreviewed templates are not served in exams.
*/
(()=>{'use strict';
if(window.MD_PCT2_GLOSSARY_QUALITY_91153)return;
const bank=window.MD_PCT2_REVIEW_KEYWORDS_1146;
const errors=[];
if(!bank?.ready||bank.questions.length!==441){window.MD_PCT2_GLOSSARY_QUALITY_91153={ready:false,errors:['Original keyword bank not ready']};return;}
const byId=new Map(bank.questions.map(q=>[q.id,q]));
const normal=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const repairs=[{"id":"117-1","letter":"D","prompt":"Investigators find that wild rodents carry a pathogen year after year, allowing it to persist even when no human infections are reported. What role do the rodents play in the chain of infection?","choices":["Portal of exit","Portal of entry","Mode of transmission","Reservoir"],"why":"A reservoir is the animal population, person or environment where an infectious agent normally survives and can multiply. These rodents maintain the pathogen between human cases. They are not a portal into or out of a host.","wrong":["The portal of exit is how an organism LEAVES its host, for example respiratory secretions. This describes a site of persistence, not the exit route.","The portal of entry is how a pathogen ENTERS a new host, such as broken skin. The rodent population is not an entry route.","The mode of transmission describes HOW organisms reach another host, for example a bite or contaminated object. It is different from the animals maintaining the pathogen."]},{"id":"117-2","letter":"D","prompt":"Legionella bacteria survive and multiply inside a poorly maintained building water system between outbreaks. What role does the water system play in the chain of infection?","choices":["Susceptible host","Portal of entry","Respiratory droplet route","Environmental reservoir"],"why":"The plumbing is an environmental RESERVOIR because Legionella can persist and multiply there. Contaminated aerosol could later carry organisms to a person, but the water system is where the bacteria are maintained.","wrong":["The susceptible host is the person or animal at risk of acquiring infection, not the water system sustaining bacteria.","The portal of entry is the route Legionella takes into a person, such as inhalation of contaminated aerosol, not its habitat.","Respiratory-droplet spread is not what this question describes; it asks where the bacteria survive between outbreaks."]},{"id":"117-3","letter":"B","prompt":"In the West Nile virus cycle, infected birds sustain the virus, while mosquitoes pass it between birds and sometimes to people. Which pairing correctly identifies reservoir and vector?","choices":["Mosquitoes are the reservoir; birds are the vector","Birds are the reservoir; mosquitoes are the vector","Birds are the portal of entry; mosquitoes are the portal of exit","Humans are the maintenance reservoir; mosquitoes are susceptible hosts"],"why":"Birds are major reservoir/amplifying hosts for West Nile virus and mosquitoes are the living VECTORS transmitting it by bite. A reservoir sustains the pathogen; a vector carries it between hosts. Humans are generally dead-end hosts.","wrong":["This reverses the main roles: infected birds amplify the virus and mosquitoes transmit it by biting.","Portals of entry and exit are routes through body barriers, not entire animals. Birds support viral circulation and mosquitoes carry it.","Humans are generally dead-end hosts for West Nile, and mosquitoes are the vectors transmitting the virus, not the reservoir/susceptible-host pair stated."]}];
for(const c of repairs){
 const id='PCT2-FINAL-KEYWORD-1146-'+c.id+'-R48';
 const q=byId.get(id);
 if(!q){errors.push('Missing '+id);continue;}
 if(q.answer!==c.letter||c.choices.length!==4||new Set(c.choices.map(normal)).size!==4||c.wrong.length!==3){errors.push('Invalid correction '+id);continue;}
 const wrong=c.choices.filter((choice,i)=>'ABCD'[i]!==c.letter);
 const whyWrong=Object.fromEntries(wrong.map((choice,i)=>[choice,c.wrong[i]]));
 if(c.choices.some(v=>normal(v).length>=7&&normal(c.prompt).includes(normal(v)))){errors.push('Answer echo '+id);continue;}
 q.id=q.id.replace('-R48','-R53');q.prompt=c.prompt;q.choices=c.choices;q.whyCorrect=c.why;q.explanation=c.why;q.whyWrong=whyWrong;q.qaStatus='individually-rewritten';
}
let held=0;
for(const q of bank.questions){
 if(q.id.endsWith('-3-R48')&&q.prompt.includes('Which additional clinical association or mechanism would most strongly support this interpretation?')){
   q.qaHold=true;q.qaHoldReason='Generic association question with mismatched alternatives; awaiting individual editorial rewrite';held++;
 }
}
const approved=bank.questions.filter(q=>!q.qaHold);
if(new Set(bank.questions.map(q=>q.id)).size!==441)errors.push('Duplicate question IDs');
if(new Set(bank.questions.map(q=>normal(q.prompt))).size!==441)errors.push('Duplicate stems');
for(const q of bank.questions){
 if(new Set(q.choices.map(normal)).size!==4)errors.push('Repeated option '+q.id);
 if(q.choices.some(x=>normal(x).length>=7&&normal(q.prompt).includes(normal(x))))errors.push('Question leaks option '+q.id);
 if(q.choices.some((x,i)=>'ABCD'[i]!==q.answer&&!q.whyWrong?.[x]))errors.push('Missing rationale '+q.id);
}
for(const term of bank.terms)if(approved.filter(q=>q.keyword===term).length<2)errors.push('Too few reviewed questions for '+term);
window.MD_PCT2_GLOSSARY_QUALITY_91153={ready:errors.length===0,rewritten:repairs.length,held,approvedForPractice:approved.length,totalVocabulary:bank.questions.length,termCoverage:bank.terms.length,errors};
if(errors.length)console.error('Glossary QA issue',errors);
})();