import { AtlasEntry, SubjectId } from './atlas-data';

export type VideoGuide = {
  id: string;
  title: string;
  channel: string;
  duration: string;
};

export type GuideArticle = {
  coreIdea: string;
  steps: { title: string; explanation: string }[];
  cues: string[];
  mistakes: string[];
  checklist: string[];
  video?: VideoGuide;
  videoSearchUrl: string;
};

const categoryFrames: Record<SubjectId, Record<string, string>> = {
  cooking: {
    Basics: 'Reliable cooking starts with a controlled workspace and close observation. Heat, time, moisture, seasoning, and ingredient size interact; change one deliberately and use the food’s sound, aroma, color, and texture as evidence.',
    Techniques: 'A cooking technique is a repeatable relationship between heat, time, moisture, movement, and surface contact. Learn the physical change you are trying to create, then choose the pan, temperature, and timing that support it.',
    Ingredients: 'Ingredients are systems, not interchangeable labels. Their water, fat, starch, protein, acidity, and aromatic compounds determine how they behave. Learn their function first and substitutions become much more predictable.',
    Cuisines: 'Study a cuisine through place, history, staple ingredients, meal structure, and the cooks who represent it. Avoid reducing a living food culture to a single flavor profile; begin with a faithful dish before improvising.',
    Recipes: 'Treat a recipe as both instructions and a model of cause and effect. Read it once for sequence, identify the doneness cues, prepare what the pace requires, and adjust only when you understand the role of the original step.',
    Troubleshooting: 'Good troubleshooting separates symptoms from causes. Stop, observe what changed, identify the most likely variable, and make the smallest useful correction. Large last-minute additions often create a second problem.',
    Reference: 'Use reference knowledge to make decisions in the moment. Ratios and rules are starting points; ingredient condition, equipment, altitude, batch size, and the result you want still determine the final choice.',
  },
  photography: {
    Camera: 'A camera records light, but the photographer controls viewpoint, timing, focus, and emphasis. Learn the few controls that change the picture, set the rest consistently, and keep attention on what is happening in front of the lens.',
    Exposure: 'Exposure is a creative allocation of light. Aperture, shutter speed, and ISO affect brightness differently, so choose first for depth of field and motion, then use ISO to reach a workable exposure within the camera’s limits.',
    Light: 'Light has direction, size, distance, color, and contrast. Before adding equipment, identify the brightest source, study the shadow edges, and decide whether the light supports the subject and mood.',
    Composition: 'Composition is the organization of attention. Position, scale, overlap, edges, contrast, and empty space tell the viewer what matters and in what order. Move the camera before reaching for a different lens.',
    Genres: 'A genre is more than a visual style: it carries working methods, ethical expectations, and audience assumptions. Study strong examples, understand the situation you are entering, and adapt technique to the subject rather than forcing a formula.',
    Editing: 'Editing should clarify the photograph rather than rescue an unclear decision. Select first, correct global tone and color, make restrained local adjustments, and judge the image at its intended output size.',
  },
  video: {
    Story: 'Video creates meaning through sequence. A useful shot changes what the viewer knows, feels, or expects. Plan the action, point of view, and transition before worrying about coverage for its own sake.',
    Camera: 'Camera choices shape motion, perspective, depth, and continuity. Lock a consistent technical baseline, choose the lens and position for story, and move the camera only when the movement reveals or emphasizes something.',
    Lighting: 'Lighting makes space, time, mood, and attention legible. Start with one motivated source, control its direction and spill, then add fill or separation only when the frame needs it.',
    Audio: 'Clear sound depends more on microphone position and monitoring than price. Get the microphone close, protect the recording from noise and overload, capture room tone, and listen through headphones while recording.',
    Editing: 'Editing is the control of information and time. Build the clearest sequence first, trim around intention and reaction, use sound to support continuity, and add style only after the story works without it.',
    Delivery: 'Delivery preserves the work you finished. Match frame size, frame rate, color, audio level, captions, and compression to the destination, then watch the exported file from beginning to end before publishing.',
  },
  drawing: {
    Fundamentals: 'Drawing begins with seeing relationships accurately. Reduce the subject to angles, shapes, proportions, and value groups; compare continuously instead of naming details and drawing from assumption.',
    Form: 'Construction turns flat shapes into believable volumes. Build with boxes, cylinders, spheres, cross-contours, and overlaps, then refine only after the major forms sit convincingly in space.',
    Perspective: 'Perspective describes how position and direction affect apparent size. Establish eye level, identify converging directions, and check spatial relationships before adding surface detail.',
    Light: 'Light explains form through grouped values. Separate light from shadow first, preserve the direction of the source, and use reflected light and highlights without breaking the larger value structure.',
    Figure: 'Figure drawing works from action to structure to anatomy. Capture balance, rhythm, and weight first; place the major masses next; use anatomy to explain the pose rather than decorate the contour.',
    Practice: 'Useful practice has a specific target, immediate comparison, and another attempt. Short focused studies, careful review, and redraws usually build skill faster than repeatedly finishing pieces without diagnosing them.',
  },
};

const videos: Record<SubjectId, Record<string, VideoGuide | undefined>> = {
  cooking: {
    Basics: { id: 'aopS3q6f1GY', title: 'Cooking Tips for Kitchen Beginners', channel: 'Epicurious', duration: '8:11' },
    Techniques: { id: 'dtEfBKJZrVQ', title: 'The 3 Knife Skills Everyone Should Know', channel: "America's Test Kitchen", duration: '13:06' },
    Ingredients: { id: 'sP_nGy6d35Y', title: 'The Science of Cooking: Atomic Ingredients', channel: 'Florida Department of Agriculture', duration: '5:42' },
    Recipes: { id: 'zOeyz25Flzo', title: 'How to (Actually) Follow a Recipe', channel: "America's Test Kitchen", duration: '9:54' },
    Troubleshooting: { id: 'tFGh_mBY7c0', title: 'Test Kitchen Solves 12 Common Cooking Mistakes', channel: 'Bon Appétit', duration: '11:27' },
    Reference: { id: 'f0SNVVy9J5Q', title: 'Food Science Explained in Two Minutes', channel: 'Abbey the Food Scientist', duration: '2:33' },
  },
  photography: {
    Camera: { id: 'V7z7BAZdt2M', title: 'Photography Basics in 10 Minutes', channel: 'David Manning', duration: '11:10' },
    Exposure: { id: 'Edvpu_939l4', title: 'ISO, Shutter Speed and Aperture Explained', channel: 'B&H Photo Video Pro Audio', duration: '3:31' },
    Light: { id: '_Ujf-x4XfNs', title: '4 Steps for Better Natural-Light Portraits', channel: 'Adorama', duration: '4:52' },
    Composition: { id: '7ZVyNjKSr0M', title: '9 Photo Composition Tips', channel: 'COOPH', duration: '3:10' },
    Genres: { id: 'vC4dhYeLiJE', title: '33 Photographic Genres Explained', channel: 'TheRedCyberGlass', duration: '8:06' },
    Editing: { id: 'vy0tu3QvYRA', title: 'Quick Photo Editing for Beginners', channel: 'Adobe Asia Pacific', duration: '2:40' },
  },
  video: {
    Story: { id: 'WMcWLFtGnAs', title: 'Directing Without Words: Visual Storytelling', channel: 'StudioBinder', duration: '9:25' },
    Camera: { id: 'NF64Sl0nbNQ', title: 'DSLR Video Settings', channel: 'B&H Photo Video Pro Audio', duration: '8:16' },
    Lighting: { id: 'nqMQZG68Wkc', title: 'Lighting 101: Intro to Light Placement', channel: 'Aputure', duration: '4:22' },
    Audio: { id: 'gULyPx-F_Xs', title: 'Basics of Audio for Video', channel: 'Spencer Fackrell', duration: '10:07' },
    Editing: { id: 'y7Ci_H9bYEk', title: 'Beginner’s Guide to Video Editing', channel: 'Think Media', duration: '10:43' },
    Delivery: { id: 'ONCHsxy_EP4', title: 'YouTube Export Settings Explained', channel: 'Mario So', duration: '7:34' },
  },
  drawing: {
    Fundamentals: { id: '2szSyXx8cZQ', title: 'Intro to Drawing Basics', channel: 'Proko', duration: '9:31' },
    Form: { id: 'qGs8-xBForM', title: 'The Secret of Simple Forms', channel: 'Proko', duration: '9:09' },
    Perspective: { id: 'XRrKohWdpeQ', title: 'How to Draw Using One-Point Perspective', channel: 'Circle Line Art School', duration: '9:26' },
    Light: { id: 'V3WmrWUEIJo', title: 'Shading Light and Form: Basics', channel: 'Proko', duration: '7:16' },
    Figure: { id: 'xbE0vYgng00', title: 'Figure Drawing: Gesture', channel: 'The Virtual Instructor', duration: '6:57' },
    Practice: { id: 'VhG7DENh-uk', title: 'How to Practice and Remember Efficiently', channel: 'YanSculpts', duration: '8:27' },
  },
};

const teachingMoves: Record<SubjectId, string[]> = {
  cooking: [
    'Set up the pan, ingredients, and tools before heat is involved. If possible, test a small amount first so the cost of an adjustment stays low.',
    'Watch the process rather than only the clock. Sound, steam, aroma, resistance, and color tell you whether heat and moisture are moving in the intended direction.',
    'Pause before correcting. Taste or check texture, name the missing quality, change one variable, and observe again before making another adjustment.',
  ],
  photography: [
    'Decide what the viewer should notice first, then choose position and framing. Make one clean baseline frame before changing settings or adding complexity.',
    'Change a single variable and compare the result at useful magnification. Check the subject, background, edges, motion, and focus—not only overall brightness.',
    'Make a deliberate final frame using what the comparison taught you. Record the setting or lighting choice so the result can be repeated later.',
  ],
  video: [
    'Define the story purpose of the shot and prepare a simple technical baseline. Rehearse the action once before recording the take you intend to use.',
    'Monitor picture and sound while the action happens. Check continuity, focus, exposure, microphone distance, and whether the shot adds new information.',
    'Review the take before leaving the setup. Capture a correction, a safety version, and any cutaway or room tone the edit will need.',
  ],
  drawing: [
    'Begin lightly with the largest direction, envelope, and proportion. Delay small contours until the main relationships are placed and checked.',
    'Construct through the subject with simple forms and comparison lines. Look for tilts, overlaps, negative shapes, and value boundaries that can be measured.',
    'Step back, identify the largest error, and correct that before polishing. Finish with only the edges and accents that strengthen the intended focus.',
  ],
};

const mistakesBySubject: Record<SubjectId, string[]> = {
  cooking: ['Using maximum heat by default instead of matching heat to the change you need.', 'Changing several ingredients at once, which makes the cause of improvement or failure unclear.', 'Following time alone while ignoring doneness cues, carryover cooking, and ingredient variation.'],
  photography: ['Changing settings before deciding what motion, depth, and visual emphasis the image needs.', 'Concentrating on the subject while bright distractions, tangencies, or clutter collect at the frame edges.', 'Judging a single frame in isolation instead of comparing a small sequence and learning from the differences.'],
  video: ['Collecting angles without knowing the editorial purpose of each shot.', 'Trusting meters or waveforms without also watching the image and monitoring the recorded sound.', 'Adding transitions, grading, or music before picture structure, continuity, and dialogue are working.'],
  drawing: ['Rendering details before proportion, gesture, perspective, and large value groups are stable.', 'Repeating the same attempt without comparing it to the reference or naming a specific error.', 'Using a dark committed line too early, leaving no room to search, construct, and correct.'],
};

const cuesBySubject: Record<SubjectId, string[]> = {
  cooking: ['The result changes predictably when you adjust heat, time, moisture, or seasoning.', 'You can describe doneness with sensory evidence instead of relying only on a timer.', 'A second attempt is more consistent because the setup and decision points are repeatable.'],
  photography: ['The subject is immediately clear and the frame edges do not compete for attention.', 'Exposure and focus support the intended motion, depth, and mood.', 'You can explain why the camera position and settings were chosen.'],
  video: ['Every shot has a clear story or continuity purpose.', 'Picture and sound remain technically usable through the entire take.', 'The sequence still communicates when decorative effects are removed.'],
  drawing: ['The subject reads at thumbnail size because the large shapes and values are organized.', 'Forms occupy believable space and overlaps describe their order.', 'Corrections become smaller as you move from structure toward detail.'],
};

export function createGuideArticle(subjectId: SubjectId, entry: AtlasEntry): GuideArticle {
  const subjectName = subjectId === 'video' ? 'video making' : subjectId;
  const query = `${entry.title} ${subjectName} concise tutorial`;
  const steps = entry.points.map((point, index) => ({
    title: point.replace(/[.]$/, ''),
    explanation: teachingMoves[subjectId][index % teachingMoves[subjectId].length],
  }));

  return {
    coreIdea: categoryFrames[subjectId][entry.category] ?? entry.summary,
    steps,
    cues: cuesBySubject[subjectId],
    mistakes: mistakesBySubject[subjectId],
    checklist: [
      `State the result you want from “${entry.title}” before you begin.`,
      `Choose one observable cue from the guide and pay attention to it during the attempt.`,
      'Record what you changed, what happened, and the one adjustment you will test next.',
    ],
    video: videos[subjectId][entry.category],
    videoSearchUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
  };
}
