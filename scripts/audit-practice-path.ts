import { cookingPracticePath } from '../app/practice-path-data.ts';
import { subjects } from '../app/atlas-data.ts';

const errors: string[] = [];
const arcs = cookingPracticePath.levels.flatMap((level) => level.arcs);
const actions = arcs.flatMap((arc) => arc.actions);
const lessonTitles = new Set(
  subjects.cooking.entries.map((entry) => entry.title),
);
const arcIds = new Set<string>();
const actionIds = new Set<string>();
const safetySensitiveArcs = new Set([
  'Kitchen safety and sanitation',
  'Egg Laboratory',
  'Breakfast and one-pan meals',
  'Storage, leftovers, and reheating',
  'Browning and searing',
  'Braising',
  'Poaching and steaming',
  'Shallow- and deep-frying',
  'Protein doneness and resting',
  'Stocks, broths, and soups',
  'Emulsions and broken-sauce repair',
  'Baking structure',
  'Pickling',
  'Fermentation fundamentals',
  'Direct and indirect grilling',
  'Intermediate capstone: repeatable three-component meal',
  'Coordinating several proteins and doneness targets',
  'Advanced fermentation and preservation',
  'Hosting, service timing, and recovery planning',
  'Final capstone: develop, document, serve, critique, revise, and repeat a signature menu',
]);
const deepLabArcs = new Set([
  'Sautéing vegetables without steaming',
  'Roasting vegetables evenly',
  'Grains by absorption',
  'Lentils and beans',
  'Pasta and simple sauces',
  'Browning and searing',
  'Protein doneness and resting',
  'Stocks, broths, and soups',
  'Emulsions and broken-sauce repair',
  'Dough, hydration, and gluten',
  'Baking structure',
]);

function requireValue(value: unknown, label: string) {
  if (
    value == null ||
    value === '' ||
    (Array.isArray(value) && value.length === 0)
  )
    errors.push(label);
}

if (arcs.length !== 55) errors.push(`Expected 55 arcs; found ${arcs.length}.`);
if (actions.length < 170 || actions.length > 220)
  errors.push(`Expected 170–220 actions; found ${actions.length}.`);

for (const level of cookingPracticePath.levels) {
  if (!level.arcs.length) errors.push(`${level.title} has no arcs.`);
  for (const arc of level.arcs) {
    if (arcIds.has(arc.id)) errors.push(`Duplicate arc ID: ${arc.id}`);
    arcIds.add(arc.id);
    requireValue(arc.title, `${arc.id}: missing title`);
    requireValue(arc.outcome, `${arc.id}: missing outcome`);
    if (deepLabArcs.has(arc.title) && arc.actions.length < 6)
      errors.push(
        `${arc.id}: common-food laboratory needs at least six actions.`,
      );
    if (arc.title === 'Egg Laboratory' && arc.actions.length < 8)
      errors.push(`${arc.id}: Egg Laboratory needs at least eight actions.`);
    for (const action of arc.actions) {
      if (actionIds.has(action.id))
        errors.push(`Duplicate action ID: ${action.id}`);
      actionIds.add(action.id);
      for (const [key, value] of Object.entries({
        instruction: action.instruction,
        equipment: action.equipment,
        ingredients: action.ingredients,
        repetitions: action.repetitions,
        evidence: action.evidence,
        sensoryCues: action.sensoryCues,
        variable: action.variable,
        commonFailure: action.commonFailure,
        correction: action.correction,
        lessonReferences: action.lessonReferences,
        variations: action.variations,
      }))
        requireValue(value, `${action.id}: missing ${key}`);
      if (
        action.repetitions.minimum < 1 ||
        action.repetitions.maximum < action.repetitions.minimum
      )
        errors.push(`${action.id}: invalid repetition range.`);
      for (const lesson of action.lessonReferences)
        if (!lessonTitles.has(lesson))
          errors.push(`${action.id}: unknown lesson “${lesson}”.`);
      const kinds = new Set(
        action.variations.map((variation) => variation.kind),
      );
      for (const kind of [
        'Vegetarian',
        'Omnivore',
        'Budget',
        'Limited equipment',
      ])
        if (!kinds.has(kind as never))
          errors.push(`${action.id}: missing ${kind} variation.`);
      if (
        action.safetyNotes.length &&
        action.safetyNotes.some(
          (note) => !note.sourceUrl.startsWith('https://'),
        )
      )
        errors.push(`${action.id}: invalid safety source.`);
      if (safetySensitiveArcs.has(arc.title) && !action.safetyNotes.length)
        errors.push(
          `${action.id}: safety-sensitive action has no authoritative guidance.`,
        );
    }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `Practice path audit passed: ${arcs.length} arcs, ${actions.length} actions, ${actionIds.size} unique action IDs.`,
);
