// Non-browser smoke test: status codes only, no visual inspection.
const origin=process.argv[2];
if(!origin)throw new Error('Pass the exact development-server URL.');
const paths=['/','/journey/cooking','/journey/photography','/journey/video','/journey/drawing','/guides/cooking/control-heat-without-guessing','/guides/cooking/knife-skills-from-the-beginning','/guides/photography/depth-of-field-in-practice','/guides/video/use-j-cuts-and-l-cuts','/guides/drawing/one-point-perspective','/guides/drawing/build-a-value-scale','/guides/drawing/ink-with-deliberate-shapes','/journey/unknown','/guides/constructor/anything'];
let cursor=0;const results=[];
async function worker(){while(cursor<paths.length){const path=paths[cursor++];const expected=/unknown|constructor/.test(path)?404:200;const r=await fetch(new URL(path,origin),{signal:AbortSignal.timeout(60000)});await r.arrayBuffer();results.push({path,status:r.status,expected});}}
await Promise.all(Array.from({length:3},worker));
console.log(JSON.stringify(results,null,2));
if(results.some(r=>r.status!==r.expected))process.exitCode=1;
