const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
for (const ext of ['.ts','.tsx']) require.extensions[ext] = (module,filename) => module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText,filename);
const {subjects}=require('../app/atlas-data.ts');
const {topicAsset,conceptType,TopicPreview}=require('../app/topic-preview.tsx');
const {visualAssets}=require('../app/visual-assets.ts');
let photos=0,diagrams=0,ideas=0;
const levels={};
for(const [id,subject] of Object.entries(subjects)){
 levels[id]={};
 for(const entry of subject.entries){
  levels[id][entry.level]=(levels[id][entry.level]||0)+1;
  const asset=topicAsset(id,entry.title);
  if(asset){photos++;assert.ok(visualAssets[asset]);assert.ok(fs.existsSync('public'+visualAssets[asset].src));}
  else if(conceptType(id,entry)==='ideas'){ideas++;assert.ok(entry.keywords.length>=3,entry.title);}
  else diagrams++;
  assert.ok(TopicPreview({subjectId:id,entry}));
  assert.ok(TopicPreview({subjectId:id,entry,compact:true}));
 }
}
assert.equal(photos+diagrams+ideas,203);
assert.equal(levels.cooking.Advanced,undefined);
for(const id of ['photography','video','drawing'])assert.ok(levels[id].Advanced>0);
for(const title of ['Sequence a complete meal','Balance flavor deliberately','Cook without recipes'])assert.ok(subjects.cooking.entries.some(e=>e.title===title));
console.log({passed:true,photos,diagrams,conceptPreviews:ideas,levels});
