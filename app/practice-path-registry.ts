import {
  cookingPracticePath,
  type PracticePath,
} from './practice-path-data.ts';
import {
  drawingPracticePath,
  photographyPracticePath,
  videoPracticePath,
} from './creative-practice-path-data.ts';

export const practicePaths: Record<PracticePath['subject'], PracticePath> = {
  cooking: cookingPracticePath,
  drawing: drawingPracticePath,
  photography: photographyPracticePath,
  video: videoPracticePath,
};

export const allPracticeActions = Object.fromEntries(
  Object.values(practicePaths).flatMap((path) =>
    path.levels.flatMap((level) =>
      level.arcs.flatMap((arc) =>
        arc.actions.map((action) => [action.id, { path, action }]),
      ),
    ),
  ),
) as Record<
  string,
  {
    path: PracticePath;
    action: PracticePath['levels'][number]['arcs'][number]['actions'][number];
  }
>;

export function findPracticeAction(id: string) {
  return allPracticeActions[id];
}

export function validPracticeSubject(
  value: string | null,
): value is PracticePath['subject'] {
  return value !== null && Object.hasOwn(practicePaths, value);
}
