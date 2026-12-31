"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,".."),pkg=require("../package.json");
const content=JSON.parse(fs.readFileSync(path.join(root,"content/lessons.json"),"utf8"));
const curriculum=JSON.parse(fs.readFileSync(path.join(root,"content/curriculum.json"),"utf8"));
const stories=JSON.parse(fs.readFileSync(path.join(root,"content/stories.json"),"utf8"));
const v=pkg.version,versioned=["assets/face-favicon.png","assets/face-icon-192.png","assets/face-icon-512.png","assets/face-icon-maskable.png","assets/mascot.webp","styles.css","progress.js","stories.js","script.js","content/curriculum.json","content/lessons.json","content/stories.json","bookmarks.js","assets/story-5.webp",...stories.stories.map(s=>"assets/story-"+s.art+".webp"),...stories.stories.flatMap(s=>s.chapters.map(c=>c.image))];
const files=["index.html","manifest.webmanifest",...versioned];
const assets=Object.fromEntries(files.map(file=>["./"+file+(versioned.includes(file)?"?v="+(/assets\/mascot/.test(file)?"0.3.9":v):""),crypto.createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex")]));
const manifest={appVersion:v,contentVersion:stories.version,exerciseContentVersion:content.version,curriculumVersion:curriculum.version,schemaVersion:require("../progress.js").SCHEMA,assets,mode:"pilot"};
const output=JSON.stringify(manifest,null,2)+"\n",target=path.join(root,"release.json");
if(process.argv.includes("--check")){if(fs.readFileSync(target,"utf8")!==output)throw Error("release.json does not match source files; run npm run release:prepare");console.log("PASS: release manifest versions and SHA-256 asset integrity");}
else{fs.writeFileSync(target,output);console.log("Prepared release "+v+" manifest; review, commit and tag through GitHub.");}
