const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = function(module, filename) {
 const source=fs.readFileSync(filename,'utf8');
 const result=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}});
 module._compile(result.outputText,filename);
};
const {subjects}=require('../app/atlas-data.ts');
const {fieldLabs,getLesson}=require('../app/field-lessons.ts');
const {createDeepGuide}=require('../app/deep-guide-content.ts');
const {learningPath}=require('../app/learning-path.ts');
const {guideSlug,findGuide}=require('../app/guide-utils.ts');
const {videoExclusions,curatedVideo}=require('../app/video-curation.ts');
const {categoryContext}=require('../app/category-context.ts');
let total=0,questions=0;const counts={};
for(const [id,subject] of Object.entries(subjects)){
 const path=learningPath(id);assert.equal(path.length,subject.entries.length);
 assert.equal(new Set(path.map(e=>e.title)).size,path.length);
 const slugs=new Set();let minimum=Infinity;
 for(const entry of subject.entries){
  const key=`${id}:${entry.title}`;const lab=fieldLabs[key];assert.ok(lab,key);
  assert.equal(lab.length,4);assert.ok(lab[1].split('|').length>=3,key);
  const guide=createDeepGuide(id,entry),lesson=getLesson(id,entry);
  assert.ok(categoryContext[id][entry.category],`Missing context ${key}`);
  assert.ok(guide.chapters.length>=4,key);assert.ok(lesson.questions.length>=3,key);
  assert.ok(guide.practice.rounds.every(s=>s.length>12),key);
  for(const p of lesson.prerequisites){assert.ok(path.findIndex(e=>e.title===p)<path.findIndex(e=>e.title===entry.title),`Prerequisite order ${key}: ${p}`);assert.ok(subject.entries.some(e=>e.title===p),p);}
  const slug=guideSlug(entry.title);assert.ok(!slugs.has(slug),slug);slugs.add(slug);assert.equal(findGuide(id,slug).entry.title,entry.title);
  const prose=guide.chapters.flatMap(c=>[...c.paragraphs,...c.actions,c.checkpoint]).join(' ');minimum=Math.min(minimum,prose.split(/\s+/).length);
  total++;questions+=lesson.questions.length;
 }
 counts[id]={lessons:path.length,minimumChapterWords:minimum};
}
assert.equal(total,203);assert.equal(Object.keys(fieldLabs).length,203);
assert.equal(findGuide('constructor','anything'),null);assert.equal(findGuide('__proto__','anything'),null);assert.equal(findGuide('drawing','missing'),null);
for(const key of Object.keys(videoExclusions)){const colon=key.indexOf(':');assert.equal(curatedVideo(key.slice(0,colon),key.slice(colon+1)),undefined);}
console.log(JSON.stringify({passed:true,total,questions,counts},null,2));
const {dailyStudies}=require('../app/daily-study-data.ts');
const {visualAssets}=require('../app/visual-assets.ts');
const {referenceSheets}=require('../app/reference-data.ts');
for(const [id,studies] of Object.entries(dailyStudies))for(const study of studies){assert.ok(subjects[id].entries.some(e=>e.title===study.entry),study.entry);if(study.asset)assert.ok(visualAssets[study.asset]);if(study.video)assert.match(study.video,/^[a-zA-Z0-9_-]{11}$/);}
for(const asset of Object.values(visualAssets)){assert.ok(fs.existsSync('public'+asset.src),asset.src);assert.match(asset.source,/^https:\/\//);assert.match(asset.license,/^https:\/\//);assert.ok(asset.alt&&asset.credit);}
for(const sheet of Object.values(referenceSheets))for(const row of sheet.rows)assert.equal(row.length,sheet.columns.length);
console.log('PASS: daily-study lesson links, visual files and credits, reference-table structure.');
