const assert=require('node:assert/strict'),fs=require('node:fs');
const {stories}=require('../content/stories.json'),B=require('../bookmarks.js');
assert.deepEqual(stories.map(s=>s.id),['dhruva','prahlada','sudama','bali','govardhan','gajendra','ambarisha','fruit','yasoda','jada','rantideva','narada','kaliya','wives','pariksit']);
for(const s of stories){
 assert.ok(s.pillar&&s.reflection&&s.mission);
 assert.equal(s.chapters.length,3);
 assert.equal(s.choices.length,4);
 assert.equal(new Set(s.choices.map(c=>c[0])).size,4);
 for(const c of s.chapters){assert.ok(c.question.endsWith('?'));assert.ok(c.discover.length>45&&c.discover.length<c.young.length);assert.ok(c.discoverQuestion.endsWith('?'));}
 assert.equal(s.discoverCase.choices.length,3);assert.ok(s.discoverCase.reflection&&s.discoverCase.mission);
 assert.deepEqual(B.read(B.serialize([{id:s.id,chapter:2}],stories),stories).positions,[{id:s.id,chapter:2}]);
}
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('stories.js','utf8'),worker=fs.readFileSync('sw.js','utf8');
assert.match(html,/value="discover">Ages 8–9/);assert.match(html,/value="young" selected>Ages 10–11/);assert.match(html,/value="older">Ages 12–13/);
assert.match(html,/data-panel="decisions"/);assert.match(html,/id="decision-select"/);
assert.match(js,/function buildDecisionCase/);assert.match(js,/role","status"/);
assert.match(worker,/PREVIOUS="vbe-shell-0.3.9"/);
console.log('PASS: 15 stable story IDs, 45 reflection prompts, 60 distinct decision responses, 15 missions, existing age keys and previous offline cache.');

const {lessons}=require("../content/lessons.json");for(const l of lessons){assert.ok(l.story.discover.length>35&&l.story.discover.length<l.story.young.length);assert.ok(l.discoverQuestion.endsWith("?")&&l.discoverMission)}
const P=require("../progress.js");const r=P.record(true,["week-001"],"discover");assert.equal(r.track,"young");assert.equal(r.level,"discover");assert.deepEqual(P.validateRecord(r),r);const backup=P.makeBackup(["week-001"],"discover");assert.deepEqual(P.parseBackup(JSON.stringify(backup)),backup);assert.deepEqual(P.validateRecord({schemaVersion:1,enabled:true,completed:["week-001"],track:"older"}),{schemaVersion:1,enabled:true,completed:["week-001"],track:"older"});console.log("PASS: 45 simplified chapter readings and questions, 15 decision scenarios and missions, 12 compact Wisdom Lab lessons and compatible Discover preference round-trip.");
for(const s of stories){
 const cases=[s.discoverCase,s,s.transformCase];
 assert.equal(new Set(cases.map(x=>x.prompt)).size,3);
 assert.equal(new Set(cases.map(x=>x.mission)).size,3);
 assert.equal(new Set(cases.map(x=>x.reflection)).size,3);
 assert.equal(s.transformCase.choices.length,4);
 assert.equal(new Set(s.transformCase.choices.map(c=>c[0])).size,4);
 assert.equal(s.transformCase.extraReflections.length,3);
 assert.ok(s.transformCase.outcome&&s.reflectExtra.endsWith("?"));
 for(const c of s.chapters){assert.ok(c.transformQuestion.endsWith("?"));assert.equal(new Set([c.discoverQuestion,c.question,c.transformQuestion]).size,3)}
}
for(const l of lessons){
 const d=l.dilemma;
 assert.equal(new Set([d.discover.prompt,d.young.prompt,d.older.prompt]).size,3);
 assert.equal(d.discover.choices.length,3);
 assert.equal(new Set([l.discoverQuestion,l.reflectQuestion,l.transformQuestion]).size,3);
 assert.equal(new Set([l.discoverMission,l.mission,l.transformMission]).size,3);
 assert.ok(l.reflectQuestion.endsWith("?")&&l.transformQuestion.endsWith("?"));
}
console.log("PASS: independent decision prompts, reflections and missions across all 45 story/36 Wisdom Lab cases, 135 age-specific chapter prompts, 60 additional reflection questions.");

for(const s of stories)assert.equal(new Set([s.discoverOutcome,s.reflectOutcome,s.transformCase.outcome]).size,3);for(const l of lessons)assert.equal(new Set(Object.values(l.learningOutcomes)).size,3);console.log("PASS: distinct learning goals for all 81 story and Wisdom Lab level experiences.");

const vm=require("node:vm");
const context=vm.createContext({});
vm.runInContext(js.slice(0,js.indexOf('function speakStory()')),context);
const reading=vm.runInContext('storyReading',context);
const counts={discover:[],young:[],older:[]};
for(const s of stories)for(const c of s.chapters){
 assert.ok(c.immersive.story.split(/\n\s*\n/).length>=3);
 for(const [track,layers] of [["discover",1],["young",2],["older",3]]){
  const parts=reading(c,track);
  assert.equal(parts.length,layers);
  assert.equal(parts[0].text,c.immersive.story);
  counts[track].push(parts.map(p=>p.text).join(" ").trim().split(/\s+/).length);
 }
 assert.ok(counts.discover.at(-1)>=180);
 assert.ok(counts.young.at(-1)>counts.discover.at(-1));
 assert.ok(counts.older.at(-1)>counts.young.at(-1));
}
assert.match(js,/appendStoryReading\(page,c,state.track\)/);
assert.match(js,/storyReading\(c,state.track\)\.map\(layer=>layer.text\)/);
console.log("PASS: 45 immersive chapters; full story in every age track, progressive depth, same reading and narration.");
