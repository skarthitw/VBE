"use strict";
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,".."),pkg=require("../package.json");
const content=JSON.parse(fs.readFileSync(path.join(root,"content/lessons.json"),"utf8"));
const curriculum=JSON.parse(fs.readFileSync(path.join(root,"content/curriculum.json"),"utf8"));
const stories=JSON.parse(fs.readFileSync(path.join(root,"content/stories.json"),"utf8"));
const v=pkg.version,versioned=["styles.css","progress.js","stories.js","script.js","content/curriculum.json","content/lessons.json","content/stories.json","assets/story-0.webp","assets/story-1.webp","assets/story-2.webp","assets/story-3.webp","assets/story-4.webp","assets/story-5.webp","bookmarks.js","assets/chapter-dhruva-1.webp","assets/chapter-dhruva-2.webp","assets/chapter-dhruva-3.webp","assets/chapter-prahlada-1.webp","assets/chapter-prahlada-2.webp","assets/chapter-prahlada-3.webp","assets/chapter-sudama-1.webp","assets/chapter-sudama-2.webp","assets/chapter-sudama-3.webp","assets/chapter-bali-1.webp","assets/chapter-bali-2.webp","assets/chapter-bali-3.webp","assets/chapter-govardhan-1.webp","assets/chapter-govardhan-2.webp","assets/chapter-govardhan-3.webp"];
const files=["index.html","manifest.webmanifest","assets/icon.svg",...versioned];
const assets=Object.fromEntries(files.map(file=>["./"+file+(versioned.includes(file)?"?v="+v:""),crypto.createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex")]));
const manifest={appVersion:v,contentVersion:stories.version,exerciseContentVersion:content.version,curriculumVersion:curriculum.version,schemaVersion:require("../progress.js").SCHEMA,assets,mode:"pilot"};
const output=JSON.stringify(manifest,null,2)+"\n",target=path.join(root,"release.json");
if(process.argv.includes("--check")){if(fs.readFileSync(target,"utf8")!==output)throw Error("release.json does not match source files; run npm run release:prepare");console.log("PASS: release manifest versions and SHA-256 asset integrity");}
else{fs.writeFileSync(target,output);console.log("Prepared release "+v+" manifest; review, commit and tag through GitHub.");}
