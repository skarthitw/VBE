"use strict";
// Story positions are opt-in local bookmarks; choices are never retained.
const storyState={stories:[],current:null,chapter:0,positions:[],remember:false};
const chapterArt=c=>"./"+c.image+"?v=0.4.1";
const bookmarkFor=id=>storyState.positions.find(b=>b.id===id);
const storyArt=s=>"./assets/story-"+s.art+".webp?v=0.4.1";
function storyReferences(s){const p=node("p",undefined,"source");p.append("Scripture sources: ");s.sources.forEach((source,i)=>{if(i)p.append(" · ");p.append(sourceLink(source))});p.append(". Original child-friendly retelling, not a quotation. Artwork is an artistic interpretation.");return p}
function renderStories(){$("#story-total").textContent=storyState.stories.length+" illustrated adventures from the Srimad Bhagavatam.";const grid=$("#story-grid");grid.replaceChildren();for(const s of storyState.stories){const card=btn("",()=>openStory(s.id),"story-card");const image=node("img");image.src=storyArt(s);image.alt="";image.width=591;image.height=443;image.loading="lazy";const body=node("span",undefined,"story-card-body");body.append(node("small",s.value+" · "+s.chapters.length+" chapters"),node("strong",s.title),node("span",s.subtitle,"story-description"),node("span",s.pillar,"story-pillar"),node("span",bookmarkFor(s.id)?"Continue · Chapter "+(bookmarkFor(s.id).chapter+1)+" →":"Read story →","story-link"));card.append(image,body);grid.append(card)}const recent=storyState.positions[0],resume=$("#resume-story");resume.hidden=!recent;$("#start").textContent=recent?"Continue reading →":"Read a story →";if(recent){const story=storyState.stories.find(s=>s.id===recent.id);resume.textContent="Continue reading: "+story.title+" · Chapter "+(recent.chapter+1)}$("#clear-reading").disabled=!storyState.positions.length}
function openStory(id,startOver=false){const s=storyState.stories.find(x=>x.id===id);if(!s)return;storyState.current=s;storyState.chapter=startOver?0:(bookmarkFor(id)?.chapter??0);$("#story-value").textContent=s.value;$("#story-title").textContent=s.title;$("#story-subtitle").textContent=s.subtitle;$("#story-sources").replaceChildren(storyReferences(s));recordReadingPlace();renderStoryChapter();showPanel("story-reader");focusStoryChapter()}
// SpeechSynthesis exposes names and locale, not gender. Prefer known Indian English
// women's voice names, but never claim a gender inferred only from a locale.
const indianEnglish=v=>/^en[-_]in$/i.test(v.lang);
const knownIndianFemale=v=>indianEnglish(v)&&/female|woman|heera|neerja|priya|raveena|aditi|lekha|ananya|isha|kavya/i.test(v.name);
function localVoices(){if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window))return [];return speechSynthesis.getVoices().filter(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang)).sort((a,b)=>Number(knownIndianFemale(b))-Number(knownIndianFemale(a))||Number(indianEnglish(b))-Number(indianEnglish(a)))}
function localVoice(){const voices=localVoices();return voices.find(v=>v.voiceURI===$("#story-voice").value)||voices[0]||null}
let currentStorySpeech=null;
function stopStorySpeech(){if(currentStorySpeech&&"speechSynthesis" in window)speechSynthesis.cancel();currentStorySpeech=null;const button=document.querySelector("#story-audio");if(button)button.textContent="Listen to chapter"}
function updateStoryAudio(){
 const button=$("#story-audio"),select=$("#story-voice"),label=$("#voice-label"),note=$("#voice-note"),voices=localVoices(),old=select.value,active=storyState.chapter<(storyState.current?.chapters.length||0);
 select.replaceChildren();
 for(const v of voices){const option=node("option",v.name+" ("+v.lang+")");option.value=v.voiceURI;select.append(option)}
 if(voices.some(v=>v.voiceURI===old))select.value=old;
 const v=localVoice();button.hidden=!active||!v;label.hidden=!active||!v;
 note.textContent=!active?"":!v?"No offline English narration voice is available on this device.":knownIndianFemale(v)?"Indian English voice selected · slow narration":indianEnglish(v)?"Indian English voice selected · voice gender depends on your device.":"Indian English voice unavailable or not selected. Choose an installed voice above.";
}
// Every child receives the complete, accessible narrative. Older tracks add meaning, not missing events.
function storyReading(c,track){
 const layers=[{heading:null,text:c.immersive.story}];
 if(track!=="discover")layers.push({heading:"Understand the pastime",text:c.immersive.reflect});
 if(track==="older")layers.push({heading:"Look a little deeper",text:c.older+"\n\n"+c.immersive.transform});
 return layers;
}
function appendStoryReading(page,c,track){
 for(const layer of storyReading(c,track)){
  const target=layer.heading?node("aside",undefined,"story-depth"):page;
  if(layer.heading)target.append(node("strong",layer.heading));
  for(const paragraph of layer.text.split(/\n\s*\n/))target.append(node("p",paragraph,layer.heading?undefined:"story-narrative"));
  if(layer.heading)page.append(target);
 }
}
function speakStory(){if(currentStorySpeech){stopStorySpeech();return}const s=storyState.current,c=s?.chapters[storyState.chapter],v=localVoice();if(!c||!v)return;const utterance=new SpeechSynthesisUtterance(c.title+". "+storyReading(c,state.track).map(layer=>layer.text).join("\n\n"));utterance.voice=v;utterance.lang=v.lang;utterance.rate=.80;utterance.pitch=1;utterance.onend=utterance.onerror=()=>{if(currentStorySpeech===utterance){currentStorySpeech=null;$("#story-audio").textContent="Listen to chapter"}};currentStorySpeech=utterance;$("#story-audio").textContent="Stop listening";speechSynthesis.speak(utterance)}
function renderStoryChapter(){stopStorySpeech();const s=storyState.current;if(!s)return;const i=storyState.chapter,c=s.chapters[i],page=$("#chapter-body");const references=storyReferences(s);if(c?.imageEvidence?.length){const ep=node("p",undefined,"source");ep.append("Illustration check: ");c.imageEvidence.forEach((ref,j)=>{if(j)ep.append(" · ");ep.append(sourceLink(ref))});$("#story-sources").replaceChildren(references,ep)}else $("#story-sources").replaceChildren(references);$("#chapter-count").textContent=c?"Chapter "+(i+1)+" of "+s.chapters.length:"Story complete";const tabs=$("#chapter-tabs");tabs.replaceChildren();s.chapters.forEach((chapter,j)=>{const b=btn(String(j+1),()=>{goToStoryChapter(j)});b.setAttribute("aria-label","Chapter "+(j+1)+": "+chapter.title);if(i===j)b.setAttribute("aria-current","step");tabs.append(b)});page.replaceChildren();const heading=node("h3",c?c.title:"What stays with you?");heading.tabIndex=-1;page.append(heading);
if(c){const figure=node("figure",undefined,"chapter-illustration"),image=node("img");image.src=chapterArt(c);image.alt=c.imageAlt;image.loading="eager";image.decoding="async";image.width=c.imageWidth;image.height=c.imageHeight;figure.append(image,btn("View full illustration",()=>openIllustration(c),"illustration-open"));if(c.imageNote)figure.append(node("figcaption",c.imageNote,"illustration-caption"));page.append(figure);appendStoryReading(page,c,state.track);const question=node("aside",undefined,"chapter-question");question.append(node("strong",state.track==="discover"?"Think about the story":state.track==="older"?"Explore the deeper meaning":"Pause and reflect"),node("p",state.track==="discover"?c.discoverQuestion:state.track==="older"?c.transformQuestion:c.question));page.append(question)}
else{const mascot=node("img",undefined,"celebration-mascot");mascot.src="./assets/mascot.webp?v=0.3.9";mascot.alt="";mascot.width=88;mascot.height=88;page.append(mascot,node("p","The story is complete. Explore an optional dilemma and a practical mission, or return to Story World."),buildDecisionCase(s),btn("Explore the related Wisdom Lab activity",()=>openLesson(s.week),"secondary"))}
$("#story-restart").hidden=i===0;$("#story-prev").disabled=i===0;$("#story-next").textContent=!c?"Back to story world":i===s.chapters.length-1?"Finish story →":"Next chapter →";updateStoryAudio()}
// Modern fictional applications are separate from the scriptural retellings.
function buildDecisionCase(s,track=state.track){
 const scenario=track==="discover"?s.discoverCase:track==="older"?s.transformCase:s;
 const level={discover:"Discover · Ages 8–9",young:"Reflect · Ages 10–11",older:"Transform · Ages 12–13"}[track];
 const section=node("section",undefined,"decision-content");
 section.append(node("p",level+" · "+s.value,"decision-kicker"),node("h3","What would you do?"),node("p","Fictional everyday situation: "+scenario.prompt));
 const choices=node("div",undefined,"choices"),feedback=node("div",undefined,"feedback");
 feedback.setAttribute("role","status");feedback.textContent="Choose any response to explore its consequences.";
 for(const [label,response] of scenario.choices){const b=btn(label,()=>{choices.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));feedback.replaceChildren(node("strong","Consider the consequence"),node("p",response))});b.setAttribute("aria-pressed","false");choices.append(b)}
 const reflection=node("aside",undefined,"chapter-question");
 reflection.append(node("strong",track==="discover"?"Think about your choice":track==="older"?"Consider the values and consequences":"Think one step further"),node("p",scenario.reflection));
 const additional=track==="older"?scenario.extraReflections:track==="young"?[s.reflectExtra]:[];
 if(additional.length){const list=node("ul",undefined,"reflection-list");for(const q of additional)list.append(node("li",q));reflection.append(list)}
 const mission=node("section",undefined,"life-mission");
 mission.append(node("h4",track==="older"?"Your practice mission":"Your real-life mission"),node("p",scenario.mission),node("p","Optional, offline and safe. Ask a trusted adult for help if needed. No reporting or scoring.","muted"));
 section.append(choices,feedback,reflection,mission);
 const outcome=track==="discover"?s.discoverOutcome:track==="young"?s.reflectOutcome:scenario.outcome;section.append(node("p","Learning goal: "+outcome,"muted"));
 return section;
}
function renderDecisionLab(){
 const select=$("#decision-select"), current=select.value;
 select.replaceChildren();
 for(const s of storyState.stories){const option=node("option",s.title+" — "+s.value);option.value=s.id;select.append(option)}
 if(storyState.stories.some(s=>s.id===current))select.value=current;
 renderSelectedDecision();
}
function renderSelectedDecision(){
 const s=storyState.stories.find(x=>x.id===$("#decision-select").value);
 if(!s)return;
 const title=node("h3",s.title);const read=btn("Read the related story",()=>openStory(s.id),"secondary");
 $("#decision-case").replaceChildren(title,buildDecisionCase(s),read,storyReferences(s));
}
function focusStoryChapter(){$("#chapter-body h3")?.focus({preventScroll:true})}
function readingStatus(message){$("#reading-status").textContent=message}
function loadReadingPlaces(){try{const stored=VBEBookmarks.read(localStorage.getItem(VBEBookmarks.KEY),storyState.stories);storyState.remember=stored.enabled;storyState.positions=stored.positions}catch{readingStatus("Device storage unavailable. Reading places will stay in this session.");$("#remember-reading").disabled=true}$("#remember-reading").checked=storyState.remember}
function saveReadingPlaces(){try{if(storyState.remember)localStorage.setItem(VBEBookmarks.KEY,VBEBookmarks.serialize(storyState.positions,storyState.stories));else localStorage.removeItem(VBEBookmarks.KEY);return true}catch{readingStatus("Could not change device storage. Your reading places are available in this session; previous device records may remain.");return false}}
function recordReadingPlace(){const s=storyState.current;if(!s)return;storyState.positions=storyState.chapter<s.chapters.length?VBEBookmarks.mark(storyState.positions,s.id,storyState.chapter,storyState.stories):VBEBookmarks.remove(storyState.positions,s.id);if(storyState.remember)saveReadingPlaces()}
function goToStoryChapter(chapter){const s=storyState.current;if(!s||chapter<0||chapter>s.chapters.length)return;storyState.chapter=chapter;recordReadingPlace();renderStoryChapter();focusStoryChapter();$("#story-reader").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
function nextStoryChapter(){const s=storyState.current;if(!s)return;if(storyState.chapter===s.chapters.length){showPanel("stories");$("#story-grid button")?.focus({preventScroll:true});return}goToStoryChapter(storyState.chapter+1)}
function openIllustration(c){const dialog=$("#illustration-dialog");if(typeof dialog.showModal!=="function")return;$("#illustration-title").textContent=c.title;const image=$("#illustration-full");image.src=chapterArt(c);image.alt=c.imageAlt;dialog.showModal();$("#close-illustration").focus()}
function wireStories(){
 $("#decision-select").addEventListener("change",renderSelectedDecision);
 $("#story-back").addEventListener("click",()=>{showPanel("stories");$("#story-grid button")?.focus({preventScroll:true})});
 $("#story-next").addEventListener("click",nextStoryChapter);
 $("#story-prev").addEventListener("click",()=>goToStoryChapter(storyState.chapter-1));
 $("#story-restart").addEventListener("click",()=>goToStoryChapter(0));
 $("#story-audio").addEventListener("click",speakStory);
 $("#story-voice").addEventListener("change",()=>{stopStorySpeech();updateStoryAudio()});
 $("#resume-story").addEventListener("click",()=>{const recent=storyState.positions[0];if(recent)openStory(recent.id)});
 $("#remember-reading").addEventListener("change",e=>{storyState.remember=e.target.checked;if(saveReadingPlaces())readingStatus(storyState.remember?"Reading places remembered on this device.":"Remembered reading places removed; current session stays available.")});
 $("#clear-reading").addEventListener("click",()=>{storyState.positions=[];if(saveReadingPlaces())readingStatus("Reading places cleared.");renderStories()});
 $("#close-illustration").addEventListener("click",()=>$("#illustration-dialog").close());
 if("speechSynthesis" in window)speechSynthesis.addEventListener("voiceschanged",updateStoryAudio);
 window.addEventListener("pagehide",stopStorySpeech);
 let touch=null;const page=$("#chapter-body");page.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"&&!e.target.closest("button,a,summary,input"))touch={x:e.clientX,y:e.clientY,id:e.pointerId}});
 page.addEventListener("pointercancel",()=>{touch=null});page.addEventListener("pointerup",e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;if(dx<0)nextStoryChapter();else goToStoryChapter(storyState.chapter-1)});
}
function renderStoryAdults(){const t=$("#story-adult-list");t.replaceChildren();for(const s of storyState.stories){const d=node("details");d.append(node("summary",s.title+" — "+s.value),storyReferences(s),node("p",s.caregiver));t.append(d)}}
