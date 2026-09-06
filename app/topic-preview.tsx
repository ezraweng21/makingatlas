import type { AtlasEntry, SubjectId } from './atlas-data';
import { visualAssets, type VisualAssetId } from './visual-assets';

// Match the actual subject of a photograph, not just the discipline.
export function topicAsset(id: SubjectId, title: string): VisualAssetId | undefined {
  if (id === 'cooking') {
    if (/mise en place|Vegetables by structure|Roast vegetables/.test(title)) return 'chopping-potatoes';
    if (/West African/.test(title)) return 'jollof';
    if (/Japanese cooking/.test(title)) return 'okonomiyaki';
    if (/Ethiopian and Eritrean/.test(title)) return 'injera';
    if (/Browning|Sauté|Control heat|Aromatics/.test(title)) return 'onions-sweating';
  }
  if (id === 'photography' && /Depth of field|Exposure triangle|Focus modes/.test(title)) return 'dof-comparison';
  if (id === 'photography' && /Hard light, soft light|Flash fundamentals/.test(title)) return 'photography-lighting';
  if (id === 'video' && /Record clean dialogue|Microphone patterns|Set levels, headroom/.test(title)) return 'video-boom-microphone';
  if (id === 'drawing' && /drawing materials|Color fundamentals/.test(title)) return 'drawing-pencils';
  if (id === 'drawing' && /hands and feet|Contour, cross-contour/.test(title)) return 'hands-study';
}

export function conceptType(id: SubjectId, entry: AtlasEntry) {
  if (id === 'photography' && /Exposure/.test(entry.category)) return 'exposure';
  if (id === 'photography' && entry.category === 'Composition') return 'composition';
  if ((id === 'photography' && entry.category === 'Light') || (id === 'video' && entry.category === 'Lighting')) return 'light';
  if (id === 'video' && /Editing|Audio|Delivery/.test(entry.category)) return 'timeline';
  if (id === 'video' && entry.category === 'Story') return 'sequence';
  if (id === 'drawing' && /Light/.test(entry.category)) return 'value';
  if (id === 'drawing' && /Perspective|Form/.test(entry.category)) return 'perspective';
  if (id === 'drawing' && entry.category === 'Fundamentals') return 'line';
  return 'ideas';
}

const labels: Record<string,string> = {exposure:'Exposure relationships',composition:'Placement & negative space',light:'Light direction & contrast',timeline:'Picture & sound tracks',sequence:'Plan → capture → review',value:'Light-to-dark value groups',perspective:'Converging parallel edges',line:'Plan a stroke between two points',ideas:'Key ideas'};

function ConceptDiagram({type}:{type:string}) {
  return <svg viewBox="0 0 240 100" aria-hidden="true" className="concept-diagram">
    {type==='value' ? <>{[0,1,2,3,4].map(i=><rect key={i} x={15+i*43} y="22" width="43" height="55" fill={`hsl(30 5% ${94-i*20}%)`}/> )}</> :
    type==='perspective' ? <g fill="none" stroke="currentColor"><path d="M10 40H230" strokeDasharray="4 4" opacity=".45"/><path d="M30 28H90V83H30ZM90 28L205 40L90 83M150 34.26V60.57"/><circle cx="205" cy="40" r="3" fill="currentColor"/></g> :
    type==='line' ? <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M30 72L210 27" strokeDasharray="4 5" opacity=".3"/><path d="M30 72L210 27"/><circle cx="30" cy="72" r="5"/><circle cx="210" cy="27" r="5"/></g> :
    type==='timeline' ? <>{[0,1,2].map(i=><g key={i}><rect x={15+i*71} y="20" width="67" height="24" rx="2" fill="currentColor" opacity={.25+i*.2}/><path d={`M${15+i*71} 66h12l5 -12 5 24 5 -12h30`} fill="none" stroke="currentColor"/></g>)}<path d="M102 12V90" stroke="currentColor" strokeWidth="2"/></> :
    type==='composition' ? <g fill="none" stroke="currentColor"><rect x="25" y="12" width="190" height="76"/><path d="M88 12V88M152 12V88M25 37H215M25 63H215" opacity=".3"/><circle cx="152" cy="37" r="12" fill="currentColor" opacity=".7"/></g> :
    type==='exposure' ? <g fill="none" stroke="currentColor"><path d="M120 14L30 77H210Z" opacity=".5"/>{[[120,14],[30,77],[210,77]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={7+i*3} fill="currentColor" opacity={.3+i*.25}/>)}</g> :
    type==='light' ? <g stroke="currentColor"><path d="M35 20L125 50L35 80M125 50L215 75" fill="none" opacity=".5"/><path d="M35 20V80" strokeWidth="7"/><circle cx="125" cy="50" r="15" fill="currentColor"/><path d="M142 52L215 75" strokeWidth="10" opacity=".2"/></g> :
    <g fill="none" stroke="currentColor">{[0,1,2].map(i=><rect key={i} x={14+i*78} y="25" width="57" height="48" rx="3"/>)}<path d="M72 49H91M150 49H169"/><path d="M85 44L91 49L85 54M163 44L169 49L163 54"/></g>}
  </svg>;
}

export function TopicPreview({subjectId,entry,compact=false}:{subjectId:SubjectId;entry:AtlasEntry;compact?:boolean}) {
  const assetId=topicAsset(subjectId,entry.title);const asset=assetId?visualAssets[assetId]:undefined;const type=conceptType(subjectId,entry);
  return <div className={`topic-preview ${compact?'topic-preview-compact':''}`}>
    {asset ? <><img src={asset.src} alt={asset.alt} width="240" height="120" loading="lazy"/><details className="preview-credit"><summary>Reference photo · credit</summary><p>{asset.credit}</p><a href={asset.source} target="_blank" rel="noreferrer">Original source</a> · <a href={asset.license} target="_blank" rel="noreferrer">License</a></details></> : <><div className="topic-concept">{type==='ideas'?<div className="concept-keywords">{entry.keywords.slice(0,3).map(k=><span key={k}>{k}</span>)}</div>:<ConceptDiagram type={type}/>}</div><span className="preview-credit">{type==='ideas'?'Key ideas':`Concept sketch · ${labels[type]}`}</span></>}
  </div>;
}
