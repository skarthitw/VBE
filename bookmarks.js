"use strict";
// A small local-only bookmark model. No choice, response, time or account data is stored.
const VBEBookmarks=(()=>{
 const KEY="vbe-reading-v1";
 function clean(list,stories){if(!Array.isArray(list))return [];const seen=new Set(),result=[];for(const entry of list){if(!entry||typeof entry!=="object")continue;const story=stories.find(s=>s.id===entry.id);if(!story||seen.has(story.id)||!Number.isInteger(entry.chapter)||entry.chapter<0||entry.chapter>=story.chapters.length)continue;seen.add(story.id);result.push({id:story.id,chapter:entry.chapter})}return result}
 function read(raw,stories){if(typeof raw!=="string"||raw.length>4096)return {enabled:false,positions:[]};try{const value=JSON.parse(raw);if(value?.version!==1||value.enabled!==true)return {enabled:false,positions:[]};return {enabled:true,positions:clean(value.positions,stories)}}catch{return {enabled:false,positions:[]}}}
 function mark(positions,id,chapter,stories){return clean([{id,chapter},...positions.filter(p=>p.id!==id)],stories)}
 function remove(positions,id){return positions.filter(p=>p.id!==id)}
 function serialize(positions,stories){return JSON.stringify({version:1,enabled:true,positions:clean(positions,stories)})}
 return {KEY,clean,read,mark,remove,serialize}
})();
if(typeof module!=="undefined"&&module.exports)module.exports=VBEBookmarks;
