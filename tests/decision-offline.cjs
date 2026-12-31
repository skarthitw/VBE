"use strict";
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{webcrypto}=require('node:crypto');
const {stories}=require('../content/stories.json');
class Element {
 constructor(tag,text,cls){this.tag=tag;this.textContent=text||'';this.cls=cls;this.children=[];this.attrs={}}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children;this.textContent=''}
 setAttribute(k,v){this.attrs[k]=v}
 querySelectorAll(tag){return this.children.filter(x=>x.tag===tag)}
}
const context=vm.createContext({node:(...a)=>new Element(...a),btn:(t,click)=>Object.assign(new Element('button',t),{click})});
vm.runInContext(fs.readFileSync('stories.js','utf8'),context);
for(const track of ["discover","young","older"])for(const s of stories){
 context.story=s;context.track=track;const section=vm.runInContext("buildDecisionCase(story,track)",context),choices=section.children.find(x=>x.cls==='choices'),feedback=section.children.find(x=>x.cls==='feedback');
 const scenario=track==="discover"?s.discoverCase:track==="older"?s.transformCase:s;assert.equal(choices.children.length,scenario.choices.length);for(let i=0;i<scenario.choices.length;i++){choices.children[i].click();assert.equal(choices.children.filter(x=>x.attrs['aria-pressed']==='true').length,1);assert.equal(choices.children[i].attrs['aria-pressed'],'true');assert.equal(feedback.children[1].textContent,scenario.choices[i][1])}
 const mission=section.children.find(x=>x.cls==='life-mission');assert.equal(mission.children[1].textContent,scenario.mission);
 const reflection=section.children.find(x=>x.cls==='chapter-question');assert.equal(reflection.children[1].textContent,scenario.reflection);
 const list=reflection.children.find(x=>x.tag==="ul");assert.equal(list?.children.length||0,track==="older"?3:track==="young"?1:0);
}
console.log('PASS: actual Decision Lab renderer exercised for 165 distinct choice clicks across all three tracks; feedback content, accessible pressed state and all missions.');
(async()=>{
 const manifest=require('../release.json'),base='https://vbe.test/VBE/',cacheMap=new Map(),events={};let online=true,claimed=false,skip=false;
 const key=x=>new URL(typeof x==='string'?x:x.url,base).href;
 const caches={open:async n=>{if(!cacheMap.has(n))cacheMap.set(n,new Map());const m=cacheMap.get(n);return{put:async(k,v)=>m.set(key(k),v.clone()),match:async k=>m.get(key(k))?.clone()}},keys:async()=>[...cacheMap.keys()],delete:async n=>cacheMap.delete(n)};
 const fetch=async x=>{if(!online)throw Error('Offline');const f=new URL(key(x)).pathname.slice('/VBE/'.length);return new Response(fs.readFileSync(f))};
 class LocalRequest{constructor(url,opts){this.url=key(url);this.method=opts?.method||'GET';this.mode=opts?.mode||'cors'}}
 const self={registration:{scope:base},addEventListener:(n,fn)=>events[n]=fn,clients:{claim:async()=>{claimed=true}},skipWaiting:async()=>{skip=true}};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,fetch,Request:LocalRequest,URL,Uint8Array,crypto:webcrypto});
 await caches.open('vbe-shell-0.4.0');await caches.open('vbe-shell-0.3.9');await caches.open('unrelated-cache');
 const run=async(n,extra={})=>{let task;events[n]({...extra,waitUntil:p=>task=p,respondWith:p=>task=p});return await task};
 await run('install');assert.equal(cacheMap.get('vbe-shell-0.4.1').size,Object.keys(manifest.assets).length+1);assert.equal(skip,false);
 await run('message',{data:{type:'ACTIVATE_UPDATE'}});assert.equal(skip,true);
 await run('activate');assert.equal(claimed,true);assert.ok(cacheMap.has('vbe-shell-0.4.0'));assert.ok(cacheMap.has('unrelated-cache'));assert.ok(!cacheMap.has('vbe-shell-0.3.9'));
 online=false;const html=await run('fetch',{request:new LocalRequest(base,{mode:'navigate'})});assert.match(await html.text(),/Pilot 0.4.1/);
 const content=await run('fetch',{request:new LocalRequest('./content/stories.json?v=0.4.1')});assert.equal((await content.json()).stories.length,15);
 const art=await run('fetch',{request:new LocalRequest('./assets/chapter-prahlada-1.webp?v=0.4.1')});assert.ok((await art.arrayBuffer()).byteLength>1000);
 const newArt=await run('fetch',{request:new LocalRequest('./assets/chapter-rantideva-3.webp?v=0.4.1')});assert.ok((await newArt.arrayBuffer()).byteLength>1000);
 const mascot=await run('fetch',{request:new LocalRequest('./assets/mascot.webp?v=0.3.9')});assert.ok((await mascot.arrayBuffer()).byteLength>1000);
 console.log('PASS: actual service worker executed in mock browser cache/network; all 76 hash-checked assets cached, explicit update activation, previous cache retained, unrelated cache retained, offline page/content/image available.');
})().catch(e=>{console.error(e);process.exitCode=1});
