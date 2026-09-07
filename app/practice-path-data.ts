import {
  deepPracticeExtras,
  type DeepPracticeSeed,
} from './practice-path-deep-data.ts';

export type PracticeLevelId = 'beginner' | 'intermediate' | 'advanced';
export type PracticeStatus = 'Practicing' | 'Ready' | 'Paused' | 'Revisit';
export type SessionPace = 'short' | 'standard' | 'deep';

export type SuggestedRepetitions = {
  minimum: number;
  maximum: number;
  note: string;
};

export type Variation = {
  kind:
    | 'Vegetarian'
    | 'Omnivore'
    | 'Budget'
    | 'Limited equipment'
    | 'Traditional'
    | 'Digital'
    | 'Phone'
    | 'Interchangeable-lens'
    | 'Camera'
    | 'Solo';
  instruction: string;
  parallelSkill?: boolean;
};

export type EvidenceCriterion = { label: string; observation: string };
export type SafetyNote = {
  text: string;
  sourceLabel: string;
  sourceUrl: string;
};

export type PracticeAction = {
  id: string;
  phase:
    | 'Learn'
    | 'Prepare'
    | 'Cook'
    | 'Compare'
    | 'Repeat'
    | 'Vary'
    | 'Demonstrate';
  title: string;
  instruction: string;
  activeMinutes: number;
  passiveMinutes: number;
  equipment: string[];
  ingredients: string[];
  repetitions: SuggestedRepetitions;
  sensoryCues: string[];
  variable: string;
  commonFailure: string;
  correction: string;
  evidence: EvidenceCriterion[];
  lessonReferences: string[];
  variations: Variation[];
  safetyNotes: SafetyNote[];
};

export type SkillArc = {
  id: string;
  number: number;
  title: string;
  outcome: string;
  actions: PracticeAction[];
};

export type PracticeLevel = {
  id: PracticeLevelId;
  title: string;
  purpose: string;
  arcs: SkillArc[];
};

export type PracticePath = {
  id: string;
  subject: 'cooking' | 'drawing' | 'photography' | 'video';
  title: string;
  description: string;
  levels: PracticeLevel[];
};

const FDA_URL =
  'https://www.fda.gov/food/buy-store-serve-safe-food/everyday-food-safety-young-adults';
const USDA_URL =
  'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart';

type ArcSeed = {
  level: PracticeLevelId;
  title: string;
  outcome: string;
  task: string;
  ingredients: string[];
  equipment: string[];
  cues: string[];
  variable: string;
  failure: string;
  correction: string;
  evidence: string;
  lesson: string;
  active?: number;
  passive?: number;
  safety?: 'fda' | 'usda';
};

const seeds: ArcSeed[] = [
  {
    level: 'beginner',
    title: 'Kitchen safety and sanitation',
    outcome:
      'Move through a cooking session without spreading raw-food contamination.',
    task: 'Set up and execute a clean/separate/cook/chill drill using a raw-protein package and two ready-to-eat vegetables',
    ingredients: [
      '1 sealed raw-protein package or a clearly labeled simulation bag',
      '2 vegetables',
      'soap and clean towels',
    ],
    equipment: ['two cutting boards', 'chef knife', 'instant-read thermometer'],
    cues: [
      'hands and handles stay visibly clean',
      'raw and ready-to-eat zones never cross',
      'cold food returns promptly to refrigeration',
    ],
    variable: 'the order in which raw and ready-to-eat ingredients are handled',
    failure: 'A contaminated hand or utensil touches a clean surface.',
    correction:
      'Stop, identify every contact point, wash hands, and clean and sanitize affected surfaces before continuing.',
    evidence:
      'You can narrate and maintain clean, separate, cook, and chill controls without a reminder.',
    lesson: 'Control heat without guessing',
    active: 25,
    safety: 'fda',
  },
  {
    level: 'beginner',
    title: 'Setting up a functional workspace',
    outcome: 'Arrange a small station that supports safe, calm movement.',
    task: 'Prepare a vegetable-and-rice station with waste bowl, clean zone, hot zone, and landing space before turning on heat',
    ingredients: ['1 onion', '1 carrot', '150 g rice'],
    equipment: [
      'cutting board',
      'knife',
      'medium saucepan',
      'three small bowls',
    ],
    cues: [
      'tools are reachable without crossing the burner',
      'scraps leave the board immediately',
      'one clear landing zone remains',
    ],
    variable: 'station layout',
    failure:
      'Needed tools are behind hot cookware or the board fills with scraps.',
    correction:
      'Move tools to the dominant-hand side and add a nearby waste bowl.',
    evidence:
      'You complete the prep with no unsafe reaches and reset the station during passive time.',
    lesson: 'Organize mise en place',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Reading and sequencing a recipe',
    outcome: 'Turn prose instructions into a workable order of operations.',
    task: 'Annotate and cook Weeknight tomato pasta for two, marking dependencies and start times before beginning',
    ingredients: [
      '160 g dried pasta',
      '200 g canned tomatoes',
      '15 ml olive oil',
      '1 garlic clove',
    ],
    equipment: ['pot', 'wide skillet', 'colander or tongs', 'timer'],
    cues: [
      'sauce is ready before pasta needs it',
      'pasta enters sauce slightly firm',
      'both finish together',
    ],
    variable: 'when the sauce begins relative to the water',
    failure: 'A component waits long enough to overcook or cool.',
    correction:
      'Work backward from the pasta finish and start the slower dependency first.',
    evidence:
      'Your written sequence predicts the actual finish within five minutes.',
    lesson: 'Read a recipe like a cook',
    active: 25,
    passive: 10,
  },
  {
    level: 'beginner',
    title: 'Mise en place',
    outcome: 'Prepare only what the pace of a recipe requires.',
    task: 'Cook a three-stage vegetable sauté after grouping ingredients by entry time',
    ingredients: [
      '150 g onion',
      '150 g bell pepper',
      '100 g spinach',
      '15 ml oil',
    ],
    equipment: ['knife', 'board', 'three prep bowls', 'wide skillet'],
    cues: [
      'each group is ready before its turn',
      'board stays usable',
      'spinach enters last and remains bright',
    ],
    variable: 'how much is pre-cut versus cut during passive time',
    failure:
      'Fast-cooking ingredients wait while another item is still being cut.',
    correction:
      'Read the method again and group by entry time, not ingredient list order.',
    evidence:
      'No pan stage pauses for missing prep and the station is mostly reset by serving.',
    lesson: 'Organize mise en place',
    active: 25,
  },
  {
    level: 'beginner',
    title: 'Knife safety and foundational cuts',
    outcome: 'Produce stable, repeatable cuts at a controlled pace.',
    task: 'Cut one onion, two carrots, and one potato into 12 mm pieces, then compare cooking-sized samples',
    ingredients: ['1 onion', '2 carrots', '1 medium potato'],
    equipment: [
      'sharp chef knife',
      'stable cutting board',
      'damp towel',
      'ruler',
    ],
    cues: [
      'board does not slide',
      'guide-hand fingertips stay tucked',
      'pieces share similar thickness',
    ],
    variable: 'cut size: 6 mm versus 12 mm',
    failure: 'Pieces rock, roll, or differ enough to cook unevenly.',
    correction:
      'Create a flat base first, slow down, and measure the first few guide pieces.',
    evidence:
      'At least 8 of 10 sampled pieces are within 3 mm and all cuts use a stable base.',
    lesson: 'Knife skills from the beginning',
    active: 25,
  },
  {
    level: 'beginner',
    title: 'Measuring by volume and mass',
    outcome: 'Measure consistently and recognize when precision matters.',
    task: 'Measure flour, water, and salt three times by volume, then weigh each result and record the spread',
    ingredients: ['300 g all-purpose flour', '500 ml water', '30 g salt'],
    equipment: [
      'digital scale',
      'dry cups',
      'liquid measure',
      'measuring spoons',
      'three bowls',
    ],
    cues: [
      'scale returns to zero',
      'liquid meniscus is read at eye level',
      'flour is not compressed',
    ],
    variable: 'scooped versus spooned flour',
    failure: 'Repeated volume measures produce a wide mass spread.',
    correction:
      'Level without packing, use the correct vessel, and weigh precision-sensitive ingredients.',
    evidence:
      'You can explain the spread and repeat each mass within 2 percent.',
    lesson: 'Bake by understanding structure',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Reading heat through sensory cues',
    outcome: 'Adjust a burner from live evidence instead of knob position.',
    task: 'Toast three 30 g batches of mushrooms at low, medium, and high heat while logging sound, steam, aroma, and color each minute',
    ingredients: ['90 g sliced mushrooms', '15 ml neutral oil', '1 g salt'],
    equipment: ['skillet', 'timer', 'spatula'],
    cues: [
      'sizzle strengthens after moisture falls',
      'steam clears before browning',
      'nutty aroma arrives before scorching',
    ],
    variable: 'burner setting',
    failure:
      'The pan is silent and watery or the oil smokes before food enters.',
    correction:
      'Change heat one step, wait for the pan to respond, and use sound plus steam as the next check.',
    evidence:
      'You identify the useful browning window and reproduce it without naming a knob number.',
    lesson: 'Control heat without guessing',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Boiling, simmering, and blanching',
    outcome: 'Match water movement to the texture a food needs.',
    task: 'Cook 300 g green beans in thirds using a rolling boil, gentle simmer, and 3-minute blanch with ice cooling',
    ingredients: ['300 g green beans', '2 L water', '20 g salt', 'ice'],
    equipment: ['large pot', 'slotted spoon', 'three bowls', 'timer'],
    cues: [
      'rolling boil breaks continuously',
      'simmer shows lazy bubbles',
      'blanched beans stay bright and crisp-tender',
    ],
    variable: 'water movement and cooling method',
    failure: 'Beans turn olive, waterlogged, or cook unevenly.',
    correction:
      'Use more water, restore the boil quickly, and stop carryover cooking promptly.',
    evidence:
      'You can identify all three samples blind by texture and explain their uses.',
    lesson: 'Control heat without guessing',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Egg Laboratory',
    outcome: 'Control protein setting across eight distinct egg methods.',
    task: 'Cook a two-egg soft scramble, tracking pan heat, curd size, gloss, and carryover',
    ingredients: ['2 large eggs', '5 g butter or oil', '1 g salt'],
    equipment: ['20 cm skillet', 'silicone spatula', 'timer'],
    cues: [
      'quiet sizzle',
      'small glossy curds',
      'eggs remain softly set after plating',
    ],
    variable: 'low versus medium heat',
    failure: 'Curds become dry before plating.',
    correction:
      'Lower heat, remove the pan earlier, and keep folding through carryover.',
    evidence:
      'Two successive scrambles finish glossy with the intended curd size.',
    lesson: 'Eggs: eight methods compared',
    active: 15,
    safety: 'usda',
  },
  {
    level: 'beginner',
    title: 'Sautéing vegetables without steaming',
    outcome: 'Brown vegetables while preserving a chosen texture.',
    task: 'Sauté 300 g zucchini in one batch and two half-batches, keeping oil and heat constant',
    ingredients: ['300 g zucchini', '20 ml neutral oil', '2 g salt'],
    equipment: ['30 cm skillet', 'spatula', 'scale'],
    cues: [
      'steam clears quickly',
      'contact sides color',
      'centers remain tender rather than collapsed',
    ],
    variable: 'batch size',
    failure: 'Released water pools and the zucchini softens without color.',
    correction:
      'Remove half the food, allow the pan to recover, and salt later.',
    evidence:
      'You reproduce browned edges with no pooled liquid in two batches.',
    lesson: 'Sauté without steaming',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Roasting vegetables evenly',
    outcome: 'Coordinate cut size, oil, spacing, and oven position.',
    task: 'Roast 600 g mixed carrots and cauliflower on one sheet with measured cuts and spacing',
    ingredients: [
      '300 g carrots',
      '300 g cauliflower',
      '30 ml oil',
      '5 g salt',
    ],
    equipment: ['sheet pan', 'oven', 'knife', 'ruler', 'timer'],
    cues: [
      'edges brown before centers collapse',
      'pieces release cleanly when ready to turn',
      'aroma is sweet and roasted, not acrid',
    ],
    variable: 'cut size or pan spacing',
    failure: 'Small pieces burn while large pieces remain firm.',
    correction:
      'Sort by density and size, then separate or stagger their start times.',
    evidence:
      'At least 80 percent of pieces reach similar tenderness and browning.',
    lesson: 'Roast vegetables evenly',
    active: 20,
    passive: 25,
  },
  {
    level: 'beginner',
    title: 'Grains by absorption',
    outcome: 'Produce a repeatable grain texture on your stove.',
    task: 'Cook 150 g long-grain rice by absorption, recording water mass, first simmer, covered time, and rest',
    ingredients: ['150 g long-grain rice', '240 g water', '2 g salt'],
    equipment: ['lidded saucepan', 'scale', 'timer', 'fork'],
    cues: [
      'surface holes appear before covering',
      'steam becomes gentle',
      'grains separate after the rest',
    ],
    variable: 'water amount by 15 g',
    failure:
      'The bottom scorches while the top stays firm, or grains turn wet and broken.',
    correction:
      'Use the lowest stable simmer, keep the lid closed, and change only water next time.',
    evidence:
      'Two batches have the intended texture with the same recorded ratio.',
    lesson: 'Cook grains by absorption',
    active: 10,
    passive: 25,
  },
  {
    level: 'beginner',
    title: 'Lentils and beans',
    outcome: 'Choose and cook legumes for intact or creamy texture.',
    task: 'Simmer 200 g green lentils and remove samples at three doneness points',
    ingredients: [
      '200 g green lentils',
      '750 ml water',
      '1 bay leaf',
      '5 g salt',
    ],
    equipment: ['saucepan', 'fine strainer', 'timer', 'three tasting bowls'],
    cues: [
      'raw center disappears',
      'skins remain mostly intact',
      'broth becomes lightly starchy',
    ],
    variable: 'salt timing or simmer strength',
    failure: 'Lentils split outside while remaining chalky inside.',
    correction: 'Reduce to a gentler simmer and begin tasting earlier.',
    evidence:
      'You choose and reproduce one doneness point suited to salad or braise.',
    lesson: 'Lentils: types, ratios, and uses',
    active: 15,
    passive: 30,
  },
  {
    level: 'beginner',
    title: 'Pasta and simple sauces',
    outcome: 'Finish pasta and sauce as one integrated dish.',
    task: 'Cook 160 g pasta and finish it in a reduced tomato sauce using measured pasta water',
    ingredients: [
      '160 g pasta',
      '250 g canned tomatoes',
      '15 ml olive oil',
      '15 g hard cheese optional',
    ],
    equipment: ['pot', 'wide skillet', 'tongs', 'liquid measure'],
    cues: [
      'sauce clings rather than pools',
      'pasta retains a firm core',
      'surface looks glossy, not oily',
    ],
    variable: 'amount of pasta water added in 30 ml steps',
    failure: 'Sauce is watery or sits separately from the pasta.',
    correction:
      'Transfer earlier, add less water at a time, and toss over active heat.',
    evidence:
      'The sauce coats every piece and leaves no watery ring after two minutes.',
    lesson: 'Weeknight tomato pasta',
    active: 25,
  },
  {
    level: 'beginner',
    title: 'Seasoning and structured tasting',
    outcome: 'Diagnose salt, acid, aroma, body, and texture separately.',
    task: 'Divide 600 ml unsalted vegetable soup into four samples and adjust salt, acid, fat, and herbs one variable at a time',
    ingredients: [
      '600 ml unsalted vegetable soup',
      '6 g salt',
      '15 ml lemon juice',
      '15 ml olive oil',
      '5 g herbs',
    ],
    equipment: ['four cups', 'measuring spoons', 'tasting spoons', 'notes'],
    cues: [
      'flavor becomes clearer before salty',
      'acid lifts the finish',
      'fat rounds harsh edges',
      'herbs add fresh aroma',
    ],
    variable: 'one seasoning dimension per sample',
    failure: 'Several additions obscure which change helped.',
    correction:
      'Return to the untouched baseline and make one measured addition.',
    evidence:
      'You can name the missing dimension and repeat the preferred adjustment in the whole pot.',
    lesson: 'Balance flavor deliberately',
    active: 20,
  },
  {
    level: 'beginner',
    title: 'Breakfast and one-pan meals',
    outcome: 'Sequence wet vegetables, eggs, and a finish in one pan.',
    task: 'Cook eggs and greens for two with a clean sequence and one bright or crunchy finish',
    ingredients: [
      '4 eggs',
      '150 g leafy greens',
      '60 g onion',
      '10 ml oil',
      '1 lemon',
    ],
    equipment: ['large skillet', 'spatula', 'knife', 'two plates'],
    cues: [
      'vegetable moisture evaporates before eggs',
      'eggs set gently',
      'finish stays crisp or fresh',
    ],
    variable: 'when the eggs enter',
    failure: 'Eggs become watery or overcook while vegetables finish.',
    correction:
      'Cook and drain wet vegetables first, then lower heat before eggs.',
    evidence:
      'Both portions arrive warm with distinct egg, vegetable, and finishing textures.',
    lesson: 'Breakfast eggs and greens',
    active: 20,
    safety: 'usda',
  },
  {
    level: 'beginner',
    title: 'Storage, leftovers, and reheating',
    outcome: 'Cool, label, store, and reheat a cooked meal safely.',
    task: 'Portion 600 g cooked grain-and-vegetable mixture into shallow containers, label it, chill it, and reheat one serving',
    ingredients: ['600 g freshly cooked grain-and-vegetable mixture'],
    equipment: [
      'two shallow containers',
      'labels',
      'refrigerator',
      'saucepan or microwave',
      'thermometer',
    ],
    cues: [
      'steam can escape before sealing as directed',
      'container is shallow',
      'reheated food is steaming throughout',
    ],
    variable: 'portion depth',
    failure:
      'A deep covered mass stays warm too long or reheats with cold centers.',
    correction:
      'Divide into shallower portions and stir or rotate during reheating.',
    evidence:
      'You can describe the storage timeline and verify the reheated center with a thermometer.',
    lesson: 'Sequence a complete meal',
    active: 15,
    passive: 30,
    safety: 'fda',
  },
  {
    level: 'beginner',
    title: 'Beginner capstone: a timed two-component meal',
    outcome: 'Serve two components together using a written sequence.',
    task: 'Cook absorption rice and evenly roasted vegetables for two, then season and serve both hot',
    ingredients: [
      '150 g rice',
      '500 g mixed vegetables',
      '30 ml oil',
      '1 lemon',
      'salt',
    ],
    equipment: ['lidded saucepan', 'sheet pan', 'oven', 'knife', 'timer'],
    cues: [
      'rice rests while vegetables finish',
      'vegetables retain browned edges',
      'final seasoning is checked before serving',
    ],
    variable: 'start-time offset between components',
    failure: 'One component waits and loses its intended texture.',
    correction:
      'Mark the passive windows and shift the longer component first.',
    evidence:
      'Complete the meal twice under different timing or ingredient conditions with both parts ready within five minutes.',
    lesson: 'Sequence a complete meal',
    active: 30,
    passive: 30,
  },
  {
    level: 'intermediate',
    title: 'Browning and searing',
    outcome: 'Build a controlled crust without overcooking the center.',
    task: 'Sear four equal mushroom slabs or protein portions after drying and weighing them',
    ingredients: [
      '400 g king oyster mushrooms or four protein portions',
      '20 ml high-heat oil',
      '4 g salt',
    ],
    equipment: [
      'heavy skillet',
      'tongs',
      'thermometer for animal protein',
      'rack',
    ],
    cues: [
      'steady strong sizzle',
      'food releases after crust forms',
      'fond is brown rather than black',
    ],
    variable: 'surface dryness or crowding',
    failure: 'Food sticks, steams, or blackens before browning evenly.',
    correction:
      'Dry more thoroughly, reduce batch size, and let the pan recover.',
    evidence:
      'Three of four portions show even crust and the intended safe interior.',
    lesson: 'Browning: moisture, space, and contact',
    active: 25,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Deglazing and pan sauces',
    outcome: 'Convert fond into a balanced, nappe-like sauce.',
    task: 'Sear mushrooms, deglaze with 120 ml liquid, reduce by half, and finish with 15 g cold fat',
    ingredients: [
      '250 g mushrooms',
      '120 ml stock or wine',
      '15 g butter or olive oil',
      '5 ml vinegar',
    ],
    equipment: ['stainless skillet', 'wooden spoon', 'liquid measure'],
    cues: [
      'fond is mahogany not burned',
      'bubbles become slower as liquid reduces',
      'sauce lightly coats a spoon',
    ],
    variable: 'final reduction amount',
    failure: 'Sauce tastes scorched, salty, or remains thin.',
    correction:
      'Discard black fond; otherwise add unsalted liquid and reduce before final seasoning.',
    evidence:
      'The sauce coats the food without pooling and tastes balanced after two repeats.',
    lesson: 'Deglaze and build a pan sauce',
    active: 25,
  },
  {
    level: 'intermediate',
    title: 'Braising',
    outcome: 'Use low heat and time to turn a firm ingredient tender.',
    task: 'Braise 500 g cabbage wedges or chuck in 250 ml aromatic liquid, tracking temperature and tenderness',
    ingredients: [
      '500 g cabbage wedges or chuck',
      '250 ml stock',
      '100 g onion',
      '15 ml oil',
    ],
    equipment: ['heavy lidded pot', 'tongs', 'thermometer', 'timer'],
    cues: [
      'liquid barely trembles',
      'surface browning remains visible above liquid',
      'a skewer meets little resistance at finish',
    ],
    variable: 'oven versus stovetop heat',
    failure:
      'Exterior dries while connective tissue or plant fibers remain firm.',
    correction:
      'Lower heat, cover more completely, and extend time rather than boiling harder.',
    evidence:
      'Two batches reach the target tenderness without shredding or drying.',
    lesson: 'Braise for tenderness',
    active: 25,
    passive: 90,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Poaching and steaming',
    outcome: 'Cook delicate food evenly with gentle moist heat.',
    task: 'Steam two 150 g vegetable packets or poach two equal fish/tofu portions while logging liquid movement',
    ingredients: [
      '300 g bok choy, tofu, or fish',
      '500 ml water or broth',
      '10 g ginger',
    ],
    equipment: [
      'steamer or shallow pan with lid',
      'thermometer when required',
      'timer',
    ],
    cues: [
      'vapor circulates without food sitting in water',
      'poaching liquid barely moves',
      'surface remains moist and intact',
    ],
    variable: 'steam exposure or liquid temperature',
    failure: 'Food breaks, turns soggy, or develops dry edges.',
    correction:
      'Reduce agitation, equalize thickness, and stop cooking sooner.',
    evidence:
      'Two equal portions finish within one minute of each other at the intended texture and safe temperature.',
    lesson: 'Poach gently and precisely',
    active: 20,
    passive: 15,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Shallow- and deep-frying',
    outcome: 'Maintain oil temperature and a crisp coating safely.',
    task: 'Fry three 100 g batches of battered cauliflower or chicken, measuring oil recovery between batches',
    ingredients: [
      '300 g cauliflower or chicken pieces',
      '100 g flour',
      '150 ml water',
      '1 L frying oil',
    ],
    equipment: ['deep heavy pot', 'clip thermometer', 'spider', 'rack', 'lid'],
    cues: [
      'bubbles are vigorous but controlled',
      'coating sets before deep color',
      'oil returns to target before next batch',
    ],
    variable: 'batch size',
    failure:
      'Coating absorbs oil, detaches, or browns before the center is done.',
    correction:
      'Reduce batch size, restore oil temperature, and adjust piece thickness.',
    evidence:
      'Two batches remain crisp for five minutes and any animal protein reaches a verified safe temperature.',
    lesson: 'Shallow- and deep-fry safely',
    active: 35,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Protein doneness and resting',
    outcome: 'Use temperature and carryover—not color alone—to land doneness.',
    task: 'Cook three equal tofu steaks or animal-protein portions and log pull temperature, rest, and final temperature',
    ingredients: [
      '3 equal tofu steaks or protein portions',
      '15 ml oil',
      '3 g salt',
    ],
    equipment: ['skillet or oven', 'instant-read thermometer', 'rack', 'timer'],
    cues: [
      'surface browns evenly',
      'temperature rise slows during rest',
      'juices or moisture redistribute',
    ],
    variable: 'pull temperature',
    failure:
      'Center overshoots while resting or is unsafe despite browned exterior.',
    correction:
      'Measure in the thickest part, pull earlier, and verify final safe temperature.',
    evidence:
      'Two portions finish within 3°F/2°C of the chosen safe target after resting.',
    lesson: 'Control heat without guessing',
    active: 25,
    passive: 10,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Stocks, broths, and soups',
    outcome: 'Separate extraction, body, seasoning, and finishing.',
    task: 'Make 1.5 L vegetable or bone stock, reserve unsalted samples at 30, 60, and 90 minutes, then build soup',
    ingredients: [
      '500 g vegetable trimmings or bones',
      '2 L water',
      '150 g aromatics',
      '1 bay leaf',
    ],
    equipment: ['stockpot', 'fine strainer', 'three cups', 'timer'],
    cues: [
      'liquid trembles rather than boils',
      'aroma changes from raw to integrated',
      'samples reveal extraction before salt',
    ],
    variable: 'extraction time',
    failure: 'Stock becomes muddy, bitter, greasy, or too salty to reduce.',
    correction:
      'Use a gentler simmer, skim as needed, and delay heavy seasoning.',
    evidence:
      'You can identify the useful extraction point and turn the stock into a balanced soup.',
    lesson: 'Stocks and broths: body versus seasoning',
    active: 30,
    passive: 90,
    safety: 'fda',
  },
  {
    level: 'intermediate',
    title: 'Emulsions and broken-sauce repair',
    outcome: 'Build and recover a stable oil-in-water emulsion.',
    task: 'Whisk a 120 ml vinaigrette or mayonnaise, deliberately split one half, then repair it from a fresh base',
    ingredients: [
      '90 ml oil',
      '30 ml vinegar or lemon',
      '10 g mustard or egg yolk',
      '2 g salt',
    ],
    equipment: ['two bowls', 'whisk', 'measuring jug'],
    cues: [
      'droplets disappear into a uniform sauce',
      'texture thickens as dispersion improves',
      'repaired sauce leaves no oil ring',
    ],
    variable: 'rate of oil addition',
    failure: 'A glossy oil pool forms around a thin base.',
    correction:
      'Start with a fresh teaspoon of water or emulsifier and whisk in the broken sauce gradually.',
    evidence:
      'The repaired half remains uniform for ten minutes and matches the control texture.',
    lesson: 'Build and repair an emulsion',
    active: 20,
    safety: 'fda',
  },
  {
    level: 'intermediate',
    title: 'Roux, starches, and reduction',
    outcome: 'Choose a thickening system for the desired body and flavor.',
    task: 'Make three 250 ml sauces: pale roux, cornstarch slurry, and reduced stock, then compare flow and flavor',
    ingredients: ['750 ml stock', '20 g flour', '20 g fat', '12 g cornstarch'],
    equipment: ['three saucepans', 'whisk', 'scale', 'spoons'],
    cues: [
      'roux loses raw-flour aroma',
      'slurry turns translucent as it activates',
      'reduction develops slower bubbles',
    ],
    variable: 'thickening mechanism',
    failure: 'Sauce lumps, tastes raw, or becomes gluey.',
    correction:
      'Disperse starch before hot liquid and stop once the desired coating is reached.',
    evidence:
      'You can match each sauce to an application and reproduce the selected consistency.',
    lesson: 'Flour, starch, and thickening',
    active: 35,
  },
  {
    level: 'intermediate',
    title: 'Dough, hydration, and gluten',
    outcome: 'Read how water, rest, and mixing alter dough strength.',
    task: 'Mix three 150 g flour doughs at 55, 65, and 75 percent hydration with equal salt and rest',
    ingredients: ['450 g bread flour', '293 g water total', '9 g salt'],
    equipment: ['scale', 'three bowls', 'bench scraper', 'timer'],
    cues: [
      'higher hydration feels extensible and sticky',
      'rest reduces roughness',
      'windowpane strengthens with mixing',
    ],
    variable: 'hydration percentage',
    failure: 'Dough tears immediately or becomes unmanageably sticky.',
    correction:
      'Rest before adding flour, then use folds and wet hands for higher hydration.',
    evidence:
      'You correctly rank the blind doughs and choose one for a stated bread style.',
    lesson: 'Develop gluten on purpose',
    active: 35,
    passive: 60,
  },
  {
    level: 'intermediate',
    title: 'Baking structure',
    outcome:
      'Connect ingredient ratios and mixing to rise, crumb, and tenderness.',
    task: 'Bake two six-muffin half-batches, mixing one just to combine and one for an extra 90 seconds',
    ingredients: [
      '240 g flour',
      '120 g sugar',
      '8 g baking powder',
      '2 eggs',
      '240 ml milk',
      '100 g butter',
    ],
    equipment: ['scale', 'two bowls', 'muffin pan', 'oven', 'timer'],
    cues: [
      'proper batter remains lumpy',
      'tops dome without tunnels',
      'crumb springs gently',
    ],
    variable: 'mixing duration',
    failure: 'Tunnels, toughness, spreading, or a dense center appear.',
    correction:
      'Verify leavener and oven heat, then reduce mixing after flour is hydrated.',
    evidence:
      'You explain the crumb difference and reproduce the preferred structure.',
    lesson: 'Bake by understanding structure',
    active: 30,
    passive: 25,
    safety: 'fda',
  },
  {
    level: 'intermediate',
    title: 'Pickling',
    outcome: 'Control acid, salt, cut size, and time in a refrigerated pickle.',
    task: 'Quick-pickle 300 g cucumber in three thicknesses with a measured vinegar brine',
    ingredients: [
      '300 g cucumber',
      '180 ml 5% acidity vinegar',
      '120 ml water',
      '12 g salt',
      '15 g sugar',
    ],
    equipment: [
      'knife or mandoline with guard',
      'scale',
      'three jars',
      'refrigerator',
    ],
    cues: [
      'thin pieces acidify first',
      'thicker pieces retain crunch',
      'brine stays clean-smelling',
    ],
    variable: 'slice thickness',
    failure: 'Texture turns limp or flavor remains uneven.',
    correction: 'Use colder produce, measured cuts, and enough brine contact.',
    evidence:
      'You select a thickness for same-day and next-day service and explain why.',
    lesson: 'Pickle for brightness and preservation',
    active: 20,
    passive: 60,
    safety: 'fda',
  },
  {
    level: 'intermediate',
    title: 'Fermentation fundamentals',
    outcome:
      'Follow a tested vegetable-fermentation process and recognize expected change.',
    task: 'Prepare a 500 g cabbage ferment using a tested salt ratio, label it, and log aroma, gas, submersion, and time',
    ingredients: [
      '500 g cabbage',
      'salt amount specified by tested recipe',
      'spices from tested recipe',
    ],
    equipment: ['scale', 'clean fermentation jar', 'weight', 'label'],
    cues: [
      'vegetables remain submerged when required',
      'clean sour aroma develops',
      'gas activity follows the tested method',
    ],
    variable: 'fermentation temperature within the tested range',
    failure:
      'Unknown growth, putrid aroma, loss of submersion, or untracked ratio occurs.',
    correction:
      'Do not taste a questionable batch; discard it and restart with a tested process.',
    evidence:
      'Your complete log matches the tested process and you can state its critical controls.',
    lesson: 'Fermentation fundamentals',
    active: 30,
    passive: 1440,
    safety: 'fda',
  },
  {
    level: 'intermediate',
    title: 'Direct and indirect grilling',
    outcome: 'Use two heat zones to separate browning from doneness.',
    task: 'Grill four vegetable wedges or equal protein portions, moving between direct and indirect zones',
    ingredients: [
      '500 g cabbage wedges or four protein portions',
      '20 ml oil',
      '4 g salt',
    ],
    equipment: ['grill', 'long tongs', 'thermometer', 'clean platter'],
    cues: [
      'direct zone marks and browns quickly',
      'indirect zone cooks without flare-up',
      'lid temperature recovers after closing',
    ],
    variable: 'time spent over each zone',
    failure: 'Exterior chars before the center is tender or safe.',
    correction:
      'Move to indirect heat earlier and verify doneness with texture plus temperature.',
    evidence:
      'Two portions show controlled browning and the intended safe center without flare-up damage.',
    lesson: 'Grill with direct and indirect heat',
    active: 30,
    passive: 15,
    safety: 'usda',
  },
  {
    level: 'intermediate',
    title: 'Aromatics, spices, and chiles',
    outcome: 'Build distinct aromatic layers without scorching.',
    task: 'Make three 250 ml tomato bases using dry-toasted, fat-bloomed, and finishing spices',
    ingredients: [
      '750 g tomatoes',
      '150 g onion',
      '15 g whole spices',
      '1 fresh or dried chile',
      '30 ml oil',
    ],
    equipment: ['three saucepans', 'spice grinder or mortar', 'timer'],
    cues: [
      'toasted spices smell vivid before smoking',
      'bloomed spices color the oil',
      'finishing spice remains bright',
    ],
    variable: 'when spice is added',
    failure: 'The base tastes dusty, bitter, or generically hot.',
    correction:
      'Use lower heat, shorter blooming, and keep one aromatic portion for the finish.',
    evidence:
      'A blind taster can distinguish all three treatments and you select one intentionally.',
    lesson: 'Spices: bloom, toast, or finish',
    active: 35,
  },
  {
    level: 'intermediate',
    title: 'Ingredient functions and substitutions',
    outcome: 'Replace an ingredient by matching its jobs, not its name.',
    task: 'Bake or cook two small batches of one formula, replacing one binder, acid, fat, or liquid by function',
    ingredients: [
      'one standard half-batch formula',
      'one measured functional substitute',
    ],
    equipment: ['scale', 'two matching pans or pots', 'notes'],
    cues: [
      'compare moisture, structure, browning, aroma, and release',
      'substitute changes more than one trait',
      'baseline remains available',
    ],
    variable: 'one ingredient substitution',
    failure:
      'The swap matches volume but breaks water, fat, acid, or structure balance.',
    correction:
      'List every job of the original and compensate only for the missing functions.',
    evidence:
      'You document what transferred, what changed, and whether the result is a substitute or parallel dish.',
    lesson: 'Substitute by function',
    active: 35,
    passive: 30,
  },
  {
    level: 'intermediate',
    title: 'Meal sequencing and serving temperature',
    outcome: 'Coordinate three components around their ideal finish.',
    task: 'Serve a warm grain, sautéed vegetable, and pan sauce for two from a written backward plan',
    ingredients: [
      '150 g grain',
      '300 g vegetables',
      '250 ml sauce ingredients',
    ],
    equipment: ['saucepan', 'skillet', 'small saucepan', 'two timers'],
    cues: [
      'grain rests while active work finishes',
      'sauce is held without splitting',
      'vegetables are cooked last',
    ],
    variable: 'planned start-time offset',
    failure: 'One component waits, cools, skins over, or loses crunch.',
    correction:
      'Move passive and holdable components earlier; reserve fragile texture for last.',
    evidence:
      'All components reach the table within five minutes at their intended temperatures.',
    lesson: 'Sequence a complete meal',
    active: 40,
    passive: 25,
  },
  {
    level: 'intermediate',
    title: 'Scaling recipes and managing leftovers',
    outcome:
      'Scale quantities while adjusting vessel, heat, and time independently.',
    task: 'Cook one soup formula at 500 ml and 1.5 L, then plan two distinct leftover transformations',
    ingredients: [
      'scaled vegetables, aromatics, liquid, and seasoning for both batches',
    ],
    equipment: ['small saucepan', 'large pot', 'scale', 'storage containers'],
    cues: [
      'larger batch heats more slowly',
      'evaporation differs by vessel width',
      'seasoning does not scale blindly',
    ],
    variable: 'batch size',
    failure:
      'Tripled seasoning or unchanged cooking time distorts the larger batch.',
    correction:
      'Scale ingredients mathematically, then season and time by sensory evidence.',
    evidence:
      'Both batches reach comparable body and flavor, and leftovers become two named meals.',
    lesson: 'Cook without recipes',
    active: 40,
    passive: 30,
  },
  {
    level: 'intermediate',
    title: 'Designing balanced menus',
    outcome: 'Build contrast and coherence across three components.',
    task: 'Design and cook a vegetable-forward menu with one rich, one bright, and one crisp or fresh component',
    ingredients: [
      'one main ingredient',
      'one starch or legume',
      'one seasonal vegetable',
      'acid, fat, herbs',
    ],
    equipment: [
      'equipment appropriate to three chosen methods',
      'written menu map',
    ],
    cues: [
      'flavors echo without repeating exactly',
      'textures differ intentionally',
      'portion weights support the main idea',
    ],
    variable: 'the contrast element',
    failure: 'Every component is soft, rich, hot, or similarly seasoned.',
    correction:
      'Change one component’s texture, temperature, acidity, or freshness.',
    evidence:
      'A diner can identify the menu’s focal point and at least two intentional contrasts.',
    lesson: 'Cook without recipes',
    active: 60,
    passive: 30,
  },
  {
    level: 'intermediate',
    title: 'Responsible cuisine research and source selection',
    outcome:
      'Choose a specific, attributable dish source and cook with context.',
    task: 'Research one named regional dish from two credible sources, record differences, and cook one clearly attributed version',
    ingredients: ['ingredients specified by the selected source'],
    equipment: ['source notes', 'standard kitchen equipment for the dish'],
    cues: [
      'sources name a place or community',
      'differences are documented rather than flattened',
      'adaptations are labeled',
    ],
    variable: 'source version',
    failure:
      'A broad regional label replaces specific authorship or technique.',
    correction:
      'Find a source with named origin, author, and method; state every adaptation.',
    evidence:
      'Your notes distinguish sourced facts, your inference, and your changes to the cooked version.',
    lesson: 'Mediterranean is a region, not one cuisine',
    active: 60,
    passive: 30,
  },
  {
    level: 'intermediate',
    title: 'Regional technique sampler: East and South Asia',
    outcome:
      'Compare methods across specific traditions without collapsing them together.',
    task: 'Cook one documented stir-fry or steamed dish and one documented dal or tempered vegetable, naming each source tradition',
    ingredients: [
      'ingredients from two attributed recipes, scaled to two portions each',
    ],
    equipment: ['wok or skillet', 'steamer or saucepan', 'source notes'],
    cues: [
      'stir-fry sequence preserves heat recovery',
      'tempering releases aroma without burning',
      'each dish retains its own flavor logic',
    ],
    variable: 'one method-specific timing decision per dish',
    failure: 'Generic seasoning erases the method and regional source.',
    correction:
      'Return to the authored method and identify the technique, not a pan-regional flavor stereotype.',
    evidence:
      'You explain two technique systems, their sources, and one non-equivalent difference.',
    lesson: 'Chinese cooking: regional systems and wok logic',
    active: 70,
    passive: 30,
  },
  {
    level: 'intermediate',
    title:
      'Regional technique sampler: Africa, the Levant, Latin America, and the Caribbean',
    outcome: 'Study a named dish through its place, author, and method.',
    task: 'Cook two small attributed dishes from different named communities and compare starch, aromatic base, and finishing structure',
    ingredients: [
      'ingredients from two attributed recipes, scaled to two portions each',
    ],
    equipment: ['two appropriate pots or pans', 'source notes', 'scale'],
    cues: [
      'aromatic bases develop at their specified pace',
      'staples reach the intended texture',
      'finishes preserve each dish’s identity',
    ],
    variable: 'one sourced technique decision',
    failure: 'The dishes are described by continent or broad region only.',
    correction:
      'Name the country, island, community, or author and label adaptations explicitly.',
    evidence:
      'Your comparison identifies source, technique, and difference without ranking authenticity.',
    lesson: 'Caribbean cooking: many islands, histories, and flavor systems',
    active: 75,
    passive: 45,
  },
  {
    level: 'intermediate',
    title: 'Intermediate capstone: repeatable three-component meal',
    outcome: 'Repeat a coordinated meal with controlled variation.',
    task: 'Cook a main, vegetable, and starch with one sauce for two; repeat under a different ingredient or equipment condition',
    ingredients: [
      'two portions main ingredient',
      '400 g vegetables',
      '150 g dry starch',
      '250 ml sauce components',
    ],
    equipment: [
      'written production plan',
      'thermometer where required',
      'timers',
      'chosen cookware',
    ],
    cues: [
      'critical temperatures are verified',
      'three finishes converge',
      'sauce and garnish are applied at service',
    ],
    variable: 'one ingredient, vessel, or heat-source constraint',
    failure:
      'The second execution depends on luck or hidden last-minute rescue.',
    correction:
      'Revise the production plan with measured checkpoints and a recovery path.',
    evidence:
      'Two full executions meet safety, doneness, temperature, and timing criteria under different conditions.',
    lesson: 'Sequence a complete meal',
    active: 75,
    passive: 45,
    safety: 'usda',
  },
  {
    level: 'advanced',
    title: 'Sensory calibration',
    outcome: 'Build repeatable reference points for seasoning and texture.',
    task: 'Create blind salt, acid, and texture ladders in five labeled concentrations, then identify them after labels are hidden',
    ingredients: [
      '1.5 L water or broth',
      '25 g salt',
      '40 ml lemon juice',
      'five texture samples',
    ],
    equipment: [
      '15 identical cups',
      'scale',
      'pipette or measuring spoons',
      'blind labels',
    ],
    cues: [
      'thresholds emerge before obvious intensity',
      'palate fatigue changes certainty',
      'texture differences remain after temperature is equalized',
    ],
    variable: 'concentration',
    failure: 'Order effects or unequal temperatures reveal the answer.',
    correction:
      'Randomize samples, equalize temperature, rinse, and pause between flights.',
    evidence:
      'You rank at least four of five samples correctly twice and record uncertainty honestly.',
    lesson: 'Balance flavor deliberately',
    active: 45,
  },
  {
    level: 'advanced',
    title: 'Reproducing results across batches',
    outcome: 'Reduce variation through measurements and checkpoints.',
    task: 'Cook the same four-portion dish three times from a written specification and compare yield, time, temperature, and sensory result',
    ingredients: ['three identical sets of ingredients for a chosen dish'],
    equipment: ['scale', 'thermometer', 'timers', 'batch log'],
    cues: [
      'key aromas and colors occur at similar checkpoints',
      'finished mass stays close',
      'texture variation narrows',
    ],
    variable: 'batch number while all specified controls remain fixed',
    failure:
      'Unrecorded pan, ingredient, or timing differences explain inconsistent results.',
    correction:
      'Define the critical control points and measure them on the next batch.',
    evidence:
      'Three batches fall within your stated tolerances and tasters cannot identify a clear outlier.',
    lesson: 'Cook without recipes',
    active: 75,
    passive: 30,
  },
  {
    level: 'advanced',
    title: 'Adapting to unfamiliar stoves, pans, and ovens',
    outcome: 'Calibrate new equipment before committing the full dish.',
    task: 'Run water, toast, and oil-response tests on an unfamiliar heat source, then cook one known dish',
    ingredients: [
      '500 ml water',
      '3 bread slices',
      '10 ml oil',
      'ingredients for one familiar two-portion dish',
    ],
    equipment: [
      'unfamiliar burner and pan or oven',
      'thermometer',
      'timer',
      'notes',
    ],
    cues: [
      'boil time maps burner output',
      'toast reveals hot spots',
      'oil movement shows pan response',
    ],
    variable: 'equipment',
    failure: 'Familiar knob settings are treated as equivalent.',
    correction:
      'Use the calibration evidence to shorten preheat, rotate, or shift heat zones.',
    evidence:
      'The known dish meets its usual criteria and your notes predict the necessary adjustments.',
    lesson: 'Choose the right pan',
    active: 50,
  },
  {
    level: 'advanced',
    title: 'Testing and documenting an original recipe',
    outcome: 'Turn an idea into a reproducible specification.',
    task: 'Draft, cook, critique, and revise a four-portion original recipe with weights, temperatures, cues, and yield',
    ingredients: ['weighed ingredients for two test batches'],
    equipment: ['scale', 'thermometer', 'test log', 'chosen cookware'],
    cues: [
      'each step has an observable endpoint',
      'finished yield is recorded',
      'revision changes one hypothesis',
    ],
    variable: 'one recipe parameter per revision',
    failure: 'Several simultaneous changes make the result uninterpretable.',
    correction:
      'Return to the best baseline and isolate the highest-impact uncertainty.',
    evidence:
      'A second cook can reproduce the intended outcome from your revised instructions.',
    lesson: 'Cook without recipes',
    active: 90,
    passive: 45,
  },
  {
    level: 'advanced',
    title: 'Scaling recipes up and down',
    outcome: 'Preserve quality across a fourfold scale change.',
    task: 'Cook a sauce or soup at one and four portions, adjusting vessel geometry, evaporation, and seasoning',
    ingredients: ['one-portion and four-portion ingredient sets'],
    equipment: ['small and large vessels', 'scale', 'thermometer', 'timer'],
    cues: [
      'surface-area-to-volume changes evaporation',
      'heat recovery slows at scale',
      'aroma and salt are retuned at finish',
    ],
    variable: 'scale factor',
    failure: 'Time, leavener, thickener, or seasoning is multiplied blindly.',
    correction:
      'Separate scalable quantities from process controls and recalibrate each checkpoint.',
    evidence:
      'Both scales match within stated tolerances for yield, body, and seasoning.',
    lesson: 'Substitute by function',
    active: 60,
    passive: 30,
  },
  {
    level: 'advanced',
    title: 'Constraint cooking: budget, time, waste, and limited equipment',
    outcome: 'Produce a coherent meal inside explicit constraints.',
    task: 'Make a three-component four-portion meal under a written cost cap using one burner and no more than 100 g avoidable waste',
    ingredients: [
      'a costed basket of seasonal vegetables, legumes or protein, and starch',
    ],
    equipment: ['one burner', 'one pot', 'one skillet or bowl', 'scale'],
    cues: [
      'trim becomes stock, garnish, or compost plan',
      'pot sequence avoids washing bottlenecks',
      'cost is tracked by used quantity',
    ],
    variable: 'one constraint tightened on the second run',
    failure:
      'A hidden purchase, extra pan, or discarded edible trim breaks the brief.',
    correction:
      'Redesign the sequence and ingredient roles before substituting randomly.',
    evidence:
      'Two executions meet the declared cost, time, waste, equipment, and serving criteria.',
    lesson: 'Cook without recipes',
    active: 75,
    passive: 30,
  },
  {
    level: 'advanced',
    title: 'Sauce systems and intentional flavor architecture',
    outcome: 'Design a sauce from base, body, seasoning, aroma, and finish.',
    task: 'Build three 180 ml sauces for one roasted vegetable using reduction, emulsion, and purée systems',
    ingredients: [
      '600 g one vegetable',
      'stock',
      'oil',
      'acid',
      'aromatics',
      'seasonings',
    ],
    equipment: [
      'roasting pan',
      'three saucepans or bowls',
      'blender optional',
      'scale',
    ],
    cues: [
      'each sauce has distinct body',
      'aroma survives the chosen heat',
      'finish connects sauce to vegetable',
    ],
    variable: 'body-building system',
    failure:
      'Every sauce relies on salt and richness without structural contrast.',
    correction:
      'Map base, body, dominant note, contrast, and finish before adding more seasoning.',
    evidence:
      'You can predict which sauce best fits three different menu contexts and defend the choice.',
    lesson: 'Build flavor in layers',
    active: 75,
    passive: 30,
  },
  {
    level: 'advanced',
    title: 'Advanced vegetable texture',
    outcome: 'Create multiple deliberate textures from one vegetable.',
    task: 'Prepare cauliflower or cabbage as browned slab, silky purée, crisp raw pickle, and tender braise',
    ingredients: ['1.2 kg one vegetable', 'oil', 'acid', 'stock', 'salt'],
    equipment: [
      'knife',
      'skillet',
      'saucepan',
      'blender or sieve',
      'mandoline optional',
    ],
    cues: [
      'each preparation remains identifiable',
      'purée is smooth without wateriness',
      'crisp element stays cold and bright',
    ],
    variable: 'cooking medium and cut',
    failure: 'All components converge on the same soft texture.',
    correction:
      'Shorten one method, cool the raw element, and remove excess moisture before browning.',
    evidence:
      'A composed plate presents at least three clearly distinct textures from the same ingredient.',
    lesson: 'Roast vegetables evenly',
    active: 80,
    passive: 40,
  },
  {
    level: 'advanced',
    title: 'Coordinating several proteins and doneness targets',
    outcome: 'Land different safe doneness targets in one service window.',
    task: 'Cook three proteins or protein-setting preparations of different thickness from one production plan',
    ingredients: [
      'three two-portion proteins or documented plant protein preparations',
      'oil',
      'salt',
      'one shared sauce',
    ],
    equipment: [
      'two pans and oven or grill',
      'multiple thermometers or sanitized probe',
      'timers',
      'resting rack',
    ],
    cues: [
      'thicker items start first',
      'carryover is logged separately',
      'rest times overlap finishing work',
    ],
    variable: 'thickness or protein type',
    failure:
      'Surface color substitutes for safe temperature or one item waits too long.',
    correction:
      'Map pull temperatures, carryover, rest, and clean-probe order before cooking.',
    evidence:
      'All three preparations reach their intended verified targets and are served within seven minutes.',
    lesson: 'Control heat without guessing',
    active: 75,
    passive: 30,
    safety: 'usda',
  },
  {
    level: 'advanced',
    title: 'Advanced dough and pastry experimentation',
    outcome: 'Run a controlled formula experiment and interpret structure.',
    task: 'Bake three small laminated, enriched, or high-hydration doughs with one percentage changed across the set',
    ingredients: ['three weighed test formulas totaling about 750 g dough'],
    equipment: [
      'scale',
      'mixer or hands',
      'oven',
      'caliper or ruler',
      'test log',
    ],
    cues: [
      'dough temperature is tracked',
      'layers or crumb show structural change',
      'finished mass reveals moisture loss',
    ],
    variable: 'hydration, fat, sugar, or fold count',
    failure:
      'Ingredient temperature or mixing changes along with the chosen variable.',
    correction:
      'Standardize dough temperature, dimensions, rest, and bake before retesting.',
    evidence:
      'Your results support or reject a written hypothesis and guide a successful confirmation batch.',
    lesson: 'Develop gluten on purpose',
    active: 90,
    passive: 120,
  },
  {
    level: 'advanced',
    title: 'Advanced fermentation and preservation',
    outcome:
      'Execute a tested preservation method with complete controls and records.',
    task: 'Choose a tested fermented or preserved-food recipe, follow it exactly, and maintain a batch log through completion',
    ingredients: [
      'ingredients and exact ratios specified by the authoritative tested recipe',
    ],
    equipment: [
      'calibrated scale',
      'appropriate sanitized vessels',
      'labels',
      'temperature and acidity tools if specified',
    ],
    cues: [
      'only source-defined expected changes are accepted',
      'critical measurements are logged',
      'storage follows the tested method',
    ],
    variable: 'a non-safety sensory variable allowed by the tested recipe',
    failure:
      'An untested ratio, time, temperature, seal, or acidity is improvised.',
    correction:
      'Stop and return to the tested source; discard any batch whose safety controls are uncertain.',
    evidence:
      'The batch record contains source, lot, quantities, critical controls, observations, and final storage decision.',
    lesson: 'Fermentation fundamentals',
    active: 60,
    passive: 1440,
    safety: 'fda',
  },
  {
    level: 'advanced',
    title: 'Menu design and progression',
    outcome: 'Shape appetite and attention across a multi-course menu.',
    task: 'Design and serve a four-course tasting menu that progresses in portion, intensity, texture, and temperature',
    ingredients: ['scaled ingredients for four small courses and two diners'],
    equipment: ['menu matrix', 'timers', 'serving ware', 'chosen cookware'],
    cues: [
      'early courses invite rather than exhaust',
      'repeated notes create continuity',
      'portion and richness leave room for the finish',
    ],
    variable: 'course order',
    failure:
      'Intensity peaks too early or consecutive courses repeat weight and texture.',
    correction:
      'Map richness, acidity, temperature, and portion across the sequence, then reorder one course.',
    evidence:
      'Diner feedback and your service log identify a clear progression with no accidental repetition.',
    lesson: 'Sequence a complete meal',
    active: 90,
    passive: 60,
  },
  {
    level: 'advanced',
    title: 'Hosting, service timing, and recovery planning',
    outcome: 'Host a meal with rehearsed holding and recovery decisions.',
    task: 'Serve a three-component meal to four people using a minute plan, holding limits, and two written failure recoveries',
    ingredients: [
      'four portions each of main, vegetable, and starch plus sauce',
    ],
    equipment: [
      'production schedule',
      'timers',
      'warming and cooling vessels',
      'thermometer',
    ],
    cues: [
      'cold foods stay cold and hot foods stay hot',
      'host has a five-minute service buffer',
      'backup path protects the meal’s core',
    ],
    variable: 'one simulated delay or failed component',
    failure:
      'A delay causes unsafe holding, frantic finishing, or all components to decline together.',
    correction:
      'Use the planned substitute, simplify garnish, and protect temperature-critical items first.',
    evidence:
      'Service stays safe and coherent after one deliberately simulated disruption.',
    lesson: 'Sequence a complete meal',
    active: 90,
    passive: 60,
    safety: 'fda',
  },
  {
    level: 'advanced',
    title:
      'Final capstone: develop, document, serve, critique, revise, and repeat a signature menu',
    outcome: 'Author and repeat a signature menu under changed conditions.',
    task: 'Develop, cost, document, serve, critique, revise, and repeat a signature menu of at least three components',
    ingredients: [
      'fully costed and weighed ingredients for two complete executions',
    ],
    equipment: [
      'recipe specification',
      'production schedule',
      'thermometers',
      'critique forms',
      'chosen cookware',
    ],
    cues: [
      'each component has an observable endpoint',
      'service order protects texture and temperature',
      'revision answers documented critique',
    ],
    variable:
      'guest count, season, budget, or equipment on the second execution',
    failure: 'The menu succeeds once but cannot be explained or reproduced.',
    correction:
      'Convert intuition into weights, tolerances, sensory endpoints, and recovery decisions.',
    evidence:
      'Two successful executions under different conditions are safe, documented, coherent, and measurably improved.',
    lesson: 'Cook without recipes',
    active: 120,
    passive: 90,
    safety: 'usda',
  },
];

const phases: PracticeAction['phase'][] = ['Cook', 'Compare', 'Demonstrate'];
const repBands: SuggestedRepetitions[] = [
  {
    minimum: 4,
    maximum: 8,
    note: 'Technique practice: distribute attempts across separate sessions when practical.',
  },
  {
    minimum: 3,
    maximum: 3,
    note: 'Complete one comparison, then make two confirmation attempts.',
  },
  {
    minimum: 2,
    maximum: 4,
    note: 'Repeat the whole result under at least one changed condition.',
  },
];

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function variations(seed: ArcSeed, actionTitle: string): Variation[] {
  return [
    {
      kind: 'Vegetarian',
      instruction: `Use vegetables, legumes, dairy, eggs, or a documented plant preparation while preserving the control point in “${actionTitle}”.${seed.title === 'Egg Laboratory' ? ' This is a parallel protein-setting lab; tofu does not behave identically to egg.' : ''}`,
      parallelSkill: seed.title === 'Egg Laboratory',
    },
    {
      kind: 'Omnivore',
      instruction: `Use the animal-protein option only when it serves the same ${seed.variable} experiment; verify safe doneness with a thermometer.`,
    },
    {
      kind: 'Budget',
      instruction: `Use the lowest-cost local ingredient that still exposes ${seed.variable}; keep quantities and observations measured.`,
    },
    {
      kind: 'Limited equipment',
      instruction: `Use one pot, one pan, or a heat-safe bowl and adapt the sequence while preserving the same evidence criterion.`,
    },
  ];
}

function safetyNotes(seed: ArcSeed): SafetyNote[] {
  if (!seed.safety) return [];
  return seed.safety === 'usda'
    ? [
        {
          text: 'Do not use appearance alone for safety-sensitive doneness. Verify the applicable minimum internal temperature and rest time.',
          sourceLabel: 'USDA safe temperature chart',
          sourceUrl: USDA_URL,
        },
      ]
    : [
        {
          text: 'Apply clean, separate, cook, and chill controls and follow the linked authoritative storage guidance.',
          sourceLabel: 'FDA everyday food safety',
          sourceUrl: FDA_URL,
        },
      ];
}

function standardAction(
  seed: ArcSeed,
  arcNumber: number,
  index: number,
): PracticeAction {
  const mode =
    index === 0
      ? 'Baseline'
      : index === 1
        ? 'Controlled comparison'
        : 'Independent transfer';
  const instruction =
    index === 0
      ? `${seed.task}. Record the baseline before changing anything.`
      : index === 1
        ? `Repeat the ${seed.task.toLowerCase()}, changing only ${seed.variable}. Keep the first result beside it and compare them while warm.`
        : `Produce the intended result from memory in a new session. Change the ingredient, vessel, or batch size, but preserve control of ${seed.variable}.`;
  const title = `${mode}: ${seed.title}`;
  const capstone = seed.title.toLowerCase().includes('capstone');
  return {
    id: `cooking-${String(arcNumber).padStart(2, '0')}-${index + 1}-${slug(mode)}`,
    phase: phases[index],
    title,
    instruction,
    activeMinutes: seed.active ?? 30,
    passiveMinutes: seed.passive ?? 0,
    equipment: Array.from(
      new Set([...seed.equipment, 'digital scale', 'timer', 'practice notes']),
    ),
    ingredients: seed.ingredients,
    repetitions: capstone
      ? {
          minimum: 2,
          maximum: 2,
          note: 'Complete two successful executions under different conditions.',
        }
      : repBands[index],
    sensoryCues: seed.cues,
    variable: seed.variable,
    commonFailure: seed.failure,
    correction: seed.correction,
    evidence: [{ label: 'Ready when', observation: seed.evidence }],
    lessonReferences: [seed.lesson],
    variations: variations(seed, title),
    safetyNotes: safetyNotes(seed),
  };
}

const eggExtras = [
  {
    title: 'Fried egg four-way',
    task: 'Cook tender-white, crisp-edge, covered-steam, and basted fried eggs, one egg at a time',
    variable: 'fat, lid, and top-heat method',
    cue: 'White is fully set to the chosen texture while yolk matches the intended doneness',
  },
  {
    title: 'Boiled egg timing ladder',
    task: 'Cook four eggs and remove one at 6, 8, 10, and 12 minutes, then chill and compare',
    variable: 'removal time',
    cue: 'The cut eggs form a clear yolk-and-white texture sequence',
  },
  {
    title: 'Plain-to-filled omelets',
    task: 'Cook three plain omelets for structure, then three with increasingly moist or bulky fillings',
    variable: 'filling moisture and quantity',
    cue: 'Omelet folds without tearing and the center is set to the intended texture',
  },
  {
    title: 'Poached egg control',
    task: 'Poach four eggs while testing freshness, water movement, and timing one variable at a time',
    variable: 'freshness, water movement, or timing',
    cue: 'White gathers around the yolk without ragged toughness',
  },
  {
    title: 'Egg transfer test',
    task: 'Cook two eggs consistently without step-by-step instructions, then write a candid self-assessment',
    variable: 'new pan or stove',
    cue: 'Both eggs match each other and the stated target',
  },
];

function eggAction(
  seed: ArcSeed,
  arcNumber: number,
  item: (typeof eggExtras)[number],
  index: number,
): PracticeAction {
  const title = item.title;
  return {
    id: `cooking-${String(arcNumber).padStart(2, '0')}-${index + 4}-${slug(title)}`,
    phase: index < 3 ? 'Vary' : index === 3 ? 'Repeat' : 'Demonstrate',
    title,
    instruction: `${item.task}. Record heat, timing, the chosen target, and the result before the next attempt.`,
    activeMinutes: index === 1 ? 25 : 20,
    passiveMinutes: index === 1 ? 12 : 0,
    equipment: seed.equipment,
    ingredients:
      index === 1
        ? ['4 large eggs', 'ice water']
        : index === 2
          ? ['6 large eggs', 'three measured fillings', '15 g butter or oil']
          : ['4 large eggs', 'water', '5 ml vinegar optional'],
    repetitions:
      index === 0
        ? {
            minimum: 4,
            maximum: 4,
            note: 'Complete all four named fried-egg versions.',
          }
        : index === 1
          ? {
              minimum: 3,
              maximum: 3,
              note: 'One four-egg timing comparison plus two confirmation attempts.',
            }
          : index === 2
            ? {
                minimum: 6,
                maximum: 6,
                note: 'Three plain structure attempts, then three progressively harder fillings.',
              }
            : index === 3
              ? {
                  minimum: 4,
                  maximum: 4,
                  note: 'Four attempts, isolating freshness, movement, and timing.',
                }
              : {
                  minimum: 2,
                  maximum: 2,
                  note: 'Two consistent eggs without step-by-step instructions.',
                },
    sensoryCues: [
      item.cue,
      'Listen for the intensity of the sizzle or water movement',
      'Account for carryover after removal',
    ],
    variable: item.variable,
    commonFailure:
      'Several variables change at once or appearance is used as the only safety check.',
    correction:
      'Return to one measured variable, use clean tools, and verify the method against the linked safety guidance.',
    evidence: [{ label: 'Ready when', observation: item.cue }],
    lessonReferences: ['Eggs: eight methods compared'],
    variations: variations(seed, title),
    safetyNotes: safetyNotes(seed),
  };
}

function deepPracticeAction(
  seed: ArcSeed,
  arcNumber: number,
  item: DeepPracticeSeed,
  index: number,
): PracticeAction {
  const title = item.title;
  return {
    id: `cooking-${String(arcNumber).padStart(2, '0')}-${index + 4}-${slug(title)}`,
    phase:
      index % 3 === 0 ? 'Vary' : index % 3 === 1 ? 'Compare' : 'Demonstrate',
    title,
    instruction: `${item.task}. Keep a side-by-side record and change only ${item.variable}.`,
    activeMinutes: item.active,
    passiveMinutes: item.passive ?? 0,
    equipment: Array.from(
      new Set([...seed.equipment, 'digital scale', 'timer', 'practice notes']),
    ),
    ingredients: item.ingredients,
    repetitions: {
      minimum: item.repetitions[0],
      maximum: item.repetitions[1],
      note: `Complete the named comparison, then repeat until the result is intentional; ${item.repetitions[0]}–${item.repetitions[1]} focused attempts are suggested, not required.`,
    },
    sensoryCues: item.cues,
    variable: item.variable,
    commonFailure: item.failure,
    correction: item.correction,
    evidence: [{ label: 'Ready when', observation: item.evidence }],
    lessonReferences: [seed.lesson],
    variations: variations(seed, title),
    safetyNotes: safetyNotes(seed),
  };
}

const levelMeta: Record<PracticeLevelId, { title: string; purpose: string }> = {
  beginner: {
    title: 'Beginner',
    purpose: 'Control one variable at a time and learn to read the result.',
  },
  intermediate: {
    title: 'Intermediate',
    purpose:
      'Combine techniques while coordinating timing, texture, and safety.',
  },
  advanced: {
    title: 'Advanced',
    purpose: 'Build consistency, adaptation, authorship, and service judgment.',
  },
};

const arcs = seeds.map((seed, index): SkillArc => {
  const number = index + 1;
  const actions = [0, 1, 2].map((actionIndex) =>
    standardAction(seed, number, actionIndex),
  );
  if (seed.title === 'Egg Laboratory')
    actions.push(
      ...eggExtras.map((item, i) => eggAction(seed, number, item, i)),
    );
  else {
    const extras = deepPracticeExtras.filter((item) => item.arc === seed.title);
    actions.push(
      ...extras.map((item, i) => deepPracticeAction(seed, number, item, i)),
    );
  }
  return {
    id: `cooking-arc-${String(number).padStart(2, '0')}-${slug(seed.title)}`,
    number,
    title: seed.title,
    outcome: seed.outcome,
    actions,
  };
});

export const cookingPracticePath: PracticePath = {
  id: 'cooking-practice-v1',
  subject: 'cooking',
  title: 'Cooking Practice Journey',
  description:
    'A session-by-session path from controlled foundations to an authored signature menu. Repetition ranges guide practice; only you decide when you are ready.',
  levels: (['beginner', 'intermediate', 'advanced'] as PracticeLevelId[]).map(
    (id) => ({
      id,
      ...levelMeta[id],
      arcs: arcs.filter((arc) => seeds[arc.number - 1].level === id),
    }),
  ),
};

export const cookingActionIds = new Set(
  cookingPracticePath.levels.flatMap((level) =>
    level.arcs.flatMap((arc) => arc.actions.map((action) => action.id)),
  ),
);
export function findCookingAction(id: string) {
  return cookingPracticePath.levels
    .flatMap((level) => level.arcs)
    .flatMap((arc) => arc.actions)
    .find((action) => action.id === id);
}
