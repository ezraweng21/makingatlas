import Link from 'next/link';
import { subjects, type SubjectId } from './atlas-data';

export const levelGoals: Record<SubjectId, string[]> = {
  cooking: ['Set up safely, control heat, season, and repeat simple meals.', 'Combine techniques, understand ingredient functions, and explore regional cooking.', 'Design and repeat a complete meal; diagnose results and adapt deliberately.'],
  photography: ['Control exposure and focus; recognize light and compose clearly.', 'Shape light, handle motion, direct subjects, and edit consistently.', 'Develop a coherent series, make ethical decisions, and prepare finished output.'],
  video: ['Plan a simple scene, record usable picture and sound, and assemble an edit.', 'Build coverage, control lighting, shape rhythm, and finish sound and color.', 'Direct performance, motivate visual choices, and build a finished film.'],
  drawing: ['Control lines, compare proportions, construct forms, and group values.', 'Rotate forms, construct scenes and figures, and control edges and materials.', 'Solve complex perspective, hands and rendering; finish an intentional illustration.'],
};
export const courseLevels = ['Beginner','Intermediate','Advanced'] as const;
export function LevelPaths({subjectId}:{subjectId:SubjectId}) {
  const entries=subjects[subjectId].entries;
  return <section className="level-paths" aria-label="Choose a learning level"><div className="level-path-heading"><h2>Choose your starting point</h2><p>Follow a level in order, or use the six topic modules below. No deadlines or locked lessons.</p></div><div className="level-path-grid">{courseLevels.map((level,i)=>{const count=entries.filter(e=>e.level===level).length;return <Link key={level} href={`/journey/${subjectId}#${level.toLowerCase()}`} className={`level-path level-path-${i}`}><span className="level-path-number">0{i+1}</span><strong>{level}{!count?' practice':''}</strong><p>{levelGoals[subjectId][i]}</p><span>{count?`${count} lessons · view sequence →`:'Suggested synthesis · view next steps →'}</span></Link>;})}</div></section>;
}
