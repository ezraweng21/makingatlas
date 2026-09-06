import { subjects, type SubjectId } from './atlas-data';

// Deliberate foundation order; the remainder progresses by level, retaining catalog order within a level.
const foundations: Record<SubjectId, string[]> = {
 cooking: ['Kitchen safety and sanitation','Choose and care for kitchen tools','Read a recipe like a cook','Organize mise en place','Knife skills from the beginning','Measure accurately when it matters','Control heat without guessing','Boil, simmer, and blanch','Season as you cook'],
 photography: ['RAW, JPEG, and a durable file workflow','Exposure triangle without the jargon','Focus modes and autofocus areas','Camera support: hands, straps, tripods, and monopods','Use the histogram','Read natural light','Compose with visual hierarchy'],
 video: ['Turn an idea into a scene','Create a shot list that helps','Coverage for a simple scene','Frame rate and shutter speed','Record clean dialogue','Media management and verified backups','Organize an edit before cutting','Edit for cause and effect'],
 drawing: ['Choose and control drawing materials','Train confident lines','See and simplify shapes','Measure proportion by comparison','Use negative space to correct proportion','Control ellipses in space','Construct objects from simple forms','One-point perspective','Build a value scale','Separate light from shadow'],
};
export function learningPath(id: SubjectId) {
 const entries = subjects[id].entries;
 const first = foundations[id].map(title => {
   const entry = entries.find(e => e.title === title);
   if (!entry) throw new Error(`Missing foundation: ${id}:${title}`);
   return entry;
 });
 const rank = { Beginner:0, 'All levels':1, Intermediate:2, Advanced:3 };
 return [...first, ...entries.filter(e => !foundations[id].includes(e.title)).sort((a,b) => rank[a.level]-rank[b.level])];
}
export function suggestedPrerequisites(id: SubjectId, title: string) {
 const path = learningPath(id);
 const index = path.findIndex(e => e.title === title);
 if (index <= 0) return [];
 if (index < foundations[id].length) return [path[index-1].title];
 const entry = path[index];
 const sameCategory = path.slice(0,index).filter(e=>e.category===entry.category);
 return [sameCategory.length ? sameCategory[sameCategory.length-1].title : foundations[id][foundations[id].length-1]];
}
