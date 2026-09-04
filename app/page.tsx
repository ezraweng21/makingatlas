'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Bookmark, BookmarkCheck, BookOpen, Calculator, Camera, Check,
  ChefHat, ChevronRight, CircleHelp, Clock3, ExternalLink, Flame, Leaf,
  Lightbulb, ListChecks, MessageCircle, Minus, PencilLine, Plus, Scale, Search,
  Send, Shuffle, Sparkles, Thermometer, Timer, Utensils, Video, Wrench,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';

type TaskId = 'learn' | 'recipes' | 'fix' | 'tools';
type Category = 'All' | 'Basics' | 'Techniques' | 'Ingredients' | 'Recipes' | 'Troubleshooting' | 'Reference';

type Entry = {
  title: string;
  type: Exclude<Category, 'All'>;
  kind: string;
  level: string;
  time: string;
  summary: string;
  keyPoints: string[];
  related: string[];
  keywords: string[];
  featured?: boolean;
};

type ChatMessage = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  sources?: string[];
};

const tasks = [
  { id: 'learn' as TaskId, label: 'Learn the basics', icon: BookOpen },
  { id: 'recipes' as TaskId, label: 'Find a recipe', icon: Utensils },
  { id: 'fix' as TaskId, label: 'Fix a problem', icon: Wrench },
  { id: 'tools' as TaskId, label: 'Use a tool', icon: Calculator },
];

const taskDetails: Record<TaskId, { eyebrow: string; title: string; description: string; steps: string[]; category: Category }> = {
  learn: { eyebrow: 'Recommended start', title: 'Build confidence with heat, seasoning, and timing.', description: 'These three skills explain most everyday cooking. Learn them before collecting more recipes.', steps: ['Control heat', 'Season in layers', 'Sequence the meal'], category: 'Basics' },
  recipes: { eyebrow: 'Recipe finder', title: 'Choose by ingredient, time, or technique.', description: 'Every recipe explains substitutions, doneness cues, and why the important steps matter.', steps: ['Choose ingredients', 'Set your time', 'Pick a method'], category: 'Recipes' },
  fix: { eyebrow: 'Troubleshooting', title: 'Start with what you can see, smell, or taste.', description: 'Identify the symptom, check the likely cause, then make one adjustment and taste again.', steps: ['Name the symptom', 'Check the cause', 'Apply one fix'], category: 'Troubleshooting' },
  tools: { eyebrow: 'Quick tools', title: 'Handle the math, swaps, and timing quickly.', description: 'Scale recipes, convert units, plan timers, and compare substitutions without leaving the page.', steps: ['Scale', 'Convert', 'Substitute'], category: 'All' },
};

const entries: Entry[] = [
  {
    title: 'Control heat without guessing', type: 'Basics', kind: 'Guide', level: 'Beginner', time: '10 min', featured: true,
    summary: 'Read the pan, prevent burning, and get reliable browning.',
    keyPoints: ['Preheat deliberately; do not default to maximum heat.', 'Use sound, aroma, and steam as live feedback.', 'Move the pan off heat before a small problem becomes a large one.'],
    related: ['Browning: moisture, space, and contact', 'Choose the right pan', 'Why food sticks to the pan'], keywords: ['heat', 'pan', 'burning', 'temperature', 'browning', 'preheat'],
  },
  {
    title: 'Season as you cook', type: 'Basics', kind: 'Field note', level: 'Beginner', time: '6 min', summary: 'Build flavor gradually instead of correcting everything at the end.',
    keyPoints: ['Add modest amounts at multiple stages.', 'Taste after ingredients reduce or concentrate.', 'Use acid, aroma, texture, and bitterness—not only salt.'],
    related: ['Balance salt, fat, acid, and heat', 'Rescue an oversalted dish', 'Build flavor in layers'], keywords: ['season', 'salt', 'flavor', 'bland', 'taste', 'acid'],
  },
  {
    title: 'Organize mise en place', type: 'Basics', kind: 'Guide', level: 'Beginner', time: '7 min', summary: 'Prepare only what the recipe’s pace requires, in the order you need it.',
    keyPoints: ['Read the full method once.', 'Group ingredients by the moment they enter the pan.', 'Clean during passive cooking time.'],
    related: ['Sequence a complete meal', 'Read a recipe like a cook', 'Weeknight tomato pasta'], keywords: ['mise en place', 'prep', 'organize', 'workflow', 'ingredients'],
  },
  {
    title: 'Read a recipe like a cook', type: 'Basics', kind: 'Guide', level: 'Beginner', time: '8 min', summary: 'Find the decision points, doneness cues, and jobs that can overlap.',
    keyPoints: ['Separate active work from unattended time.', 'Mark irreversible steps and doneness cues.', 'Prepare the next action before the current one finishes.'],
    related: ['Organize mise en place', 'Sequence a complete meal', 'Cook without recipes: the formula'], keywords: ['read', 'recipe', 'timing', 'prep', 'plan'],
  },
  {
    title: 'Build flavor in layers', type: 'Basics', kind: 'Deep guide', level: 'Beginner', time: '18 min', summary: 'Use aroma, browning, seasoning, body, and contrast in a clear sequence.',
    keyPoints: ['Create a savory base before adding bulk liquid.', 'Develop browned flavor where the dish benefits from it.', 'Finish with contrast: acid, herbs, crunch, or fresh fat.'],
    related: ['Season as you cook', 'Deglaze and build a pan sauce', 'Balance salt, fat, acid, and heat'], keywords: ['flavor', 'layers', 'aromatics', 'salt', 'acid', 'umami'],
  },
  {
    title: 'Knife grip and five essential cuts', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '14 min', summary: 'A safer grip, consistent pieces, and less wasted movement.',
    keyPoints: ['Pinch the blade near the handle for control.', 'Curl the guiding hand and keep fingertips behind the knuckles.', 'Consistency matters more than speed.'],
    related: ['Organize mise en place', 'Sauté without steaming', 'Roast vegetables with crisp edges'], keywords: ['knife', 'cut', 'chop', 'dice', 'slice', 'safety'],
  },
  {
    title: 'Browning: moisture, space, and contact', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '11 min', summary: 'Get a deeper crust by controlling surface moisture and pan crowding.',
    keyPoints: ['Dry the surface before cooking.', 'Leave space so released water can escape.', 'Wait for the food to release before turning.'],
    related: ['Control heat without guessing', 'Sauté without steaming', 'Roast vegetables with crisp edges'], keywords: ['brown', 'browning', 'sear', 'crisp', 'crowded', 'moisture'],
  },
  {
    title: 'Sauté without steaming', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '9 min', summary: 'Match batch size and heat to the moisture your ingredients release.',
    keyPoints: ['Use a wide enough pan.', 'Cook in batches when the surface becomes crowded.', 'Let visible water evaporate before expecting color.'],
    related: ['Browning: moisture, space, and contact', 'Choose the right pan', 'Why a sauce turns watery'], keywords: ['saute', 'steam', 'pan', 'vegetable', 'crowd', 'water'],
  },
  {
    title: 'Roast vegetables with crisp edges', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '12 min', summary: 'Control moisture, spacing, oil, cut size, and oven position.',
    keyPoints: ['Cut similar vegetables to similar sizes.', 'Coat lightly; excess oil does not create extra crispness.', 'Use one layer and turn only after the first side colors.'],
    related: ['Browning: moisture, space, and contact', 'Sheet-pan vegetables and grains', 'Control heat without guessing'], keywords: ['roast', 'vegetables', 'crisp', 'oven', 'oil'],
  },
  {
    title: 'Deglaze and build a pan sauce', type: 'Techniques', kind: 'Technique', level: 'Intermediate', time: '10 min', summary: 'Turn browned residue into a balanced sauce with liquid, reduction, and fat.',
    keyPoints: ['Remove burned bits; keep deeply browned fond.', 'Add liquid off high heat and scrape with a wooden utensil.', 'Reduce for intensity, then finish with fat for body.'],
    related: ['Build flavor in layers', 'Why a sauce turns watery', 'Browning: moisture, space, and contact'], keywords: ['deglaze', 'pan sauce', 'fond', 'sauce', 'reduce', 'wine'],
  },
  {
    title: 'Braise for tenderness', type: 'Techniques', kind: 'Technique', level: 'Intermediate', time: '13 min', summary: 'Use gentle heat, time, and a small amount of liquid for tough ingredients.',
    keyPoints: ['Brown first when you want roasted depth.', 'Keep the cooking liquid below a hard boil.', 'Judge doneness by texture, not only the clock.'],
    related: ['Why meat stays tough', 'Braised lentils with greens', 'Control heat without guessing'], keywords: ['braise', 'tough', 'meat', 'tender', 'slow', 'liquid'],
  },
  {
    title: 'Emulsify a stable dressing', type: 'Techniques', kind: 'Technique', level: 'Intermediate', time: '8 min', summary: 'Combine fat and water into a smooth dressing that stays together longer.',
    keyPoints: ['Dissolve salt in the water-based ingredients first.', 'Add oil gradually while agitating.', 'Mustard or another emulsifier improves stability.'],
    related: ['Balance salt, fat, acid, and heat', 'Substitute by function', 'Build flavor in layers'], keywords: ['emulsion', 'dressing', 'vinaigrette', 'oil', 'mustard', 'split'],
  },
  {
    title: 'Cook grains by absorption', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '9 min', summary: 'Use repeatable ratios, gentle heat, and resting time for separate grains.',
    keyPoints: ['Measure grain and liquid the same way each time.', 'Cover once simmering and avoid repeated checking.', 'Rest off heat before fluffing.'],
    related: ['Rice, grains, and liquid ratios', 'Sheet-pan vegetables and grains', 'Sequence a complete meal'], keywords: ['grain', 'rice', 'absorption', 'ratio', 'water', 'cook'],
  },
  {
    title: 'Eggs: eight methods compared', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '9 min', summary: 'Choose temperature and timing for soft, firm, creamy, or crisp results.',
    keyPoints: ['Lower heat gives proteins more time to set evenly.', 'Carryover heat continues cooking after the pan.', 'Match the method to the texture you want.'],
    related: ['Control heat without guessing', 'Breakfast eggs and greens', 'Choose the right pan'], keywords: ['egg', 'eggs', 'scramble', 'boil', 'fry', 'omelet'],
  },
  {
    title: 'Lentils: types, ratios, and uses', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '7 min', summary: 'Choose a lentil and cooking method for intact, tender, or creamy results.',
    keyPoints: ['Green and brown lentils usually hold shape better than red.', 'Salt for flavor; acidic ingredients can slow softening.', 'Simmer gently and check texture early.'],
    related: ['Braised lentils with greens', 'Cook grains by absorption', 'Rice, grains, and liquid ratios'], keywords: ['lentil', 'lentils', 'legume', 'ratio', 'simmer', 'red lentil'],
  },
  {
    title: 'Onions, garlic, and aromatic bases', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '10 min', summary: 'Control cut size and heat to move from fresh bite to mellow sweetness.',
    keyPoints: ['Smaller pieces cook faster and disappear into a sauce.', 'Garlic burns sooner than onion; add it later.', 'Aromatic bases need enough fat and time to release flavor.'],
    related: ['Build flavor in layers', 'Control heat without guessing', 'Weeknight tomato pasta'], keywords: ['onion', 'garlic', 'aromatic', 'mirepoix', 'sofrito', 'burn'],
  },
  {
    title: 'Fresh herbs: choose, store, finish', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '8 min', summary: 'Know which herbs tolerate cooking and which are best added at the end.',
    keyPoints: ['Tender herbs usually shine when added late.', 'Sturdy herbs can infuse oil and long-cooked dishes.', 'Store most herbs like cut flowers with controlled moisture.'],
    related: ['Build flavor in layers', 'Balance salt, fat, acid, and heat', 'Substitute by function'], keywords: ['herbs', 'parsley', 'cilantro', 'basil', 'rosemary', 'store'],
  },
  {
    title: 'Flour, starch, and thickening power', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '11 min', summary: 'Choose a thickener and add it correctly to avoid lumps or a raw taste.',
    keyPoints: ['Disperse starch before it meets hot liquid.', 'Different starches set at different temperatures and textures.', 'Reduction concentrates flavor; starch primarily changes body.'],
    related: ['Why a sauce turns watery', 'Substitute by function', 'Deglaze and build a pan sauce'], keywords: ['flour', 'starch', 'thicken', 'cornstarch', 'roux', 'sauce'],
  },
  {
    title: 'Braised lentils with greens', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '45 min', summary: 'A flexible one-pot dinner with clear substitutions and doneness cues.',
    keyPoints: ['Build an aromatic base before adding lentils.', 'Add greens according to how long they need to soften.', 'Finish with acid after the lentils are tender.'],
    related: ['Lentils: types, ratios, and uses', 'Braise for tenderness', 'Build flavor in layers'], keywords: ['lentils', 'greens', 'one pot', 'dinner', 'vegetarian'],
  },
  {
    title: 'Sheet-pan vegetables and grains', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '40 min', summary: 'A reliable template for turning vegetables and cooked grains into dinner.',
    keyPoints: ['Roast dense vegetables before quick-cooking ones.', 'Use a contrasting dressing rather than seasoning everything alike.', 'Add crisp and fresh elements after roasting.'],
    related: ['Roast vegetables with crisp edges', 'Cook grains by absorption', 'Emulsify a stable dressing'], keywords: ['sheet pan', 'vegetables', 'grain bowl', 'dinner', 'roast'],
  },
  {
    title: 'Weeknight tomato pasta', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '25 min', summary: 'A fast sauce that uses pasta water, reduction, and finishing fat deliberately.',
    keyPoints: ['Start the sauce while the pasta water heats.', 'Move pasta into the sauce before it is fully done.', 'Use starchy water to loosen and bind, not to flood.'],
    related: ['Deglaze and build a pan sauce', 'Sequence a complete meal', 'Onions, garlic, and aromatic bases'], keywords: ['pasta', 'tomato', 'quick', 'weeknight', 'sauce'],
  },
  {
    title: 'Breakfast eggs and greens', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '15 min', summary: 'A compact method for a complete breakfast with one pan and flexible ingredients.',
    keyPoints: ['Cook watery vegetables before adding eggs.', 'Lower the heat before the eggs go in.', 'Finish with a bright or crunchy element.'],
    related: ['Eggs: eight methods compared', 'Sauté without steaming', 'Balance salt, fat, acid, and heat'], keywords: ['breakfast', 'eggs', 'greens', 'quick', 'one pan'],
  },
  {
    title: 'No-recipe vegetable soup', type: 'Recipes', kind: 'Recipe formula', level: 'Beginner', time: '35 min', summary: 'Build soup from an aromatic base, vegetables, liquid, body, and a finish.',
    keyPoints: ['Add ingredients in order of cooking time.', 'Use less liquid at first; add more as needed.', 'Finish by correcting salt, acid, body, and texture.'],
    related: ['Cook without recipes: the formula', 'Build flavor in layers', 'Why a sauce turns watery'], keywords: ['soup', 'vegetable', 'no recipe', 'formula', 'broth'],
  },
  {
    title: 'Why a sauce turns watery', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '4 min', summary: 'Identify excess moisture, weak reduction, or the wrong thickening method.',
    keyPoints: ['Simmer in a wider pan for faster evaporation.', 'Reduce before final seasoning because salt also concentrates.', 'If using starch, disperse it first and give it time to activate.'],
    related: ['Flour, starch, and thickening power', 'Deglaze and build a pan sauce', 'Sauté without steaming'], keywords: ['watery', 'thin', 'sauce', 'reduce', 'thicken', 'liquid'],
  },
  {
    title: 'Rescue an oversalted dish', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '3 min', summary: 'Dilute strategically, then restore body, aroma, and contrast.',
    keyPoints: ['Stop reducing the dish.', 'Add an unsalted version of a compatible ingredient or liquid.', 'Rebuild texture and acidity after dilution.'],
    related: ['Season as you cook', 'Balance salt, fat, acid, and heat', 'Build flavor in layers'], keywords: ['salty', 'oversalted', 'salt', 'fix', 'rescue'],
  },
  {
    title: 'Why food sticks to the pan', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '5 min', summary: 'Separate normal early sticking from temperature, surface, or pan problems.',
    keyPoints: ['Preheat the pan, then add fat when appropriate.', 'Dry the food surface and avoid moving it too soon.', 'Use a pan whose surface suits the ingredient.'],
    related: ['Control heat without guessing', 'Browning: moisture, space, and contact', 'Choose the right pan'], keywords: ['stick', 'sticking', 'pan', 'fish', 'sear', 'oil'],
  },
  {
    title: 'Fix a bland finished dish', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '4 min', summary: 'Diagnose whether the missing quality is salt, acidity, aroma, depth, or texture.',
    keyPoints: ['Taste a small portion with a drop of acid.', 'Add salt only if the flavors remain muted.', 'Use fresh herbs, toasted spices, or crunch for contrast.'],
    related: ['Season as you cook', 'Build flavor in layers', 'Balance salt, fat, acid, and heat'], keywords: ['bland', 'flavorless', 'taste', 'salt', 'acid', 'fix'],
  },
  {
    title: 'Why meat stays tough', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '6 min', summary: 'Decide whether the cut needed less cooking, more cooking, or a different method.',
    keyPoints: ['Lean tender cuts can toughen when overcooked.', 'Collagen-rich cuts often need more time at gentle heat.', 'Slice across the grain to shorten muscle fibers.'],
    related: ['Braise for tenderness', 'Control heat without guessing', 'Sequence a complete meal'], keywords: ['meat', 'tough', 'chewy', 'braise', 'overcook', 'tender'],
  },
  {
    title: 'Substitute by function', type: 'Reference', kind: 'Reference', level: 'All levels', time: '12 min', summary: 'Replace an ingredient by matching its job: fat, acid, binder, liquid, structure, or aroma.',
    keyPoints: ['Name the ingredient’s job before choosing a replacement.', 'Match intensity and water content, not only volume.', 'Expect small texture changes when the original had multiple jobs.'],
    related: ['Flour, starch, and thickening power', 'Emulsify a stable dressing', 'Fresh herbs: choose, store, finish'], keywords: ['substitute', 'swap', 'replacement', 'buttermilk', 'egg', 'oil'],
  },
  {
    title: 'Choose the right pan', type: 'Reference', kind: 'Reference', level: 'Beginner', time: '10 min', summary: 'Match pan material, shape, and size to browning, responsiveness, and moisture.',
    keyPoints: ['Wide pans encourage evaporation; tall pots retain more moisture.', 'Heavy pans hold heat; thin pans respond quickly.', 'Nonstick is useful for delicate foods, not maximum-heat searing.'],
    related: ['Control heat without guessing', 'Why food sticks to the pan', 'Sauté without steaming'], keywords: ['pan', 'pot', 'skillet', 'stainless', 'nonstick', 'cast iron'],
  },
  {
    title: 'Rice, grains, and liquid ratios', type: 'Reference', kind: 'Reference', level: 'All levels', time: '8 min', summary: 'Use ratios as a starting point, then adjust for grain, vessel, and evaporation.',
    keyPoints: ['Use the package ratio for an unfamiliar grain.', 'A tight lid and low heat reduce unpredictable evaporation.', 'Record the ratio that works in your own pot.'],
    related: ['Cook grains by absorption', 'Sheet-pan vegetables and grains', 'Sequence a complete meal'], keywords: ['ratio', 'rice', 'grain', 'water', 'liquid', 'quinoa'],
  },
  {
    title: 'Sequence a complete meal', type: 'Reference', kind: 'Planning tool', level: 'Beginner', time: '9 min', summary: 'Work backward from serving time and overlap passive tasks without losing control.',
    keyPoints: ['Start the longest unattended task first.', 'Group stovetop jobs by heat level and pan needs.', 'Reserve five minutes for finishing and correction.'],
    related: ['Organize mise en place', 'Read a recipe like a cook', 'Weeknight tomato pasta'], keywords: ['timing', 'meal', 'sequence', 'plan', 'serve', 'workflow'],
  },
  {
    title: 'Balance salt, fat, acid, and heat', type: 'Reference', kind: 'Flavor map', level: 'All levels', time: '10 min', summary: 'Use a simple tasting sequence to diagnose a dish without random additions.',
    keyPoints: ['Salt reveals flavor; acid adds lift; fat carries aroma and softens edges.', 'Spice heat is not the same as cooking heat.', 'Change one variable at a time and retaste.'],
    related: ['Season as you cook', 'Fix a bland finished dish', 'Build flavor in layers'], keywords: ['salt', 'fat', 'acid', 'heat', 'balance', 'flavor'],
  },
  {
    title: 'Cook without recipes: the formula', type: 'Reference', kind: 'Framework', level: 'Intermediate', time: '15 min', summary: 'Build meals from a base, main ingredient, method, sauce, and contrasting finish.',
    keyPoints: ['Choose one dominant cooking method.', 'Repeat flavors across components for coherence.', 'Add contrast with temperature, texture, acidity, or freshness.'],
    related: ['No-recipe vegetable soup', 'Sheet-pan vegetables and grains', 'Build flavor in layers'], keywords: ['cook without recipe', 'formula', 'improvise', 'meal', 'framework'],
  },
];

const categories: Category[] = ['All', 'Basics', 'Techniques', 'Ingredients', 'Recipes', 'Troubleshooting', 'Reference'];
const learningPaths = [
  { title: 'Cooking fundamentals', meta: '8 lessons · beginner', steps: 'Heat → seasoning → timing → doneness', entry: 'Control heat without guessing' },
  { title: 'Cook without recipes', meta: '6 lessons · intermediate', steps: 'Formula → method → balance → finish', entry: 'Cook without recipes: the formula' },
  { title: 'Weeknight system', meta: '5 lessons · beginner', steps: 'Plan → prep → overlap → serve', entry: 'Sequence a complete meal' },
  { title: 'Sauces and texture', meta: '7 lessons · intermediate', steps: 'Fond → liquid → reduction → emulsion', entry: 'Deglaze and build a pan sauce' },
];
const coreSkills = [
  { name: 'Heat', note: 'Sear, roast, simmer, steam', icon: Flame, query: 'heat' },
  { name: 'Seasoning', note: 'Salt, acid, aroma, contrast', icon: Leaf, query: 'season' },
  { name: 'Timing', note: 'Sequence a complete meal', icon: Clock3, query: 'timing' },
  { name: 'Temperature', note: 'Cook by cues and doneness', icon: Thermometer, query: 'temperature' },
];
const problemData = [
  { label: 'Bland', answer: 'Test a spoonful with a drop of acid. If it wakes up, add acid gradually; if not, reassess salt and aroma.', entry: 'Fix a bland finished dish' },
  { label: 'Watery', answer: 'Use a wider pan and simmer uncovered. Reduce before final seasoning because salt concentrates too.', entry: 'Why a sauce turns watery' },
  { label: 'Burning', answer: 'Move the pan off heat first. Transfer unburned food without scraping the dark bottom.', entry: 'Control heat without guessing' },
  { label: 'Tough', answer: 'Lean cuts may be overcooked; collagen-rich cuts may need more gentle cooking time.', entry: 'Why meat stays tough' },
  { label: 'Too salty', answer: 'Stop reducing. Dilute with compatible unsalted ingredients, then restore body and acidity.', entry: 'Rescue an oversalted dish' },
];
const utilityInfo = {
  scaler: { title: 'Recipe scaler', description: 'Adjust a four-serving lentil recipe.' },
  converter: { title: 'Unit converter', description: 'A quick temperature conversion.' },
  timer: { title: 'Timing plan', description: 'Build a short sequence before the first pan gets hot.' },
  substitute: { title: 'Substitutions', description: 'Replace ingredients by function—not resemblance.' },
};
const recipeIngredients = [
  { amount: 200, unit: 'g', name: 'green lentils' }, { amount: 480, unit: 'ml', name: 'vegetable stock' }, { amount: 120, unit: 'g', name: 'spinach' },
];

const assistantRules = [
  { keywords: ['bland', 'flavorless', 'no flavor', 'taste flat'], answer: 'Taste one spoonful with a tiny amount of acid first. If it becomes clearer and livelier, add acid gradually to the whole dish. If it is still muted, add a small pinch of salt, retaste, then consider fresh herbs or crunch. Change one thing at a time.', sources: ['Fix a bland finished dish', 'Balance salt, fat, acid, and heat'] },
  { keywords: ['salty', 'too much salt', 'oversalted'], answer: 'Stop any reduction. Dilute with an unsalted version of a compatible ingredient or liquid. Once the salt level is right, rebuild body and brightness; sweetness or acid can change perception, but they do not remove salt.', sources: ['Rescue an oversalted dish', 'Season as you cook'] },
  { keywords: ['watery', 'thin sauce', 'thicken', 'runny'], answer: 'First decide whether you want concentration or only thickness. For concentration, use a wider pan and simmer uncovered. For body without much reduction, use a suitable starch dispersed in cool liquid. Season after reducing.', sources: ['Why a sauce turns watery', 'Flour, starch, and thickening power'] },
  { keywords: ['crisp', 'crispy', 'brown', 'browning', 'sear'], answer: 'Dry the surface, preheat the pan or tray, leave open space, and avoid moving the food too early. Visible steam means water is still competing with browning; work in batches if needed.', sources: ['Browning: moisture, space, and contact', 'Roast vegetables with crisp edges'] },
  { keywords: ['burn', 'burning', 'heat', 'pan hot'], answer: 'Move the pan off the heat immediately. Save the unburned food without scraping the bottom, then restart at lower heat if needed. Next time, preheat deliberately and use sound, steam, and aroma as feedback.', sources: ['Control heat without guessing', 'Choose the right pan'] },
  { keywords: ['lentil', 'lentils'], answer: 'Choose the lentil by texture: green or brown for distinct pieces; red for a softer, creamier result. Simmer gently, check early, and add strongly acidic ingredients after the lentils begin to soften.', sources: ['Lentils: types, ratios, and uses', 'Braised lentils with greens'] },
  { keywords: ['egg', 'eggs', 'scrambled', 'omelet'], answer: 'Use lower heat for a more even, tender set and remember carryover cooking. Pull eggs slightly before the final texture you want; the hot pan will keep cooking them.', sources: ['Eggs: eight methods compared', 'Breakfast eggs and greens'] },
  { keywords: ['knife', 'chop', 'dice', 'slice'], answer: 'Pinch the blade near the handle, curl the guiding fingertips behind the knuckles, and prioritize consistent pieces over speed. A stable cutting board and a sharp knife improve control.', sources: ['Knife grip and five essential cuts', 'Organize mise en place'] },
  { keywords: ['substitute', 'substitution', 'swap', 'replace', 'buttermilk'], answer: 'Name the ingredient’s job first—acid, fat, binder, liquid, structure, or aroma. Choose a replacement that matches that job and roughly matches water content and intensity. For buttermilk, the replacement needs both liquid and acidity.', sources: ['Substitute by function', 'Flour, starch, and thickening power'] },
  { keywords: ['timing', 'meal', 'dinner', 'plan', 'weeknight'], answer: 'Work backward from serving time. Start the longest unattended task first, group jobs by pan and heat level, and keep five minutes at the end for tasting, finishing, and moving food to the table.', sources: ['Sequence a complete meal', 'Read a recipe like a cook'] },
  { keywords: ['beginner', 'start', 'learn', 'first'], answer: 'Start with three repeatable skills: control heat, season in small stages, and sequence a simple meal. Practice them with eggs, roasted vegetables, a pot of grains, and one flexible soup before chasing complex recipes.', sources: ['Control heat without guessing', 'Season as you cook', 'Sequence a complete meal'] },
  { keywords: ['tough', 'chewy', 'braise', 'meat'], answer: 'Identify the cut before changing course. Lean, naturally tender meat often becomes tough from overcooking; collagen-rich cuts usually need more time at gentle heat. Slice across the grain before serving.', sources: ['Why meat stays tough', 'Braise for tenderness'] },
];

const initialMessage: ChatMessage = { id: 1, role: 'assistant', text: 'Ask a practical cooking question. I’ll answer from this atlas and show the entries used. For topics outside the library, I’ll say so and give you a web-search handoff.' };

function buildAssistantAnswer(question: string) {
  const normalized = question.toLowerCase();
  const ranked = assistantRules.map((rule) => ({ ...rule, score: rule.keywords.reduce((score, keyword) => score + (normalized.includes(keyword) ? keyword.length : 0), 0) })).sort((a, b) => b.score - a.score);
  if (ranked[0]?.score > 0) return ranked[0];
  const matchingEntries = entries.filter((entry) => entry.keywords.some((keyword) => normalized.includes(keyword)) || normalized.includes(entry.title.toLowerCase())).slice(0, 3);
  if (matchingEntries.length > 0) return { answer: `The closest atlas entry is “${matchingEntries[0].title}.” ${matchingEntries[0].summary} Start there, then use its related topics to go deeper.`, sources: matchingEntries.map((entry) => entry.title) };
  return { answer: 'That topic is not covered by the curated atlas yet. Try rephrasing it around the symptom, ingredient, or method—or use the web-search handoff below. I won’t invent an answer when the local reference is missing.', sources: [] as string[] };
}

export default function Home() {
  const [activeTask, setActiveTask] = useState<TaskId>('learn');
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedTitle, setSelectedTitle] = useState('Control heat without guessing');
  const [activeProblem, setActiveProblem] = useState(0);
  const [activeUtility, setActiveUtility] = useState<keyof typeof utilityInfo>('scaler');
  const [servings, setServings] = useState(4);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const searchRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => Object.fromEntries(categories.map((category) => [category, category === 'All' ? entries.length : entries.filter((entry) => entry.type === category).length])), []);
  const filteredEntries = useMemo(() => {
    const term = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory = activeCategory === 'All' || entry.type === activeCategory;
      const haystack = `${entry.title} ${entry.kind} ${entry.type} ${entry.summary} ${entry.keyPoints.join(' ')} ${entry.keywords.join(' ')}`.toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [activeCategory, query]);
  const selectedEntry = entries.find((entry) => entry.title === selectedTitle) ?? entries[0];
  const detail = taskDetails[activeTask];
  const utility = utilityInfo[activeUtility];

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') { event.preventDefault(); searchRef.current?.focus(); }
    }
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, assistantOpen]);

  function chooseTask(id: TaskId) { setActiveTask(id); setActiveCategory(taskDetails[id].category); setQuery(''); }
  function submitSearch(event: FormEvent) { event.preventDefault(); }
  function toggleSaved(title: string) { setSaved((items) => items.includes(title) ? items.filter((item) => item !== title) : [...items, title]); }
  function openEntry(title: string) { setSelectedTitle(title); requestAnimationFrame(() => document.querySelector('#topic-detail')?.scrollIntoView({ behavior: 'smooth', block: 'start' })); }
  function browseFor(term: string, category: Category = 'All') { setActiveCategory(category); setQuery(term); requestAnimationFrame(() => document.querySelector('#content-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })); }
  function askAtlas(question: string) {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;
    const result = buildAssistantAnswer(cleanQuestion);
    const timestamp = Date.now();
    setMessages((current) => [...current, { id: timestamp, role: 'user', text: cleanQuestion }, { id: timestamp + 1, role: 'assistant', text: result.answer, sources: result.sources }]);
    setLastQuestion(cleanQuestion); setAssistantInput('');
  }
  function submitAssistant(event: FormEvent) { event.preventDefault(); askAtlas(assistantInput); }
  function askAboutEntry(title: string) { setAssistantOpen(true); askAtlas(`What should I know about ${title}?`); }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-4 px-4 sm:px-6">
          <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="Making Atlas home"><span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground"><Leaf className="size-3.5" aria-hidden="true" /></span><span className="font-semibold tracking-[-0.02em]" translate="no">Making Atlas</span></a>
          <nav aria-label="Subjects" className="scrollbar-none flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            <a href="#main-content" className="subject-tab subject-tab-active"><ChefHat className="size-3.5" aria-hidden="true" /> Cooking</a>
            <span className="subject-tab"><Camera className="size-3.5" aria-hidden="true" /> Photo <small>Soon</small></span>
            <span className="subject-tab"><Video className="size-3.5" aria-hidden="true" /> Video <small>Soon</small></span>
            <span className="subject-tab"><PencilLine className="size-3.5" aria-hidden="true" /> Drawing <small>Soon</small></span>
          </nav>
          <button type="button" onClick={() => setAssistantOpen(true)} className="ask-nav-button"><MessageCircle className="size-4" aria-hidden="true" /><span className="hidden sm:inline">Ask Atlas</span></button>
          <button type="button" className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground lg:flex" aria-label={`Open notebook with ${saved.length} saved items`}><Bookmark className="size-4" aria-hidden="true" /> Notebook {saved.length > 0 && <span className="count-badge">{saved.length}</span>}</button>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div><p className="text-sm text-muted-foreground">Encyclopedia / Cooking</p><h1 className="mt-1 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Cooking Atlas</h1></div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">Search practical explanations, learn in order, diagnose a problem, or ask a direct question.</p>
        </div>

        <form onSubmit={submitSearch} role="search" className="search-shell">
          <label htmlFor="atlas-search" className="sr-only">Search the Cooking Atlas</label><Search className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input ref={searchRef} id="atlas-search" name="atlas-search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0" placeholder="Search a method, ingredient, recipe, or problem…" />
          {query && <button type="button" onClick={() => setQuery('')} className="text-xs font-medium text-muted-foreground hover:text-foreground">Clear</button>}<kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">/</kbd>
        </form>

        <section aria-labelledby="task-heading" className="mt-3"><h2 id="task-heading" className="sr-only">Choose a task</h2><div className="grid grid-cols-2 gap-2 lg:grid-cols-4">{tasks.map((task) => { const Icon = task.icon; const active = activeTask === task.id; return <button key={task.id} type="button" aria-pressed={active} onClick={() => chooseTask(task.id)} className={`task-button ${active ? 'task-button-active' : ''}`}><Icon className="size-4" aria-hidden="true" /><span>{task.label}</span><ChevronRight className="ml-auto size-3.5 opacity-60" aria-hidden="true" /></button>; })}</div></section>

        <section className="mt-3 grid gap-4 border border-border bg-card p-4 md:grid-cols-[1fr_auto] md:items-center" aria-live="polite">
          <div className="min-w-0"><p className="text-xs font-medium text-primary">{detail.eyebrow}</p><h2 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-balance">{detail.title}</h2><p className="mt-1 max-w-2xl text-sm leading-5 text-muted-foreground">{detail.description}</p></div>
          <ol className="flex flex-wrap items-center gap-2 text-xs">{detail.steps.map((step, index) => <li key={step} className="flex items-center gap-2"><span className="step-number">{index + 1}</span><span>{step}</span>{index < detail.steps.length - 1 && <ChevronRight className="hidden size-3 text-muted-foreground sm:block" aria-hidden="true" />}</li>)}</ol>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[176px_minmax(0,1fr)_270px]">
          <aside aria-label="Browse Cooking Atlas" className="min-w-0 lg:sticky lg:top-20 lg:self-start">
            <h2 className="section-label">Browse library</h2>
            <nav className="scrollbar-none mt-2 flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-0.5">{categories.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`browse-link ${activeCategory === category ? 'browse-link-active' : ''}`}><span>{category}</span><span className="tabular-nums text-xs text-muted-foreground">{counts[category]}</span></button>)}</nav>
            <div className="mt-6 hidden border-t border-border pt-5 lg:block"><h2 className="section-label">Library map</h2><dl className="mt-2 space-y-2.5 text-xs"><div><dt className="font-medium">Learn</dt><dd className="mt-0.5 text-muted-foreground">Principles and techniques</dd></div><div><dt className="font-medium">Apply</dt><dd className="mt-0.5 text-muted-foreground">Recipes and formulas</dd></div><div><dt className="font-medium">Recover</dt><dd className="mt-0.5 text-muted-foreground">Symptoms and fixes</dd></div><div><dt className="font-medium">Reference</dt><dd className="mt-0.5 text-muted-foreground">Ratios, swaps, tools</dd></div></dl></div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center justify-between border-b border-border pb-3"><div><h2 className="text-lg font-semibold">{query ? `Results for “${query}”` : activeCategory === 'All' ? 'Complete library' : activeCategory}</h2><p className="mt-0.5 text-xs text-muted-foreground">{filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'} · concise first, detail on demand</p></div><button type="button" onClick={() => { setActiveCategory('All'); setQuery(''); }} className="text-xs font-medium text-muted-foreground hover:text-foreground">Reset</button></div>

            <div id="content-list" className="divide-y divide-border scroll-mt-20" aria-live="polite">
              {filteredEntries.length > 0 ? filteredEntries.map((entry) => { const isSaved = saved.includes(entry.title); return <article key={entry.title} className={`content-row group ${selectedTitle === entry.title ? 'content-row-selected' : ''}`}>
                {entry.featured && <img src="https://images.unsplash.com/photo-1766431066286-58be7d3a6ac8?auto=format&fit=crop&fm=jpg&q=80&w=480" alt="Cooking ingredients and utensils on a warm kitchen counter" width="480" height="320" fetchPriority="high" className="hidden h-20 w-28 shrink-0 rounded-md object-cover sm:block" />}
                <button type="button" onClick={() => openEntry(entry.title)} className="min-w-0 flex-1 text-left"><span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground"><span className="font-medium text-primary">{entry.kind}</span><span aria-hidden="true">·</span><span>{entry.level}</span><span aria-hidden="true">·</span><span>{entry.time}</span></span><span className="mt-1 block text-[15px] font-semibold leading-5 group-hover:text-primary">{entry.title}</span><span className="mt-1 line-clamp-2 block text-sm leading-5 text-muted-foreground">{entry.summary}</span></button>
                <button type="button" onClick={() => toggleSaved(entry.title)} aria-label={`${isSaved ? 'Remove' : 'Save'} ${entry.title}`} className="icon-button"><span aria-live="polite" className="sr-only">{isSaved ? 'Saved' : 'Not saved'}</span>{isSaved ? <BookmarkCheck className="size-4 text-primary" aria-hidden="true" /> : <Bookmark className="size-4" aria-hidden="true" />}</button>
                <button type="button" onClick={() => openEntry(entry.title)} aria-label={`Open ${entry.title}`} className="icon-button"><ArrowRight className="size-4" aria-hidden="true" /></button>
              </article>; }) : <div className="py-12 text-center"><Search className="mx-auto size-5 text-muted-foreground" aria-hidden="true" /><h3 className="mt-3 text-sm font-semibold">No matches in the local library</h3><p className="mt-1 text-sm text-muted-foreground">Try a shorter phrase, ask Atlas, or search the web.</p><div className="mt-4 flex justify-center gap-2"><Button variant="outline" size="sm" onClick={() => setAssistantOpen(true)}>Ask Atlas</Button><Button variant="outline" size="sm" render={<a href={`https://www.google.com/search?q=${encodeURIComponent(query + ' cooking')}`} target="_blank" rel="noreferrer" />}>Search web <ExternalLink className="size-3.5" /></Button></div></div>}
            </div>

            <section id="topic-detail" className="entry-detail scroll-mt-20" aria-live="polite">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-medium text-primary">{selectedEntry.kind} · {selectedEntry.time}</p><h2 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{selectedEntry.title}</h2><p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{selectedEntry.summary}</p></div><Button variant="outline" size="sm" onClick={() => askAboutEntry(selectedEntry.title)}><MessageCircle className="size-3.5" /> Ask about this</Button></div>
              <div className="mt-4 grid gap-5 sm:grid-cols-[1fr_190px]"><div><h3 className="section-label">Key points</h3><ol className="mt-2 space-y-2">{selectedEntry.keyPoints.map((point, index) => <li key={point} className="flex gap-2.5 text-sm leading-5"><span className="detail-number">{index + 1}</span><span>{point}</span></li>)}</ol></div><div><h3 className="section-label">Related</h3><div className="mt-2 space-y-1">{selectedEntry.related.map((title) => <button key={title} type="button" onClick={() => openEntry(title)} className="related-link">{title}<ChevronRight className="size-3 shrink-0" aria-hidden="true" /></button>)}</div></div></div>
            </section>

            <section className="mt-8"><div className="flex items-end justify-between border-b border-border pb-3"><div><p className="section-label">Structured learning</p><h2 className="mt-1 text-lg font-semibold">Learning paths</h2></div><span className="text-xs text-muted-foreground">Start anywhere; follow in order</span></div><div className="divide-y divide-border">{learningPaths.map((path, index) => <button key={path.title} type="button" onClick={() => openEntry(path.entry)} className="path-row"><span className="path-index">0{index + 1}</span><span className="min-w-0 flex-1 text-left"><strong className="block text-sm">{path.title}</strong><small className="mt-0.5 block text-xs text-muted-foreground">{path.steps}</small></span><span className="hidden text-xs text-muted-foreground sm:block">{path.meta}</span><ChevronRight className="size-3.5 text-muted-foreground" aria-hidden="true" /></button>)}</div></section>

            <section className="mt-8"><div className="flex items-center justify-between border-b border-border pb-3"><h2 className="text-lg font-semibold">Core skills</h2><span className="text-xs text-muted-foreground">Four skills, many applications</span></div><div className="grid sm:grid-cols-2">{coreSkills.map((skill) => { const Icon = skill.icon; return <button key={skill.name} type="button" onClick={() => browseFor(skill.query)} className="core-skill text-left"><Icon className="size-4 text-primary" aria-hidden="true" /><span><strong className="block text-sm">{skill.name}</strong><small className="mt-0.5 block text-xs text-muted-foreground">{skill.note}</small></span><ChevronRight className="ml-auto size-3.5 text-muted-foreground" aria-hidden="true" /></button>; })}</div></section>

            <section className="mt-8 border-t border-border pt-5"><div className="grid gap-4 sm:grid-cols-[160px_1fr] sm:items-center"><img src="/og.png" alt="Bread, tomatoes, olive oil, a camera, and a sketchbook on a warm worktable" width="1731" height="909" loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover object-[72%_center]" /><div><p className="text-xs font-medium text-primary">Featured guide · 18 min</p><h2 className="mt-1 text-xl font-semibold tracking-[-0.02em]">Build flavor in layers</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">A direct guide to aroma, browning, seasoning, body, and contrast—with practice ideas.</p><button type="button" onClick={() => openEntry('Build flavor in layers')} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Open guide <ArrowRight className="size-3.5" aria-hidden="true" /></button></div></div></section>
          </div>

          <aside className="min-w-0 space-y-5 lg:sticky lg:top-20 lg:self-start">
            <section className="ask-atlas-card"><div className="flex items-center gap-2"><Sparkles className="size-4 text-primary" aria-hidden="true" /><p className="section-label text-primary">Built-in guide</p></div><h2 className="mt-2 text-lg font-semibold">Ask Atlas</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">Get a concise answer grounded in this library, then open the sources.</p><Button className="mt-3 w-full" onClick={() => setAssistantOpen(true)}><MessageCircle className="size-4" /> Ask a question</Button><div className="mt-3 space-y-1.5 border-t border-border pt-3">{['Why is my sauce watery?', 'How do I get crisp vegetables?', 'What should a beginner learn first?'].map((question) => <button key={question} type="button" onClick={() => { setAssistantOpen(true); askAtlas(question); }} className="ask-suggestion">{question}<ChevronRight className="size-3 shrink-0" aria-hidden="true" /></button>)}</div></section>

            <section id="quick-tools" className="border border-border bg-card p-4"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Quick tools</h2><Calculator className="size-4 text-muted-foreground" aria-hidden="true" /></div><div className="mt-3 grid grid-cols-2 gap-1">{[
              { id: 'scaler' as const, label: 'Scale', icon: Scale }, { id: 'converter' as const, label: 'Convert', icon: Shuffle }, { id: 'timer' as const, label: 'Plan', icon: Timer }, { id: 'substitute' as const, label: 'Substitute', icon: Leaf },
            ].map((item) => { const Icon = item.icon; return <button key={item.id} type="button" onClick={() => setActiveUtility(item.id)} aria-pressed={activeUtility === item.id} className={`utility-tab ${activeUtility === item.id ? 'utility-tab-active' : ''}`}><Icon className="size-3.5" aria-hidden="true" />{item.label}</button>; })}</div>
              <div className="mt-4 border-t border-border pt-4" aria-live="polite"><h3 className="text-sm font-semibold">{utility.title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{utility.description}</p>
                {activeUtility === 'scaler' && <div className="mt-3"><div className="flex items-center justify-between rounded-md bg-muted p-2"><span className="text-xs text-muted-foreground">Servings</span><span className="flex items-center gap-2"><button type="button" onClick={() => setServings((value) => Math.max(1, value - 1))} aria-label="Decrease servings" className="mini-button"><Minus className="size-3" aria-hidden="true" /></button><strong className="w-5 text-center text-sm tabular-nums">{servings}</strong><button type="button" onClick={() => setServings((value) => Math.min(24, value + 1))} aria-label="Increase servings" className="mini-button"><Plus className="size-3" aria-hidden="true" /></button></span></div><div className="mt-2 space-y-1.5">{recipeIngredients.map((item) => <div key={item.name} className="flex justify-between text-xs"><span className="text-muted-foreground">{item.name}</span><span className="font-medium tabular-nums">{Math.round(item.amount * servings / 4)} {item.unit}</span></div>)}</div></div>}
                {activeUtility === 'converter' && <div className="mt-3 flex items-center gap-2 text-sm"><span className="flex-1 rounded-md border border-border px-2 py-2 tabular-nums">180 °C</span><ArrowRight className="size-3.5 text-muted-foreground" aria-hidden="true" /><span className="flex-1 rounded-md border border-border px-2 py-2 tabular-nums">356 °F</span></div>}
                {activeUtility === 'timer' && <div className="mt-3 space-y-1.5 text-xs"><div className="flex items-center gap-2"><Check className="size-3.5 text-primary" /> Start longest passive task</div><div className="flex items-center gap-2"><Clock3 className="size-3.5 text-muted-foreground" /> Prep while it cooks</div><div className="flex items-center gap-2"><ListChecks className="size-3.5 text-muted-foreground" /> Reserve 5 min to finish</div></div>}
                {activeUtility === 'substitute' && <button type="button" onClick={() => openEntry('Substitute by function')} className="mt-3 w-full rounded-md bg-muted p-2 text-left text-xs leading-5 hover:bg-secondary"><strong>Start with the job:</strong> fat, acid, binder, liquid, structure, or aroma.</button>}
              </div>
            </section>

            <section className="border border-border bg-card p-4"><div className="flex items-center gap-2"><CircleHelp className="size-4 text-primary" aria-hidden="true" /><h2 className="text-sm font-semibold">Quick diagnosis</h2></div><div className="mt-3 flex flex-wrap gap-1.5">{problemData.map((problem, index) => <button key={problem.label} type="button" onClick={() => setActiveProblem(index)} aria-pressed={activeProblem === index} className={`problem-chip ${activeProblem === index ? 'problem-chip-active' : ''}`}>{problem.label}</button>)}</div><p className="mt-3 border-l-2 border-primary pl-3 text-xs leading-5 text-muted-foreground" aria-live="polite">{problemData[activeProblem].answer}</p><button type="button" onClick={() => openEntry(problemData[activeProblem].entry)} className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">Open full explanation <ArrowRight className="size-3" aria-hidden="true" /></button></section>

            <section className="bg-[#e6dfd2] p-4"><div className="flex items-center gap-2"><Lightbulb className="size-4 text-primary" /><h2 className="text-sm font-semibold">Working rule</h2></div><p className="mt-2 text-sm leading-6">Taste early enough to change direction. At the end, change one variable at a time.</p><div className="mt-3 flex items-center gap-2 border-t border-[#d2c8b8] pt-3 text-xs text-muted-foreground"><Check className="size-3.5 text-primary" aria-hidden="true" /> Ask: salt, acid, depth, or contrast?</div></section>
          </aside>
        </div>
      </main>

      <Sheet open={assistantOpen} onOpenChange={setAssistantOpen}>
        <SheetContent className="w-full gap-0 border-l-border p-0 sm:max-w-[520px]">
          <SheetHeader className="border-b border-border px-5 py-4"><div className="flex items-center gap-2 text-primary"><Sparkles className="size-4" /><span className="section-label text-primary">Cooking question desk</span></div><SheetTitle className="mt-1 text-xl">Ask Atlas</SheetTitle><SheetDescription>Concise guidance from the curated library. Sources stay visible.</SheetDescription></SheetHeader>
          <div className="chat-scroll flex-1 overflow-y-auto px-5 py-4" aria-live="polite" aria-label="Conversation with Ask Atlas"><div className="space-y-4">{messages.map((message) => <div key={message.id} className={`chat-message ${message.role === 'user' ? 'chat-message-user' : 'chat-message-assistant'}`}><p className="chat-role">{message.role === 'user' ? 'You' : 'Atlas'}</p><p className="mt-1 whitespace-pre-line text-sm leading-6">{message.text}</p>{message.role === 'assistant' && message.sources && message.sources.length > 0 && <div className="mt-3 border-t border-current/10 pt-2"><p className="text-[10px] font-semibold uppercase tracking-[.08em] opacity-60">From the atlas</p><div className="mt-1.5 flex flex-wrap gap-1.5">{message.sources.map((source) => <button key={source} type="button" onClick={() => { setAssistantOpen(false); openEntry(source); }} className="source-pill"><BookOpen className="size-3" />{source}</button>)}</div></div>}</div>)}<div ref={chatEndRef} /></div></div>
          <div className="border-t border-border bg-card px-5 py-4"><div className="scrollbar-none mb-3 flex gap-1.5 overflow-x-auto">{['Fix a bland sauce', 'Crispier vegetables', 'Swap buttermilk', 'Plan dinner timing'].map((prompt) => <button key={prompt} type="button" onClick={() => askAtlas(prompt)} className="problem-chip shrink-0 bg-background">{prompt}</button>)}</div><form onSubmit={submitAssistant} className="flex items-end gap-2"><label htmlFor="atlas-question" className="sr-only">Ask Atlas a cooking question</label><textarea id="atlas-question" name="atlas-question" autoComplete="off" rows={2} value={assistantInput} onChange={(event) => setAssistantInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); askAtlas(assistantInput); } }} placeholder="Ask about a method, ingredient, or problem…" className="min-h-12 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm leading-5 placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10" /><Button type="submit" size="icon" disabled={!assistantInput.trim()} aria-label="Send question"><Send className="size-4" /></Button></form><div className="mt-2 flex min-h-6 items-center justify-between gap-3 text-[11px] text-muted-foreground"><button type="button" onClick={() => { setMessages([initialMessage]); setLastQuestion(''); }} className="hover:text-foreground">Clear conversation</button>{lastQuestion && <a href={`https://www.google.com/search?q=${encodeURIComponent(lastQuestion + ' cooking')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">Search the web for this <ExternalLink className="size-3" /></a>}</div></div>
        </SheetContent>
      </Sheet>

      <footer className="mt-6 border-t border-border"><div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6"><p>Making Atlas — practical knowledge for curious people.</p><p>Cooking image by <a href="https://unsplash.com/photos/5bRAOKhj_1Q" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">Annie Spratt</a>.</p></div></footer>
    </>
  );
}
