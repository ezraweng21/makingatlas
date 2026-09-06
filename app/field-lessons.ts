import { cookingLabs, type FieldLab } from './cooking-labs';
import { photographyLabs } from './photography-labs';
import { videoLabs } from './video-labs';
import { drawingLabs } from './drawing-labs';
import { labTitles } from './lab-manifest';
import { subjects, type SubjectId, type AtlasEntry } from './atlas-data';
import { teachingLessons, type TeachingLesson } from './teaching-lessons';
import { suggestedPrerequisites } from './learning-path';
import { workedCases } from './worked-cases';

const records = { cooking:cookingLabs, photography:photographyLabs, video:videoLabs, drawing:drawingLabs };
export const fieldLabs: Record<string, FieldLab> = {};
for (const id of Object.keys(records) as SubjectId[]) {
 if (records[id].length !== labTitles[id].length) throw new Error(`Lab count mismatch: ${id}`);
 labTitles[id].forEach((title,i) => {
   if (!subjects[id].entries.some(e => e.title === title)) throw new Error(`Unknown lab: ${title}`);
   if (records[id][i].some(part=>!part.trim())) throw new Error(`Empty lab: ${title}`);
   fieldLabs[`${id}:${title}`] = records[id][i];
 });
}
const equipment: Record<SubjectId,string> = {
 cooking:'Read the full exercise before preparing ingredients. Use a stable board, suitable pan or pot, clean utensils, and a food thermometer where required. Follow ingredient-specific safety guidance; do not taste raw flour, raw egg mixtures, or undercooked meat to check seasoning.',
 photography:'Use a phone or camera with the controls this exercise requires, a stable subject or willing participant, and a way to compare the resulting frames. If a control is unavailable on your device, practice the composition or lighting decision first; do not assume you need new equipment.',
 video:'Use a phone or camera, headphones for sound checks, and an editor that can separate picture and audio. Obtain consent from participants. Rehearse movement without recording first and keep stands, cables, and hot lights safely positioned.',
 drawing:'Use paper, a pencil, an eraser, and a stable reference or simple household object. Keep the viewing angle and light consistent during a comparison. A ruler is useful for checking perspective after a freehand attempt, not for hiding what needs practice.',
};
export function getLesson(id: SubjectId, entry: AtlasEntry): TeachingLesson {
 const key = `${id}:${entry.title}`;
 const [explanation,method,evidence,correction] = fieldLabs[key] ?? [];
 if (!explanation) throw new Error(`Missing teaching content: ${key}`);
 const authored = teachingLessons[key];
 if (authored) return {...authored,prerequisites:suggestedPrerequisites(id,entry.title)};
 const steps = method.split('|');
 return {
   prerequisites:suggestedPrerequisites(id,entry.title), equipment:equipment[id], mastery:evidence,
   simpler:`Start with this first action: ${steps[0]} Leave the later steps until you can describe the result of that action.`,
   chapters:[
     {title:'Understand the principle',mechanism:entry.category,paragraphs:[explanation],actions:[],checkpoint:entry.points[0]},
     {title:'Apply it step by step',mechanism:'Guided exercise',paragraphs:[],actions:steps,checkpoint:evidence},
     {title:'Read the result and correct it',mechanism:'Diagnosis',paragraphs:[correction],actions:['Compare the result with the success criterion before making another change.','Record the suspected cause and test that correction in a fresh attempt. Preserve the baseline for comparison.'],checkpoint:evidence},
   ],
   examples:workedCases[key] || [],
   questions:[
     {question:`What is the central principle in “${entry.title}”?`,answer:explanation},
     {question:'What observable evidence would show that your attempt worked?',answer:evidence},
     {question:'What should you check when your result differs?',answer:correction},
   ],
   advanced:{title:'Transfer the decision, not just the settings',text:`First meet this criterion: ${evidence} Then repeat with a different subject, scale, or reference while retaining the method’s essential constraints. Predict what must change before starting and compare the prediction with the result. A successful repeat in the original setup is useful practice; an explained adjustment in a new setup is stronger evidence of independence.`},
   videoScope:'Treat the attached demonstration as a supplement to the written exercise, not a substitute for its checks. Match the demonstrated subskill to your current question.',
 };
}
