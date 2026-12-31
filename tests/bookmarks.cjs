const assert=require("node:assert/strict"),B=require("../bookmarks.js"),{stories}=require("../content/stories.json");
assert.deepEqual(B.read(null,stories),{enabled:false,positions:[]});assert.deepEqual(B.read("invalid",stories),{enabled:false,positions:[]});
let positions=B.mark([],"dhruva",1,stories);positions=B.mark(positions,"prahlada",2,stories);positions=B.mark(positions,"dhruva",2,stories);
assert.deepEqual(positions,[{id:"dhruva",chapter:2},{id:"prahlada",chapter:2}]);
assert.deepEqual(B.read(B.serialize(positions,stories),stories),{enabled:true,positions});
assert.deepEqual(B.clean([{id:"unknown",chapter:0},{id:"dhruva",chapter:3},{id:"dhruva",chapter:-1},{id:"dhruva",chapter:1,secret:"discard"},{id:"dhruva",chapter:2}],stories),[{id:"dhruva",chapter:1}]);
assert.deepEqual(B.remove(positions,"dhruva"),[{id:"prahlada",chapter:2}]);
assert.deepEqual(B.read('{"version":1,"enabled":false,"positions":[{"id":"dhruva","chapter":2}]}',stories),{enabled:false,positions:[]});console.log("PASS: opt-in bookmark default, resume order, per-story positions, validation, completed-story removal and sanitized serialization.");
let expanded=B.mark(positions,"gajendra",1,stories);expanded=B.mark(expanded,"jada",2,stories);
assert.deepEqual(B.read(B.serialize(expanded,stories),stories).positions,[{id:"jada",chapter:2},{id:"gajendra",chapter:1},{id:"dhruva",chapter:2},{id:"prahlada",chapter:2}]);
console.log("PASS: expanded story library preserves prior reading places and resumes new stories.");

const newer=B.mark(expanded,"rantideva",2,stories);assert.deepEqual(B.read(B.serialize(newer,stories),stories).positions,[{id:"rantideva",chapter:2},...expanded]);console.log("PASS: new Rantideva bookmark and all prior reading places retained.");
