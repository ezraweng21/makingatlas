import { topicVideos } from '../app/guide-videos.generated.ts';
const entries=Object.entries(topicVideos);let cursor=0;const results={};
async function worker(){while(cursor<entries.length){const [key,v]=entries[cursor++];try{const url='https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+v.id);const response=await fetch(url,{signal:AbortSignal.timeout(12000)});if(response.ok){const data=await response.json();results[key]={available:true,title:data.title,channel:data.author_name};}else results[key]={available:false,status:response.status};}catch{results[key]={available:null};}}}
await Promise.all(Array.from({length:5},worker));
console.log(JSON.stringify({checkedAt:new Date().toISOString().slice(0,10),results}));
