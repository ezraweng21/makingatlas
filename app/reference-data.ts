import type { SubjectId } from './atlas-data';
export const referenceSheets: Record<
  SubjectId,
  {
    title: string;
    intro: string;
    columns: string[];
    rows: string[][];
    exercise: string[];
  }
> = {
  cooking: {
    title: 'Ingredient substitutions: preserve the function',
    intro:
      'These are decision aids, not universal one-for-one replacements. Check allergies and the actual recipe. Do not use this table to alter preservation or canning formulas.',
    columns: ['Need', 'Possible approach', 'What changes / what to check'],
    rows: [
      [
        'Acidity',
        'Lemon juice or a suitable vinegar',
        'Aroma and strength differ. Test a small amount in a sample; do not replace required canning acid by taste.',
      ],
      [
        'Liquid for deglazing',
        'Water or unsalted stock',
        'Stock adds its own flavor and body. Adjust salt after reduction.',
      ],
      [
        'Starch thickening',
        'A compatible starch slurry instead of flour-based thickening',
        'Texture, clarity, thickening power, and heat tolerance vary. Follow a tested ratio for the chosen starch.',
      ],
      [
        'Creaminess in a soup',
        'Blend some cooked vegetables or legumes into the liquid',
        'Adds body but not the same fat content or flavor as cream. Not a general baking substitute.',
      ],
      [
        'Fresh herb aroma',
        'Another soft herb that suits the dish',
        'The flavor identity changes. Dried herbs behave differently and usually need a different amount and timing.',
      ],
      [
        'Firm lentils in a salad',
        'Another lentil variety that holds its shape',
        'Split red lentils soften and break down readily; they are not an equivalent texture swap.',
      ],
    ],
    exercise: [
      'Name the ingredient’s job before replacing it.',
      'Change a small portion first. Compare taste and texture at serving temperature.',
      'Record the substitution and whether you would repeat it.',
    ],
  },
  photography: {
    title: 'Camera decisions and exposure tradeoffs',
    intro:
      'Settings are examples, not universal prescriptions. ISO changes output brightness behavior; it does not replace light captured at the sensor.',
    columns: ['Decision', 'Starting comparison', 'Watch for'],
    rows: [
      [
        'Freeze more motion',
        '1/125 → 1/250 second',
        'One stop less captured light at fixed aperture. Compensate appropriately without hiding the tradeoff.',
      ],
      [
        'More near-to-far sharpness',
        'f/4 → f/5.6',
        'About one stop less light. Keep focus distance fixed when testing aperture.',
      ],
      [
        'Similar output brightness',
        'ISO 400 → ISO 800',
        'One stop higher ISO. Noise and highlight behavior depend on camera and captured exposure.',
      ],
      [
        'Change perspective',
        'Move the camera closer or farther',
        'Near-to-far size relationships change. A lens change from the same position mainly changes framing.',
      ],
      [
        'Reduce camera shake',
        'Use stable support or shorter exposure',
        'Subject motion may remain even when the camera is stable.',
      ],
      [
        'Protect important highlights',
        'Inspect histogram and clipping warnings',
        'The graph does not identify which object is clipped. Compare with the actual scene.',
      ],
    ],
    exercise: [
      'Name the visual effect you want.',
      'Hold position, subject, and focus constant for a controlled test.',
      'Compare files at the same size and keep the settings with them.',
    ],
  },
  video: {
    title: 'A shot list that serves the edit',
    intro:
      'Plan essential coverage first. The downloadable CSV is a blank starting template; shooting order can differ from story order.',
    columns: ['Field', 'What to record', 'Why it matters'],
    rows: [
      [
        'Story beat',
        'What changes for the viewer',
        'Prevents collecting attractive angles without a purpose.',
      ],
      [
        'Shot size / angle',
        'Wide, medium, detail; camera position',
        'Separates spatial information from emphasis.',
      ],
      [
        'Action and handles',
        'Start before and end after the intended cut',
        'Gives the editor compatible action and sound.',
      ],
      [
        'Sound',
        'Dialogue, effects, room tone, microphone',
        'Makes audio a planned part of coverage.',
      ],
      [
        'Continuity',
        'Hand, object position, screen direction, eyeline',
        'Helps takes join without unintended jumps.',
      ],
      [
        'Priority and setup',
        'Essential / optional; location and lighting group',
        'Keeps the minimum complete scene achievable.',
      ],
    ],
    exercise: [
      'Plan a five-shot version of a simple task.',
      'Identify the one shot you cannot omit without losing the story.',
      'Assemble a rough cut before adding music or transitions.',
    ],
  },
  drawing: {
    title: 'A drawing practice loop you can evaluate',
    intro:
      'Use the printable worksheet for a focused session, not a page-count challenge. Pick one skill and compare a baseline with a correction.',
    columns: ['Study', 'Constraint', 'Success criterion'],
    rows: [
      [
        'Lines',
        'Ghost the movement; make one stroke',
        'A continuous mark with a diagnosable direction or endpoint error.',
      ],
      [
        'Ellipses',
        'Use axes and a light bounding shape',
        'Smooth ends and a consistent orientation.',
      ],
      [
        'Proportion',
        'Measure an outer envelope and two landmarks',
        'Independent comparisons agree before detail.',
      ],
      [
        'Perspective',
        'Identify edge families',
        'Compatible convergence, not arbitrary diagonal lines.',
      ],
      [
        'Values',
        'Choose three or five distinct steps',
        'The large light-dark pattern reads at thumbnail size.',
      ],
      [
        'Correction',
        'Change one named relationship',
        'You can point to the improvement in a second attempt.',
      ],
    ],
    exercise: [
      'Write one observable target.',
      'Make a baseline, identify the biggest mismatch, then redraw.',
      'Keep both attempts and name the next adjustment.',
    ],
  },
};
