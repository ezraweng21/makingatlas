import { AtlasEntry, SubjectId } from './atlas-data';
import type { TopicVideo } from './guide-videos.generated';
import { getLesson, fieldLabs } from './field-lessons';
import { categoryContext } from './category-context';
import { curatedVideo } from './video-curation';

export type DeepGuide = {
  overview: string[];
  objectives: string[];
  chapters: {
    title: string;
    mechanism: string;
    paragraphs: string[];
    actions: string[];
    checkpoint: string;
  }[];
  concepts: { term: string; definition: string }[];
  diagnostics: { symptom: string; cause: string; correction: string }[];
  practice: { setup: string; rounds: string[]; evidence: string[] };
  video?: TopicVideo;
  videoSearchUrl: string;
  readingMinutes: number;
};

const conceptDefinitions: Record<SubjectId, Record<string, string>> = {
  cooking: {
    heat: 'Energy moving into food; its rate and path determine browning, tenderness, evaporation, and carryover.', moisture: 'Water inside and around food; it controls temperature, texture, steaming, concentration, and crispness.', salt: 'A seasoning and functional ingredient that changes taste perception, protein behavior, and water movement.', acid: 'An ingredient that lowers pH, brightens taste, and can alter color, protein, and plant texture.', fat: 'A heat-transfer medium and carrier of aroma that also contributes lubrication, richness, and emulsion structure.', starch: 'Plant carbohydrate granules that absorb water and thicken when heated, then change further as they cool.', protein: 'Molecules that unfold and bond under heat, acid, salt, or agitation, creating set and texture.', doneness: 'The observable state at which safety, tenderness, moisture, and flavor meet the intended result.', reduction: 'Evaporation of water that concentrates dissolved flavors and increases a liquid’s body.', emulsion: 'A dispersion of tiny droplets of one liquid in another, usually oil and water, stabilized by agitation and emulsifiers.', carryover: 'Continued cooking after heat is removed because stored energy keeps moving toward the center.', structure: 'The network of proteins, starches, fibers, gases, and water that gives food its physical form.'
  },
  photography: {
    exposure: 'The amount of light recorded and how tones are placed within the sensor or film’s usable range.', aperture: 'The adjustable lens opening that influences light, depth of field, and optical rendering.', shutter: 'The interval during which motion and light are recorded in each photograph.', iso: 'Signal amplification that changes working brightness while affecting noise and highlight headroom.', perspective: 'The apparent size relationship between near and far objects, determined by camera position.', contrast: 'Difference in tone, color, detail, or meaning that separates elements and directs attention.', focus: 'The plane of greatest sharpness and the method used to place it on the important subject feature.', histogram: 'A graph of recorded tonal distribution; useful for detecting clipping but not for judging artistic correctness.', composition: 'The arrangement of visual elements and attention within the boundaries of the frame.', dynamic: 'The span between the darkest and brightest reproducible detail in a scene or recording medium.', color: 'The interaction of hue, saturation, luminance, illumination, capture, editing, and viewing conditions.', series: 'A group of photographs whose sequence and relationships create meaning beyond any single frame.'
  },
  video: {
    story: 'A purposeful sequence in which information, emotion, expectation, or point of view changes over time.', coverage: 'Shots with distinct editorial functions that allow an action or scene to be constructed coherently.', continuity: 'Consistency of space, time, action, look, and sound across shots so cuts remain intelligible.', fps: 'Frames recorded or displayed per second, determining temporal sampling and playback options.', shutter: 'Exposure time for each frame, strongly affecting motion blur and cadence.', codec: 'A method for encoding and decoding picture or sound data, often using compression.', bitrate: 'The amount of data used per unit of time; one factor affecting file size and retained quality.', dialogue: 'Spoken performance whose intelligibility, perspective, and continuity are central to most narrative edits.', room: 'The acoustic signature and background sound of a location, useful for natural transitions and repairs.', key: 'The primary motivated light that establishes direction, priority, and much of the scene’s contrast.', edit: 'The selection and arrangement of picture and sound to control information, emotion, and time.', master: 'A high-quality, documented final file from which delivery copies and archives are made.'
  },
  drawing: {
    gesture: 'The directional action, rhythm, balance, and weight that organize a pose before detail.', proportion: 'The size relationship between parts, measured comparatively rather than assumed from symbols.', form: 'A three-dimensional volume described through contour, planes, cross-contours, overlap, value, and perspective.', perspective: 'A system for representing a consistent viewpoint, convergence, scale change, and depth on a flat surface.', horizon: 'Eye level in a perspective construction; the height from which the viewer observes the scene.', value: 'Relative lightness or darkness, used to organize illumination, local color, depth, and focus.', construction: 'Building a complex subject from simple volumes and structural relationships before refining contours.', landmark: 'A stable, observable point used to compare placement, alignment, angle, and proportion.', edge: 'The transition between shapes or values, ranging from hard to lost and used to describe form and focus.', anatomy: 'The underlying skeletal and muscular structure that explains surface form and movement.', ellipse: 'The perspective appearance of a circle, whose degree and axis communicate a cylindrical form’s orientation.', reference: 'Observed source material used for analysis, comparison, invention, and correction rather than passive copying.'
  },
};

const fallbackConcepts: Record<SubjectId, string[]> = {
  cooking: ['heat', 'moisture', 'doneness'],
  photography: ['exposure', 'perspective', 'composition'],
  video: ['story', 'coverage', 'continuity'],
  drawing: ['gesture', 'proportion', 'form'],
};

export function createDeepGuide(subjectId: SubjectId, entry: AtlasEntry): DeepGuide {
  const lesson = getLesson(subjectId, entry);
  const lab = fieldLabs[`${subjectId}:${entry.title}`];
  const definitions = conceptDefinitions[subjectId];
  const matchedTerms = [...new Set(entry.keywords.map(k=>k.toLowerCase()).filter(k=>definitions[k]))];
  const terms = (matchedTerms.length ? matchedTerms : fallbackConcepts[subjectId]).slice(0,5);
  const context = categoryContext[subjectId][entry.category];
  const chapters = [...lesson.chapters];
  if (context) chapters.splice(1,0,{title:context.title,mechanism:`Shared ${entry.category.toLowerCase()} reference`,paragraphs:context.paragraphs,actions:[],checkpoint:entry.points[1] || entry.points[0]});
  const practice = {
    setup:lesson.equipment,
    rounds:lab[1].split('|'),
    evidence:[lab[2], 'Record the setup, one change, the observed result, and your next adjustment.'],
  };
  const diagnostics = [{symptom:'My result does not meet the success criterion',cause:lab[3],correction:`Return to this comparison: ${lab[2]} Use the topic-specific check above to choose one change.`}];
  return {
    overview:[],
    objectives:entry.points,
    chapters,
    concepts:terms.map(term=>({term,definition:definitions[term]})),
    diagnostics,
    practice,
    video:curatedVideo(subjectId,entry.title),
    videoSearchUrl:`https://www.youtube.com/results?search_query=${encodeURIComponent(entry.title+' '+(subjectId==='video'?'filmmaking':subjectId)+' tutorial')}`,
    readingMinutes:Math.max(3,Math.ceil(JSON.stringify({chapters,practice,examples:lesson.examples,questions:lesson.questions}).split(/\s+/).length/200)),
  };
}
