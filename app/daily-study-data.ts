import type { SubjectId } from './atlas-data';
import type { VisualAssetId } from './visual-assets';
type Study = {
  title: string;
  label: string;
  context: string;
  notice: string;
  tryIt: string;
  entry: string;
  asset?: VisualAssetId;
  video?: string;
  source?: string;
  ingredients?: string;
};
export const dailyStudies: Record<SubjectId, Study[]> = {
  cooking: [
    {
      title: 'Jollof: build flavor around the grain',
      label: 'Dish study · West Africa',
      asset: 'jollof',
      context:
        'This photograph documents Ghanaian jollof. Jollof has country, regional, and household variations; one photograph is not a universal recipe.',
      ingredients:
        'Many versions build around rice, a tomato-and-pepper base, onion, cooking fat, and seasoned liquid. Follow a named cook’s version for the actual proportions.',
      notice:
        'Look at the coated, distinct grains. Color alone cannot tell you the ingredient list or how the rice was cooked.',
      tryIt:
        'Choose one Ghanaian or Nigerian cook’s recipe. Note when the aromatic base is ready before the rice enters, then compare the final texture with that cook’s cues.',
      entry: 'West African cooking: grains, stews, greens, and deep seasoning',
    },
    {
      title: 'Okonomiyaki: structure, moisture, and surface color',
      label: 'Dish study · Japan',
      asset: 'okonomiyaki',
      context:
        'Okonomiyaki has different regional assembly methods. This specific example shows noodles at the edge and contrasting toppings; the image source does not establish a regional style.',
      ingredients:
        'Cabbage, batter, eggs, and savory toppings appear in many versions; noodle inclusion and layering depend on the preparation.',
      notice:
        'Separate the cooked base from the toppings. A glossy sauce can hide surface color, so inspect the edges too.',
      tryIt:
        'Follow one identified style. Check cabbage moisture and the base’s structure before adding finishing sauces.',
      entry: 'Japanese cooking: seasonality, dashi, and contrast',
    },
    {
      title: 'Injera: a batter becomes a shared surface',
      label: 'Process study · Ethiopia',
      asset: 'injera',
      context:
        'A cook in Ankober, Ethiopia, pours batter across a broad griddle. This is a documented process photograph, not a complete fermentation method.',
      ingredients:
        'Teff is important in many injera traditions; flour mixtures and fermentation practices vary. Use a reliable specific recipe rather than guessing from the image.',
      notice:
        'Follow the pouring path and the broad cooking surface. The image cannot establish batter acidity or an exact fermentation time.',
      tryIt:
        'Read an Ethiopian or Eritrean cook’s method. Identify the cues for batter readiness, pouring, and cooking before attempting it.',
      entry: 'Ethiopian and Eritrean cooking: injera and layered stews',
    },
  ],
  photography: [
    {
      title: 'Depth of field: choose what stays legible',
      label: 'Photo comparison',
      asset: 'dof-comparison',
      context:
        'Two views of receding blocks make the sharpness range easy to compare. The source describes smaller- versus wider-aperture results; exact settings are not reliable enough to quote.',
      notice:
        'Compare the front stack first, then move toward the back. Where does the lettering stop being easy to read?',
      tryIt:
        'Photograph three objects at different distances. Keep the focus point fixed while comparing two apertures, compensating exposure safely.',
      entry: 'Depth of field in practice',
    },
    {
      title: 'A comparison can change too many things',
      label: 'Photography experiment',
      asset: 'dof-sensors',
      context:
        'These photographs use different sensor and lens combinations. They are useful observations, but not a controlled test of aperture alone.',
      notice:
        'Compare the subject, the cutting-mat lines, and background blur. Sensor format, focal length, aperture, and shutter duration all changed.',
      tryIt:
        'Design your own comparison that holds camera, position, focus, and framing fixed. Write down which variable you are testing.',
      entry: 'Sensor size, crop factor, and field of view',
    },
    {
      title: 'Read focus falloff across a surface',
      label: 'Photo analysis',
      asset: 'dof-checkers',
      context:
        'This checkerboard combines portions of two photographs of a book. It is a deliberate composite, not a single camera exposure.',
      notice:
        'Look for alternating sharp and soft patches farther from the near page edge. Their difference reveals how the two focus ranges diverge.',
      tryIt:
        'Photograph a page at an angle twice with different apertures. Compare the files side by side without applying unequal sharpening.',
      entry: 'Focus modes and autofocus areas',
    },
  ],
  video: [
    {
      title: 'A shot size changes what the audience knows',
      label: 'Watch and analyze · StudioBinder',
      video: 'AyML8xuKfoc',
      context:
        'Use StudioBinder’s creator-hosted shot-size guide as a viewing study. A wide view establishes relationships; a closer view selects detail.',
      notice:
        'Pause at a wide shot, medium shot, and close-up. Name the information available in each, not just its label.',
      tryIt:
        'Record one simple task in three sizes, giving every shot a different informational job.',
      entry: 'Coverage for a simple scene',
    },
    {
      title: 'Coverage that survives a simple cut',
      label: 'Watch and analyze · Film Riot',
      video: 'oNePOOLv-ew',
      context:
        'Film Riot demonstrates basic scene coverage. Use it to compare complete action with the closer material needed for an edit.',
      notice:
        'Look for action overlap and changes in framing. Ask where an editor could cut without losing the action.',
      tryIt:
        'Shoot a wide master, a detail, and a reaction; assemble them without transition effects.',
      entry: 'Coverage for a simple scene',
    },
    {
      title: 'A shot list is a decision list',
      label: 'Watch and analyze · StudioBinder',
      video: 'IhXMpBk3GDA',
      context:
        'This guide demonstrates shot-list planning. Adapt its production structure to a small scene rather than copying fields you do not need.',
      notice:
        'Identify which fields describe story purpose, which describe camera setup, and which help the shoot stay organized.',
      tryIt:
        'Download the shot-list template from the video reference desk and plan five essential shots.',
      entry: 'Create a shot list that helps',
    },
  ],
  drawing: [
    {
      title: 'Leonardo’s hands: construction stays visible',
      label: 'Study of the day · c.1490',
      asset: 'hands-study',
      context:
        'Leonardo da Vinci’s study of a woman’s hands is held in the Royal Collection, RCIN 912558. It is a historic study, not a documented sequence of drawing stages.',
      notice:
        'Compare exploratory outlines with darker accents. Look for hatching that follows a change in the hand’s form.',
      tryIt:
        'Make a small hand block-in, then use selective hatching to explain one turning plane. Keep structural corrections visible.',
      entry: 'Draw hands and feet structurally',
      source: 'https://www.rct.uk/collection/912558/a-study-of-a-womans-hands',
    },
    {
      title: 'Four decisions before detail',
      label: 'Construction study',
      context:
        'Work from an enclosing shape to volume, values, and selected edges. Each stage solves a different problem.',
      notice:
        'Use the stage buttons to see which information is added. Shading is not the first step.',
      tryIt:
        'Draw one simple box in four small panels, preserving the same viewpoint throughout.',
      entry: 'Construct objects from simple forms',
    },
    {
      title: 'Hatching can describe a surface',
      label: 'Mark-making study',
      asset: 'hands-study',
      context:
        'Return to the same historic drawing with a narrower question: how do repeated marks build tone without losing the larger form?',
      notice:
        'Find a region where marks become denser. Distinguish that tonal change from a heavier outer contour.',
      tryIt:
        'Draw three curved bands across a simple cylinder, then build one shadow with hatching that supports the turn.',
      entry: 'Shade form, not symbols',
    },
  ],
};
