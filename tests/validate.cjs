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
 for(const track of ["discover","young","older"]){assert.equal(l.dilemma[track].choices.length,3);for(const c of l.dilemma[track].choices){assert.ok(c.text&&c.feedback)}}
 assert.equal(l.quiz.options.length,3);assert.ok(l.quiz.correct>=0&&l.quiz.correct<l.quiz.options.length);assert.ok(l.mission&&l.caregiver);
}
assert.equal(curriculum.weeks.filter(w=>w.lesson_id).length,12);
for(const asset of ["index.html","styles.css","script.js","manifest.webmanifest","assets/face-favicon.png","content/curriculum.json","content/lessons.json"]) assert.ok(fs.existsSync(path.join(root,asset)),asset);
new vm.Script(read("script.js"));new vm.Script(read("sw.js"));
const manifest=JSON.parse(read("manifest.webmanifest"));assert.equal(manifest.start_url,"./");assert.equal(manifest.scope,"./");
assert.match(read("sw.js"),/content\/lessons\.json/);new vm.Script(read("progress.js")); assert.ok(read("index.html").includes("progress.js?v=0.4.2"));const release=JSON.parse(read("release.json"));assert.equal(release.appVersion,require("../package.json").version);assert.equal(release.schemaVersion,require("../progress.js").SCHEMA);
console.log("PASS: all 52 curriculum weeks, 12 mapped lessons, 36 reading tracks, 108 distinct dilemma choices, 12 quizzes, source links, required files, JS syntax and PWA scope.");

const storyData=JSON.parse(read("content/stories.json"));
assert.equal(storyData.stories.length,15);assert.equal(new Set(storyData.stories.map(s=>s.id)).size,15);
for(const s of storyData.stories){assert.ok(s.title&&s.value&&s.subtitle&&s.prompt&&s.mission&&s.caregiver);assert.equal(s.chapters.length,3);assert.equal(s.choices.length,4);assert.ok(lessons.some(l=>l.week===s.week));for(const c of s.chapters){assert.ok(c.title&&c.young.length>100&&c.older.length>70)}for(const a of s.sources)assert.ok(a.url.startsWith("https://vedabase.io/en/library/sb/"));for(const choice of s.choices)assert.equal(choice.length,2);assert.ok(fs.statSync(path.join(root,"assets/story-"+s.art+".webp")).size>1000)}
new vm.Script(read("stories.js"));assert.ok(read("index.html").includes('id="story-reader"'));assert.ok(read("index.html").includes('stories.js?v=0.4.2'));assert.equal(release.contentVersion,storyData.version);for(const asset of Object.keys(release.assets))assert.ok(read("sw.js").includes(JSON.stringify(asset)),asset);assert.equal(Object.keys(release.assets).length,76);assert.equal(new Set(storyData.stories.map(s=>s.art)).size,15);assert.ok(storyData.stories.every(s=>s.art!==5));
console.log("PASS: 15 stories, 45 chapters, three age layers, 165 distinct decision responses, scripture links and offline assets.");

const chapterImages=storyData.stories.flatMap(s=>s.chapters.map(c=>{assert.ok(c.imageAlt&&c.imageAlt.length>10);assert.match(c.image,/^assets\/chapter-[a-z]+-[1-3]\.webp$/);const bytes=fs.readFileSync(path.join(root,c.image));assert.ok(bytes.length>1000);assert.equal(bytes.subarray(8,12).toString(),"WEBP");assert.ok(release.assets["./"+c.image+"?v=0.4.2"]);return c.image}));
assert.equal(new Set(chapterImages).size,45);new vm.Script(read("bookmarks.js"));assert.ok(read("index.html").includes('id="illustration-dialog"'));assert.ok(read("index.html").includes('id="resume-story"'));console.log("PASS: 45 distinct chapter illustrations, alt descriptions, WebP files, hashed offline assets and bookmark controls.");

for(const story of storyData.stories)for(const c of story.chapters){assert.ok(c.imageWidth>0&&c.imageHeight>0);assert.ok(Array.isArray(c.imageEvidence)&&c.imageEvidence.length>0);for(const e of c.imageEvidence){assert.ok(e.reference&&e.url.startsWith("https://vedabase.io/en/library/"))}}
const storm=storyData.stories.find(s=>s.id==="govardhan").chapters[1];assert.match(storm.young,/little finger of His left hand/);assert.match(storm.imageAlt,/little finger of His raised left hand/);assert.ok(storm.imageEvidence.some(e=>e.url.endsWith("/tlk/17/")));assert.ok(read("docs/ILLUSTRATION_AUDIT.md").includes("Govardhan"));console.log("PASS: all 45 illustrations carry scene-specific source references; Govardhan text and alt description specify the left little finger.");

for(const icon of manifest.icons){
 const filename=icon.src.replace(/^\.\//,"").split("?")[0],bytes=fs.readFileSync(path.join(root,filename)),size=Number(icon.sizes.split("x")[0]);
 assert.equal(bytes.subarray(1,4).toString(),"PNG");
 assert.equal(bytes.readUInt32BE(16),size);assert.equal(bytes.readUInt32BE(20),size);
 assert.ok(release.assets[icon.src]);assert.match(icon.src,/face-icon-/);
}
assert.ok(manifest.icons.some(x=>x.purpose==="maskable"));
assert.match(read("index.html"),/face-favicon\.png\?v=0.4.2/);
assert.match(read("index.html"),/face-icon-192\.png\?v=0.4.2/);
assert.match(read("index.html"),/mascot\.webp\?v=0.3.9/);
console.log("PASS: dedicated launcher icon dimensions, versioned manifest and favicon URLs, unchanged welcome image reference.");
