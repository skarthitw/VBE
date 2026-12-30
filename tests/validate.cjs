const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,"..");
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const curriculum=JSON.parse(read("content/curriculum.json"));
const {lessons}=JSON.parse(read("content/lessons.json"));
assert.equal(curriculum.weeks.length,52);
assert.deepEqual(curriculum.weeks.map(w=>w.week),Array.from({length:52},(_,i)=>i+1));
assert.equal(lessons.length,12);
assert.equal(new Set(lessons.map(l=>l.week)).size,12);
for(const l of lessons){
 const w=curriculum.weeks[l.week-1];assert.equal(w.lesson_id,l.week);assert.equal(w.value,l.value);assert.equal(w.world,l.world);
 assert.ok(l.source.url.startsWith("https://vedabase.io/en/library/"));assert.equal(w.scripture_reference,l.source.reference);
 assert.ok(l.story.young.length>70);assert.ok(l.story.older.length>l.story.young.length);assert.notEqual(l.story.young,l.story.older);
 assert.notEqual(l.dilemma.young.prompt,l.dilemma.older.prompt);
 for(const track of ["young","older"]){assert.equal(l.dilemma[track].choices.length,3);for(const c of l.dilemma[track].choices){assert.ok(c.text&&c.feedback)}}
 assert.equal(l.quiz.options.length,3);assert.ok(l.quiz.correct>=0&&l.quiz.correct<l.quiz.options.length);assert.ok(l.mission&&l.caregiver);
}
assert.equal(curriculum.weeks.filter(w=>w.lesson_id).length,12);
for(const asset of ["index.html","styles.css","script.js","manifest.webmanifest","assets/icon.svg","content/curriculum.json","content/lessons.json"]) assert.ok(fs.existsSync(path.join(root,asset)),asset);
new vm.Script(read("script.js"));new vm.Script(read("sw.js"));
const manifest=JSON.parse(read("manifest.webmanifest"));assert.equal(manifest.start_url,"./");assert.equal(manifest.scope,"./");
assert.match(read("sw.js"),/content\/lessons\.json/);new vm.Script(read("progress.js")); assert.ok(read("index.html").includes("progress.js?v=0.3.0"));const release=JSON.parse(read("release.json"));assert.equal(release.appVersion,require("../package.json").version);assert.equal(release.schemaVersion,require("../progress.js").SCHEMA);
console.log("PASS: all 52 curriculum weeks, 12 mapped lessons, 24 differentiated tracks, 72 choices, 12 quizzes, source links, required files, JS syntax and PWA scope.");
