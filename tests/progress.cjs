"use strict";
const assert=require("node:assert/strict"),P=require("../progress.js");
const raw=JSON.stringify({enabled:true,completed:[1,5,12]});
assert.deepEqual(P.parseLegacy(raw),{schemaVersion:1,enabled:true,completed:["week-001","week-005","week-012"],track:null});
assert.throws(()=>P.parseLegacy(JSON.stringify({enabled:true,completed:[99]})));
assert.equal(P.parseLegacy(null),null);
assert.equal(P.toWeek(P.toId(52)),52);
assert.equal(P.toId(53),null);
assert.throws(()=>P.normalizeIds(["week-999"]));
const backup=P.makeBackup(["week-005","week-001","week-005"],"older");
assert.deepEqual(P.parseBackup(JSON.stringify(backup)),backup);
assert.deepEqual(P.mergeIds(["week-001","week-007"],backup.completed),["week-001","week-005","week-007"]);
for(const invalid of ["bad",JSON.stringify({...backup,schemaVersion:99}),JSON.stringify({...backup,completed:["week-000"]}),JSON.stringify({...backup,track:"unknown"})," ".repeat(65537)])assert.throws(()=>P.parseBackup(invalid));
assert.deepEqual(P.record(false,["week-001"],"older"),{schemaVersion:1,enabled:false,completed:[],track:null});
// Transaction simulation: tests the ordering and failure handling of the migration adapter.
// This is not a replacement for a real-device IndexedDB integration test.
function mockDb(initial=null,fail=false){let value=initial,commits=0;return{get value(){return value},get commits(){return commits},transaction(_store,mode){let req={},candidate;const tx={objectStore:()=>({get:()=>req,put:v=>{candidate=v}})};queueMicrotask(()=>{if(fail&&mode==="readwrite"){tx.error=Error("simulated write failure");tx.onerror();return}if(mode==="readwrite"){value=candidate;commits++}else req.result=value;tx.oncomplete()});return tx}}}
function mockLocal(initial=raw){let value=initial,removals=0;return{get value(){return value},get removals(){return removals},getItem:()=>value,removeItem:()=>{value=null;removals++}}}
(async()=>{
 const storage=mockLocal(),db=mockDb();const a=await P.migrate(db,storage);assert.equal(a.migrated,true);assert.equal(db.commits,1);assert.equal(storage.value,null);assert.deepEqual(db.value.completed,["week-001","week-005","week-012"]);
 const again=await P.migrate(db,storage);assert.equal(again.migrated,false);assert.deepEqual(again.progress,a.progress);assert.equal(db.commits,1);
 const failingLegacy=mockLocal(),failingDb=mockDb(null,true);await assert.rejects(P.migrate(failingDb,failingLegacy));assert.equal(failingLegacy.value,raw);assert.equal(failingLegacy.removals,0);
 const malformed=mockLocal("bad"),empty=mockDb();const result=await P.migrate(empty,malformed);assert.ok(result.legacyWarning);assert.equal(malformed.value,"bad");
 await P.save(db,storage,P.record(false,[],null));assert.equal(db.value.enabled,false);assert.deepEqual(db.value.completed,[]);assert.equal(storage.value,null);
 const stale=mockLocal();const tombstone=await P.migrate(db,stale);assert.equal(tombstone.progress.enabled,false);
 console.log("PASS: stable IDs, legacy migration, transaction failure retains original, backup round-trip, invalid backup rejection, merge, opt-out and tombstone (mock transaction adapter).")
})().catch(e=>{console.error(e);process.exitCode=1});
