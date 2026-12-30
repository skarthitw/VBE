const assert=require('node:assert/strict'),fs=require('node:fs');
const {stories}=require('../content/stories.json'),B=require('../bookmarks.js');
assert.deepEqual(stories.map(s=>s.id),['dhruva','prahlada','sudama','bali','govardhan','gajendra','ambarisha','fruit','yasoda','jada']);
for(const s of stories){
 assert.ok(s.pillar&&s.reflection&&s.mission);
 assert.equal(s.chapters.length,3);
 assert.equal(s.choices.length,4);
 assert.equal(new Set(s.choices.map(c=>c[0])).size,4);
 for(const c of s.chapters)assert.ok(c.question.endsWith('?'));
 assert.deepEqual(B.read(B.serialize([{id:s.id,chapter:2}],stories),stories).positions,[{id:s.id,chapter:2}]);
}
const html=fs.readFileSync('index.html','utf8'),js=fs.readFileSync('stories.js','utf8'),worker=fs.readFileSync('sw.js','utf8');
assert.match(html,/value="young">Ages 10–11/);assert.match(html,/value="older">Ages 12–13/);
assert.match(html,/data-panel="decisions"/);assert.match(html,/id="decision-select"/);
assert.match(js,/function buildDecisionCase/);assert.match(js,/role","status"/);
assert.match(worker,/PREVIOUS="vbe-shell-0.3.4"/);
console.log('PASS: 10 stable story IDs, 30 reflection prompts, 40 distinct decision responses, 10 missions, existing age keys and previous offline cache.');
