import { subjects } from '../app/atlas-data.ts';
import { practicePaths } from '../app/practice-path-registry.ts';

const errors: string[] = [];
const globalIds = new Set<string>();
for (const subject of ['drawing', 'photography', 'video'] as const) {
  const path = practicePaths[subject];
  const arcs = path.levels.flatMap((level) => level.arcs);
  const actions = arcs.flatMap((arc) => arc.actions);
  const lessons = new Set(
    subjects[subject].entries.map((entry) => entry.title),
  );
  const expectedMinimum = subject === 'drawing' ? 75 : 45;
  if (actions.length < expectedMinimum)
    errors.push(
      `${subject}: expected at least ${expectedMinimum} actions; found ${actions.length}.`,
    );
  for (const level of path.levels)
    if (!level.arcs.length) errors.push(`${subject}: ${level.id} has no arcs.`);
  for (const arc of arcs) {
    if (arc.actions.length < 3)
      errors.push(`${arc.id}: needs at least three distinct actions.`);
    for (const action of arc.actions) {
      if (globalIds.has(action.id))
        errors.push(`Duplicate action ID: ${action.id}`);
      globalIds.add(action.id);
      for (const [key, value] of Object.entries({
        instruction: action.instruction,
        equipment: action.equipment,
        materials: action.ingredients,
        repetitions: action.repetitions,
        cues: action.sensoryCues,
        variable: action.variable,
        failure: action.commonFailure,
        correction: action.correction,
        evidence: action.evidence,
        variations: action.variations,
      }))
        if (
          value == null ||
          value === '' ||
          (Array.isArray(value) && !value.length)
        )
          errors.push(`${action.id}: missing ${key}.`);
      for (const lesson of action.lessonReferences)
        if (!lessons.has(lesson))
          errors.push(`${action.id}: unknown ${subject} lesson “${lesson}”.`);
      if (
        action.repetitions.minimum < 1 ||
        action.repetitions.maximum < action.repetitions.minimum
      )
        errors.push(`${action.id}: invalid repetitions.`);
      if (action.variations.length !== 4)
        errors.push(
          `${action.id}: expected four accessible equipment variations.`,
        );
    }
  }
  console.log(`${path.title}: ${arcs.length} arcs, ${actions.length} actions.`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(
  `Creative practice audit passed: ${globalIds.size} unique actions.`,
);
