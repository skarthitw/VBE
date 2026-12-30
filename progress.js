/* Local-only progress store. No account data or network calls. */
(function(root,factory){const api=factory();if(typeof module==="object"&&module.exports)module.exports=api;else root.VBEProgress=api})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
const DB_NAME="vbe-local", SCHEMA=1, STORE="settings", KEY="progress", LEGACY="vbe-progress-v2", BACKUP_FORMAT="vbe-progress";
const validId=id=>typeof id==="string"&&/^week-(00[1-9]|0[1-4][0-9]|05[0-2])$/.test(id);
const toId=week=>Number.isInteger(week)&&week>=1&&week<=52?"week-"+String(week).padStart(3,"0"):null;
const toWeek=id=>validId(id)?Number(id.slice(5)):null;
function normalizeIds(ids){if(!Array.isArray(ids)||ids.length>52||ids.some(id=>!validId(id)))throw Error("Invalid activity IDs");return [...new Set(ids)].sort()}
function record(enabled,completed,track){if(typeof enabled!=="boolean")throw Error("Invalid preference");return{schemaVersion:SCHEMA,enabled,completed:enabled?normalizeIds(completed):[],track:enabled&&(track==="young"||track==="older"||track==="discover")?(track==="discover"?"young":track):null,...(enabled&&track==="discover"?{level:"discover"}:{})}}
function validateRecord(value){if(!value||value.schemaVersion!==SCHEMA||typeof value.enabled!=="boolean"||!Array.isArray(value.completed)||!(value.track===null||value.track==="young"||value.track==="older"))throw Error("Unsupported stored progress");return record(value.enabled,normalizeIds(value.completed),value.level==="discover"&&value.track==="young"?"discover":value.track)}
function parseLegacy(raw){if(raw===null)return null;const v=JSON.parse(raw);if(!v||v.enabled!==true||!Array.isArray(v.completed)||v.completed.length>52||v.completed.some(n=>!toId(n)))throw Error("Legacy progress is not valid; kept unchanged.");return record(true,v.completed.map(toId),null)}
function makeBackup(completed,track){if(track!=="young"&&track!=="older"&&track!=="discover")throw Error("Invalid age preference");return{format:BACKUP_FORMAT,schemaVersion:SCHEMA,completed:normalizeIds(completed),track:track==="discover"?"young":track,...(track==="discover"?{level:"discover"}:{})}}
function parseBackup(raw){if(typeof raw!=="string"||raw.length>65536)throw Error("Backup is too large");const b=JSON.parse(raw);if(!b||b.format!==BACKUP_FORMAT||b.schemaVersion!==SCHEMA||!Array.isArray(b.completed)||!(b.track==="young"||b.track==="older"))throw Error("Invalid or unsupported VBE backup");return makeBackup(b.completed,b.level==="discover"&&b.track==="young"?"discover":b.track)}
function mergeIds(oldIds,newIds){return normalizeIds([...new Set([...normalizeIds(oldIds),...normalizeIds(newIds)])])}
function openDatabase(factory){return new Promise((resolve,reject)=>{let req;try{req=factory.open(DB_NAME,SCHEMA)}catch(e){reject(e);return}let settled=false;const finish=(fn,value)=>{if(!settled){settled=true;clearTimeout(timer);fn(value)}};const timer=setTimeout(()=>finish(reject,Error("Local database open timed out")),4000);
req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE)};
req.onerror=()=>finish(reject,req.error||Error("Local database could not open"));
req.onblocked=()=>finish(reject,Error("Close other VBE tabs and try again."));
req.onsuccess=()=>{const db=req.result;if(settled){db.close();return}db.onversionchange=()=>db.close();finish(resolve,db)};
})}
function readRecord(db){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readonly");const req=tx.objectStore(STORE).get(KEY);tx.oncomplete=()=>resolve(req.result??null);tx.onerror=()=>reject(tx.error||Error("Read failed"));tx.onabort=()=>reject(tx.error||Error("Read aborted"))})}
function writeRecord(db,value){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(validateRecord(value),KEY);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error||Error("Write failed"));tx.onabort=()=>reject(tx.error||Error("Write aborted"))})}
async function migrate(db,storage){
 // Prefer durable IndexedDB state, including opt-out tombstone.
 const existing=await readRecord(db);
 if(existing!==null)return{progress:validateRecord(existing),migrated:false};
 let raw;try{raw=storage?.getItem(LEGACY)??null}catch(e){return{progress:record(false,[],null),migrated:false,legacyWarning:"Could not read legacy storage."}}
 let old;try{old=parseLegacy(raw)}catch(e){return{progress:record(false,[],null),migrated:false,legacyWarning:e.message}}
 if(!old)return{progress:record(false,[],null),migrated:false};
 await writeRecord(db,old); // Only remove old data after transaction completes.
 let legacyWarning;try{storage?.removeItem(LEGACY)}catch(e){legacyWarning="Legacy copy could not be removed; the new database is saved."}
 return{progress:old,migrated:true,legacyWarning}
}
async function save(db,storage,value){await writeRecord(db,value);if(!value.enabled){try{storage?.removeItem(LEGACY)}catch(e){throw Error("New progress is cleared, but the legacy copy could not be removed. Try again.")}}}
return{SCHEMA,LEGACY,validId,toId,toWeek,normalizeIds,record,validateRecord,parseLegacy,makeBackup,parseBackup,mergeIds,openDatabase,readRecord,writeRecord,migrate,save};
});
