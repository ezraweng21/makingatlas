'use client';

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Camera,
  CheckCircle2,
  ChefHat,
  ChevronRight,
  Circle,
  CircleHelp,
  Compass,
  ExternalLink,
  GraduationCap,
  Globe2,
  Library,
  Loader2,
  MessageCircle,
  PencilLine,
  PlayCircle,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  Video,
} from 'lucide-react';

import { AtlasEntry, SubjectId, subjectOrder, subjects } from './atlas-data';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { createGuideArticle } from './guide-content';

type ChatMessage = { id: number; role: 'user' | 'assistant'; text: string; sources?: string[] };
type RecipeResult = { source: 'Wikibooks' | 'Internet Archive'; title: string; description: string; url: string; meta: string };

const subjectIcons = { cooking: ChefHat, photography: Camera, video: Video, drawing: PencilLine };
const paletteLabels: Record<SubjectId, string> = {
  cooking: 'Oat · terracotta · olive',
  photography: 'Neutral gray · slate · amber',
  video: 'Stone · cinematic teal · warm amber',
  drawing: 'Paper gray · graphite · ochre',
};
const dailyImages: Record<SubjectId, { src: string; alt: string }> = {
  cooking: { src: '/daily/cooking.jpg', alt: 'A grain dish with roasted vegetables, herbs, and spices on a dark worktable' },
  photography: { src: '/daily/photography.jpg', alt: 'A camera, light meter, contact sheets, and photographic print on a dark worktable' },
  video: { src: '/daily/video.jpg', alt: 'A cinema camera, field recorder, headphones, and blank clapperboard on a dark worktable' },
  drawing: { src: '/daily/drawing.jpg', alt: 'Drawing pencils, charcoal, eraser, and a sketchbook of basic form studies on a dark worktable' },
};

type DailyDiscovery = { label: string; title: string; fact: string; prompt: string; entry: string };

const dailyDiscoveries: Record<SubjectId, DailyDiscovery[]> = {
  cooking: [
    { label: 'Dish of the day', title: 'Jollof rice', fact: 'Jollof is a celebrated West African rice dish with meaningful country, regional, and household variations. Its identity is tied to place—not a single neutral master recipe.', prompt: 'Try this: compare how two cooks from different West African countries build the tomato-pepper base, then cook one version faithfully.', entry: 'West African cooking: grains, stews, greens, and deep seasoning' },
    { label: 'Cuisine note', title: 'Mole is a family, not one sauce', fact: 'Mexican moles range widely in color, ingredients, texture, and use. Chiles, seeds, nuts, fruit, herbs, spices, and chocolate may appear, but no one item defines every mole.', prompt: 'Try this: toast one dried chile and compare its aroma before and after soaking.', entry: 'Mexican cooking: maize, chiles, beans, and regions' },
    { label: 'Dish of the day', title: 'Injera and wot', fact: 'In Ethiopian and Eritrean meals, fermented injera works as bread, plate, and utensil. Its acidity also balances richly seasoned stews and vegetable dishes.', prompt: 'Try this: make a lentil wot and pay attention to how time transforms the onion base.', entry: 'Ethiopian and Eritrean cooking: injera and layered stews' },
    { label: 'Technique fact', title: 'Steam is hotter than it looks', fact: 'Steam transfers heat efficiently when it condenses on food. Crowding and repeatedly lifting the lid interrupt that steady environment.', prompt: 'Try this: steam the same vegetable in two equal batches and remove each at a different texture.', entry: 'Steam without making food soggy' },
    { label: 'Ingredient fact', title: 'Chile seeds are not the main heat source', fact: 'Most capsaicin is produced in the pale inner tissue that holds the seeds. Seeds can pick up capsaicin through contact, but removing only the seeds does not reliably remove the heat.', prompt: 'Try this: taste a tiny cooked sample of outer flesh and inner membrane separately.', entry: 'Chiles: heat, fruit, and aroma' },
    { label: 'Cuisine note', title: 'Kimchi means more than cabbage', fact: 'Kimchi names a large family of Korean fermented or seasoned vegetables. Ingredients, seasoning, fermentation, and serving purpose vary with region and season.', prompt: 'Try this: compare a fresh, lightly fermented, and mature kimchi and note texture, acidity, and aroma.', entry: 'Korean cooking: fermentation, banchan, and balance' },
    { label: 'Dish of the day', title: 'Okonomiyaki', fact: 'Okonomiyaki is a Japanese savory pancake with notable regional styles, including Osaka- and Hiroshima-associated approaches with different assembly methods.', prompt: 'Try this: focus on controlling cabbage moisture and browning before experimenting with toppings.', entry: 'Japanese cooking: seasonality, dashi, and contrast' },
  ],
  photography: [
    { label: 'Photo prompt', title: 'One window, four moods', fact: 'The apparent size and direction of a light source shape shadow transitions more than a camera brand does.', prompt: 'Try this: photograph one face looking toward, across, and away from a window; make the fourth frame with a white reflector.', entry: 'Read natural light' },
    { label: 'Seeing exercise', title: 'Photograph the negative space', fact: 'Empty areas are active parts of a composition: they create scale, pause, direction, and isolation.', prompt: 'Try this: make 12 frames in which the subject occupies less than one quarter of the image.', entry: 'Compose with visual hierarchy' },
    { label: 'Craft fact', title: 'Perspective comes from position', fact: 'Moving the camera changes spatial relationships. Changing focal length from the same position mainly changes framing.', prompt: 'Try this: match your subject size with a wide and long lens by moving your feet; compare the background.', entry: 'Choose a lens by perspective' },
    { label: 'Photo prompt', title: 'Freeze, pan, blur', fact: 'There is no universally correct shutter speed for motion; the right value depends on the subject, direction, distance, and intended effect.', prompt: 'Try this: photograph one moving subject three ways—frozen, panned, and deliberately blurred.', entry: 'Photograph motion intentionally' },
    { label: 'Editing exercise', title: 'Build a contact sheet', fact: 'Reviewing related frames together reveals habits and near-misses that are invisible when you judge images one by one.', prompt: 'Try this: select 36 frames, mark six, then write one sentence about why each survived.', entry: 'Build a cohesive photo series' },
    { label: 'Photo prompt', title: 'Clean the edges', fact: 'Small edge collisions and bright background details can pull attention away from the subject even when focus and exposure are correct.', prompt: 'Try this: make ten frames without zooming; improve each only by changing position.', entry: 'Find cleaner backgrounds' },
  ],
  video: [
    { label: 'Film craft fact', title: 'The Kuleshov effect', fact: 'Viewers infer meaning from the relationship between adjacent shots. The same neutral expression can feel different after a different preceding image.', prompt: 'Try this: cut one neutral reaction after three different shots and compare the perceived emotion.', entry: 'Edit for cause and effect' },
    { label: 'Sound exercise', title: 'Record room tone', fact: 'A short recording of a location without dialogue helps bridge edits and keeps the sound bed from dropping into distracting silence.', prompt: 'Try this: record 30 seconds in every location and monitor it with headphones.', entry: 'Record clean dialogue' },
    { label: 'Editing exercise', title: 'Let sound cross the cut', fact: 'A J-cut introduces the next scene’s sound early; an L-cut lets the previous scene’s sound continue. Both can smooth or reshape a transition.', prompt: 'Try this: recut one dialogue exchange with a straight cut, J-cut, and L-cut.', entry: 'Edit for cause and effect' },
    { label: 'Production prompt', title: 'Five-shot sequence', fact: 'Coverage becomes useful when each shot has a distinct editorial purpose, not simply a different angle.', prompt: 'Try this: film a simple task as wide, medium, close detail, point-of-view, and result.', entry: 'Create a shot list that helps' },
    { label: 'Camera exercise', title: 'Motivate the movement', fact: 'A stable frame is often clearer than movement without a storytelling reason. Movement works best when it reveals, follows, or changes emphasis.', prompt: 'Try this: make the same action once locked-off and once handheld; keep only the stronger choice.', entry: 'Handheld camera movement' },
    { label: 'Color exercise', title: 'Match before you style', fact: 'Creative grading is easier after exposure, white balance, and contrast relationships are consistent between adjacent shots.', prompt: 'Try this: match three angles from one scene in grayscale before adjusting color.', entry: 'Color correction before grading' },
  ],
  drawing: [
    { label: 'Drawing prompt', title: 'See the negative shapes', fact: 'The spaces around and between objects are measurable shapes. Comparing them can expose proportion errors without naming every object part.', prompt: 'Try this: draw a chair by focusing on the enclosed spaces between its legs and supports.', entry: 'See and simplify shapes' },
    { label: 'Practice prompt', title: 'One object, five viewpoints', fact: 'Construction becomes durable when you can rotate a subject mentally instead of copying only one contour.', prompt: 'Try this: reduce a mug to cylinders and boxes, then draw it from five imagined camera heights.', entry: 'Construct objects from simple forms' },
    { label: 'Value exercise', title: 'Use only three values', fact: 'A clear light, middle, and dark grouping can describe form and focus more effectively than continuous soft shading.', prompt: 'Try this: simplify a still life into white, middle gray, and black with no blending.', entry: 'Separate light from shadow' },
    { label: 'Line exercise', title: 'Ghost, then commit', fact: 'Confident lines come from planning the motion, rehearsing it above the page, and making one deliberate stroke.', prompt: 'Try this: draw 20 pairs of dots and connect them with one stroke each.', entry: 'Train confident lines' },
    { label: 'Figure prompt', title: 'Capture the action first', fact: 'Gesture drawing prioritizes the figure’s direction, rhythm, balance, and weight before anatomy or contour detail.', prompt: 'Try this: make ten 60-second poses using only action lines and simple masses.', entry: 'Figure gesture: action before anatomy' },
    { label: 'Perspective prompt', title: 'Find eye level', fact: 'The horizon represents eye level. Objects above it reveal undersides differently from objects below it, even when no landscape horizon is visible.', prompt: 'Try this: draw six boxes crossing the horizon and check which planes should be visible.', entry: 'One-point perspective' },
  ],
};

const courseCategories: Record<SubjectId, string[][]> = {
  cooking: [['Basics'], ['Ingredients'], ['Techniques'], ['Recipes'], ['Cuisines'], ['Troubleshooting', 'Reference']],
  photography: [['Camera', 'Exposure'], ['Composition'], ['Light'], ['Genres'], ['Editing'], ['Editing', 'Genres']],
  video: [['Camera'], ['Story'], ['Lighting', 'Audio'], ['Editing'], ['Delivery'], ['Story', 'Delivery']],
  drawing: [['Fundamentals'], ['Form'], ['Perspective'], ['Light'], ['Figure'], ['Practice']],
};

const courseFocuses: Record<SubjectId, string[][]> = {
  cooking: [
    ['Safety & setup', 'Knife control', 'Heat transfer', 'Measuring', 'Tasting'],
    ['Salt & acid', 'Fats & dairy', 'Starches & grains', 'Aromatics & spices', 'Proteins & vegetables'],
    ['Dry heat', 'Moist heat', 'Sauces & emulsions', 'Baking & dough', 'Fermentation & preservation'],
    ['Recipe reading', 'Doneness cues', 'Meal timing', 'Flexible formulas', 'Repeatability'],
    ['Regional foundations', 'Staples', 'Flavor structures', 'Representative dishes', 'Respectful research'],
    ['Diagnosis', 'Substitution', 'Storage', 'Improvisation', 'Recipe development'],
  ],
  photography: [
    ['Camera handling', 'Exposure', 'Focus', 'Lenses', 'Files & backups'],
    ['Subject hierarchy', 'Geometry', 'Depth', 'Color', 'Moment & gesture'],
    ['Direction', 'Source size', 'Contrast', 'Natural light', 'Flash'],
    ['Portrait', 'Street', 'Landscape', 'Product', 'Documentary'],
    ['Selection', 'Tone & color', 'Local edits', 'Sharpness', 'Print'],
    ['Project research', 'Ethics', 'Sequencing', 'Presentation', 'Personal voice'],
  ],
  video: [
    ['Camera settings', 'Lens & perspective', 'Focus', 'Movement', 'Monitoring'],
    ['Idea & logline', 'Shot planning', 'Blocking', 'Performance', 'Production'],
    ['Key & fill', 'Modifiers', 'Dialogue', 'Ambience', 'Monitoring'],
    ['Organization', 'Story edit', 'Continuity', 'Rhythm', 'Sound & color'],
    ['Masters', 'Platform copies', 'Captions', 'Quality control', 'Archiving'],
    ['Authorship', 'Documentary integrity', 'Collaboration', 'Revision', 'Published series'],
  ],
  drawing: [
    ['Materials', 'Line', 'Shape', 'Proportion', 'Composition'],
    ['Boxes & cylinders', 'Cross-contour', 'Intersections', 'Materials', 'Object design'],
    ['Eye level', 'Vanishing systems', 'Rotation', 'Scale', 'Depth'],
    ['Value groups', 'Form shadow', 'Cast shadow', 'Edges', 'Color'],
    ['Gesture', 'Landmarks', 'Construction', 'Hands & feet', 'Clothing'],
    ['Reference', 'Memory', 'Critique', 'Medium studies', 'Finished work'],
  ],
};

function courseLessons(subjectId: SubjectId, stageIndex: number) {
  const subject = subjects[subjectId];
  const categories = courseCategories[subjectId][stageIndex];
  if (stageIndex === 5 && (subjectId === 'photography' || subjectId === 'video')) {
    return subject.entries.filter((entry) => ['Capstone', 'Project', 'Workflow', 'Essential guide'].includes(entry.kind));
  }
  return subject.entries.filter((entry) => categories.includes(entry.category));
}

function practiceBrief(subjectId: SubjectId, entry: AtlasEntry) {
  if (subjectId === 'cooking') return entry.category === 'Ingredients' ? `Use ${entry.title.split(':')[0].toLowerCase()} in two comparable preparations. Change one variable, taste side by side, and record what the ingredient contributes.` : entry.category === 'Cuisines' ? 'Choose one named dish from the region, learn who the recipe comes from, cook it once as written, and record the technique and flavor structure before adapting it.' : `Repeat one small application of this lesson twice. Change only one variable on the second attempt and compare flavor, texture, timing, and recovery.`;
  if (subjectId === 'photography') return 'Make a controlled 12-frame study. Hold the subject and location steady, vary only the lesson’s main decision, then review the frames together and label the cause of each miss.';
  if (subjectId === 'video') return 'Plan a 30–60 second sequence that isolates this skill. Capture a safe version and one deliberate variation, edit both, then compare clarity, emotion, sound, and pacing.';
  return 'Warm up for five minutes, make three focused studies from reference or observation, then apply the same idea once from imagination. Circle one error to address next time.';
}

function reviewQuestions(entry: AtlasEntry) {
  return [
    `What result is “${entry.title}” meant to control?`,
    `Which visible or sensory cue would tell you to adjust your approach?`,
    `How would you apply this lesson in a different project without copying the example?`,
  ];
}

const broadSearchTargets = [
  { name: 'Google', url: (query: string) => `https://www.google.com/search?q=${encodeURIComponent(`${query} recipe`)}` },
  { name: 'YouTube', url: (query: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(`${query} recipe`)}` },
  { name: 'Serious Eats', url: (query: string) => `https://www.seriouseats.com/search?q=${encodeURIComponent(query)}` },
  { name: 'BBC Good Food', url: (query: string) => `https://www.bbcgoodfood.com/search?q=${encodeURIComponent(query)}` },
  { name: 'Allrecipes', url: (query: string) => `https://www.allrecipes.com/search?q=${encodeURIComponent(query)}` },
];

function assistantWelcome(subjectId: SubjectId): ChatMessage {
  return {
    id: Date.now(),
    role: 'assistant',
    text: `Ask a practical ${subjects[subjectId].name.toLowerCase()} question. I’ll answer from the curated atlas and show the entries used. If the topic is missing, I’ll say so and point you to a wider search.`,
  };
}

function buildAssistantAnswer(subjectId: SubjectId, question: string) {
  const subject = subjects[subjectId];
  const normalized = question.toLowerCase();
  const ranked = subject.assistantRules
    .map((rule) => ({ ...rule, score: rule.keywords.reduce((score, keyword) => score + (normalized.includes(keyword) ? keyword.length : 0), 0) }))
    .sort((a, b) => b.score - a.score);

  if (ranked[0]?.score > 0) return ranked[0];

  const matches = subject.entries.filter((entry) => {
    const text = `${entry.title} ${entry.category} ${entry.summary} ${entry.keywords.join(' ')}`.toLowerCase();
    return normalized.split(/\s+/).some((word) => word.length > 3 && text.includes(word));
  }).slice(0, 3);

  if (matches.length) {
    return {
      answer: `The closest Atlas entry is “${matches[0].title}.” ${matches[0].summary} Open it for the key decisions and related topics.`,
      sources: matches.map((entry) => entry.title),
    };
  }

  return {
    answer: `That is not covered by the curated ${subject.name} Atlas yet. Try naming the specific symptom, tool, or result you want—or use the wider web-search link below. I won’t invent a source when the library does not have one.`,
    sources: [] as string[],
  };
}

function stripMarkup(value = '') {
  return value
    .replace(/<[^>]*>/g, '')
    .replace(/&quot;/g, '”')
    .replace(/&#039;/g, '’')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchRecipeArchives(query: string): Promise<{ recipes: RecipeResult[]; books: RecipeResult[] }> {
  const safeQuery = query.replace(/["':()[\]{}]/g, ' ').replace(/\s+/g, ' ').trim();
  const wikiParams = new URLSearchParams({
    action: 'query', list: 'search', srsearch: `${safeQuery} incategory:Recipes`, srnamespace: '102', srlimit: '8', format: 'json', origin: '*',
  });
  const archiveParams = new URLSearchParams({
    q: `mediatype:texts AND (${safeQuery}) AND (subject:cooking OR subject:cookery OR title:cookbook)`, rows: '6', page: '1', output: 'json',
  });
  ['identifier', 'title', 'creator', 'year'].forEach((field) => archiveParams.append('fl[]', field));

  const [wikiResponse, archiveResponse] = await Promise.allSettled([
    fetch(`https://en.wikibooks.org/w/api.php?${wikiParams.toString()}`),
    fetch(`https://archive.org/advancedsearch.php?${archiveParams.toString()}`),
  ]);

  let recipes: RecipeResult[] = [];
  let books: RecipeResult[] = [];

  if (wikiResponse.status === 'fulfilled' && wikiResponse.value.ok) {
    const wikiData = await wikiResponse.value.json() as { query?: { search?: { title: string; snippet?: string; wordcount?: number }[] } };
    recipes = (wikiData.query?.search ?? []).map((item) => ({
      source: 'Wikibooks',
      title: item.title.replace(/^Cookbook:/, ''),
      description: stripMarkup(item.snippet) || 'Open the community-maintained recipe and preparation notes.',
      url: `https://en.wikibooks.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`,
      meta: `${item.wordcount?.toLocaleString() ?? '—'} words · open cookbook`,
    }));
  }

  if (archiveResponse.status === 'fulfilled' && archiveResponse.value.ok) {
    const archiveData = await archiveResponse.value.json() as { response?: { docs?: { title?: string; identifier: string; creator?: string | string[]; year?: string | number }[] } };
    books = (archiveData.response?.docs ?? []).map((item) => {
      const creator = Array.isArray(item.creator) ? item.creator[0] : item.creator;
      return {
        source: 'Internet Archive' as const,
        title: item.title || 'Untitled cookbook',
        description: creator ? `By ${creator}` : 'Digitized cookbook or food-history text.',
        url: `https://archive.org/details/${encodeURIComponent(item.identifier)}`,
        meta: `${item.year ?? 'Date unknown'} · digitized text`,
      };
    });
  }

  if (!recipes.length && !books.length && wikiResponse.status === 'rejected' && archiveResponse.status === 'rejected') {
    throw new Error('Both archive searches were unavailable.');
  }

  return { recipes, books };
}

export default function Home() {
  const [subjectId, setSubjectId] = useState<SubjectId>('cooking');
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedTitle, setSelectedTitle] = useState(subjects.cooking.entries[0].title);
  const [saved, setSaved] = useState<string[]>([]);
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [activeDiagnosis, setActiveDiagnosis] = useState(0);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [assistantInput, setAssistantInput] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([assistantWelcome('cooking')]);
  const [recipeQuery, setRecipeQuery] = useState('pasta');
  const [lastRecipeQuery, setLastRecipeQuery] = useState('pasta');
  const [recipeResults, setRecipeResults] = useState<RecipeResult[]>([]);
  const [archiveResults, setArchiveResults] = useState<RecipeResult[]>([]);
  const [recipeStatus, setRecipeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [dayIndex, setDayIndex] = useState(0);
  const [dailyOffset, setDailyOffset] = useState(0);
  const searchRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const defaultRecipeLoaded = useRef(false);

  const subject = subjects[subjectId];
  const categories = ['All', ...subject.categories];
  const selectedEntry = subject.entries.find((entry) => entry.title === selectedTitle) ?? subject.entries[0];
  const completedCount = subject.journey.filter((step) => completedSteps.includes(step.id)).length;
  const progressValue = Math.round((completedCount / subject.journey.length) * 100);
  const nextStep = subject.journey.find((step) => !completedSteps.includes(step.id)) ?? subject.journey[subject.journey.length - 1];
  const discoveryList = dailyDiscoveries[subjectId];
  const dailyDiscovery = discoveryList[(dayIndex + dailyOffset) % discoveryList.length];
  const guideArticle = createGuideArticle(subjectId, selectedEntry);

  const counts = useMemo(() => Object.fromEntries(categories.map((category) => [
    category,
    category === 'All' ? subject.entries.length : subject.entries.filter((entry) => entry.category === category).length,
  ])), [subject, categories.join('|')]);

  useEffect(() => {
    document.documentElement.dataset.subject = subjectId;
  }, [subjectId]);

  const filteredEntries = useMemo(() => {
    const term = query.trim().toLowerCase();
    return subject.entries.filter((entry) => {
      const matchesCategory = activeCategory === 'All' || entry.category === activeCategory;
      const haystack = `${entry.title} ${entry.category} ${entry.kind} ${entry.summary} ${entry.points.join(' ')} ${entry.keywords.join(' ')}`.toLowerCase();
      return matchesCategory && (!term || haystack.includes(term));
    });
  }, [subject, activeCategory, query]);

  useEffect(() => {
    const stored = window.localStorage.getItem(`making-atlas-progress-${subjectId}`);
    setCompletedSteps(stored ? JSON.parse(stored) : []);
  }, [subjectId]);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (event.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, assistantOpen]);

  useEffect(() => { setDayIndex(Math.floor(Date.now() / 86_400_000)); }, []);

  useEffect(() => {
    if (subjectId === 'cooking' && !defaultRecipeLoaded.current) {
      defaultRecipeLoaded.current = true;
      void runRecipeSearch('pasta');
    }
  }, [subjectId]);

  function changeSubject(nextId: SubjectId) {
    const next = subjects[nextId];
    setSubjectId(nextId);
    setActiveCategory('All');
    setQuery('');
    setSelectedTitle(next.entries[0].title);
    setActiveDiagnosis(0);
    setMessages([assistantWelcome(nextId)]);
    setLastQuestion('');
    setDailyOffset(0);
  }

  function toggleJourneyStep(stepId: string) {
    setCompletedSteps((current) => {
      const next = current.includes(stepId) ? current.filter((id) => id !== stepId) : [...current, stepId];
      window.localStorage.setItem(`making-atlas-progress-${subjectId}`, JSON.stringify(next));
      return next;
    });
  }

  function toggleSaved(title: string) {
    const key = `${subjectId}:${title}`;
    setSaved((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key]);
  }

  function openEntry(title: string) {
    setSelectedTitle(title);
    setGuideOpen(true);
  }

  function filterFor(term: string) {
    setActiveCategory('All');
    setQuery(term);
    requestAnimationFrame(() => document.querySelector('#library')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  function askAtlas(question: string) {
    const clean = question.trim();
    if (!clean) return;
    const result = buildAssistantAnswer(subjectId, clean);
    const id = Date.now();
    setMessages((current) => [...current, { id, role: 'user', text: clean }, { id: id + 1, role: 'assistant', text: result.answer, sources: result.sources }]);
    setLastQuestion(clean);
    setAssistantInput('');
  }

  async function runRecipeSearch(override?: string) {
    const clean = (override ?? recipeQuery).trim();
    if (!clean) return;
    setRecipeStatus('loading');
    setLastRecipeQuery(clean);
    try {
      const result = await fetchRecipeArchives(clean);
      setRecipeResults(result.recipes);
      setArchiveResults(result.books);
      setRecipeStatus('success');
    } catch {
      setRecipeResults([]);
      setArchiveResults([]);
      setRecipeStatus('error');
    }
  }

  function webSearchUrl(question: string) {
    const topic = subjectId === 'cooking' ? `${question} cooking` : `${question} ${subject.name.toLowerCase()} tutorial`;
    return `https://www.google.com/search?q=${encodeURIComponent(topic)}`;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex min-h-14 max-w-[1320px] items-center gap-4 px-4 sm:px-6">
          <a href="#main-content" className="flex shrink-0 items-center gap-2.5" aria-label="Making Atlas home">
            <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><Compass className="size-4" aria-hidden="true" /></span>
            <span className="font-semibold tracking-[-0.02em]" translate="no">Making Atlas</span>
          </a>
          <nav aria-label="Choose a subject" className="scrollbar-none flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-2">
            {subjectOrder.map((id) => {
              const Icon = subjectIcons[id];
              return <button key={id} type="button" onClick={() => changeSubject(id)} aria-pressed={subjectId === id} className={`subject-tab ${subjectId === id ? 'subject-tab-active' : ''}`}><Icon className="size-4" aria-hidden="true" />{subjects[id].name}</button>;
            })}
          </nav>
          <button type="button" onClick={() => setAssistantOpen(true)} className="ask-nav-button"><MessageCircle className="size-4" aria-hidden="true" /><span className="hidden sm:inline">Ask Atlas</span></button>
          <span className="hidden items-center gap-1.5 text-sm text-muted-foreground xl:flex"><Bookmark className="size-4" aria-hidden="true" />{saved.length}</span>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl"><div className="flex flex-wrap items-center gap-x-3 gap-y-1"><p className="text-sm font-medium text-primary">{subject.eyebrow}</p><span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><span className="size-2 rounded-full bg-accent ring-1 ring-foreground/10" aria-hidden="true" />{paletteLabels[subjectId]}</span></div><h1 className="mt-1 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{subject.name} Atlas</h1><p className="mt-2 text-[15px] leading-6 text-muted-foreground">{subject.description}</p></div>
          <div className="min-w-[230px] border-l-2 border-primary pl-3"><p className="text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground">Your next module</p><p className="mt-1 text-sm font-semibold">{nextStep.title}</p><p className="mt-0.5 text-xs text-muted-foreground">Self-paced · complete when ready</p></div>
        </div>

        <form onSubmit={(event) => event.preventDefault()} role="search" className="search-shell mt-5">
          <label htmlFor="atlas-search" className="sr-only">Search the {subject.name} Atlas</label><Search className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input ref={searchRef} id="atlas-search" name="atlas-search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0" placeholder={`Search ${subject.name.toLowerCase()} skills, projects, problems, or terms…`} />
          {query && <button type="button" onClick={() => setQuery('')} className="text-xs font-medium text-muted-foreground hover:text-foreground">Clear</button>}<kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">/</kbd>
        </form>

        <div className="mt-6 grid min-w-0 gap-6 lg:grid-cols-[180px_minmax(0,1fr)_280px]">
          <aside className="nav-rail min-w-0 lg:sticky lg:top-20 lg:self-start" aria-label={`${subject.name} navigation`}>
            <h2 className="section-label">Browse library</h2>
            <nav className="scrollbar-none mt-2 flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-0.5">
              {categories.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`browse-link ${activeCategory === category ? 'browse-link-active' : ''}`}><span>{category}</span><span className="tabular-nums text-xs text-muted-foreground">{counts[category]}</span></button>)}
            </nav>
            <div className="mt-6 hidden border-t border-border pt-5 lg:block">
              <h2 className="section-label">Your progress</h2>
              <Progress value={progressValue} className="mt-3"><ProgressLabel>{completedCount} of {subject.journey.length} modules</ProgressLabel><ProgressValue>{progressValue}%</ProgressValue></Progress>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">Progress is saved on this device.</p>
              <a href="#journey" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Open journey <ArrowRight className="size-3.5" /></a>
            </div>
          </aside>

          <div className="min-w-0">
            <section className="start-panel">
              <div><p className="section-label text-primary">Recommended start</p><h2 className="mt-1 text-xl font-semibold tracking-[-0.02em]">{subject.startTitle}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{subject.startNote}</p></div>
              <Button size="sm" onClick={() => openEntry(subject.entries[0].title)}>Open first guide <ArrowRight className="size-3.5" /></Button>
            </section>

            <section className="daily-card mt-4" aria-labelledby="daily-discovery-title">
              <figure className="daily-visual"><img src={dailyImages[subjectId].src} alt={dailyImages[subjectId].alt} /><figcaption>{subject.name} field study</figcaption></figure>
              <div className="daily-copy">
                <div className="flex items-center gap-2 text-primary"><Sparkles className="size-4" aria-hidden="true" /><p className="section-label text-primary">Today in the Atlas · {dailyDiscovery.label}</p></div>
                <h2 id="daily-discovery-title" className="mt-2 text-xl font-semibold">{dailyDiscovery.title}</h2>
                <div className="mt-3"><p className="section-label">Why it matters</p><p className="mt-1 text-[15px] leading-6 text-muted-foreground">{dailyDiscovery.fact}</p></div>
                <div className="daily-prompt"><p className="section-label text-primary">Practice prompt</p><p className="mt-1 text-sm leading-5">{dailyDiscovery.prompt.replace(/^Try this:\s*/i, '')}</p></div>
                <div className="mt-4 flex flex-wrap gap-2"><Button size="sm" onClick={() => openEntry(dailyDiscovery.entry)}>Open related lesson <ArrowRight className="size-3.5" /></Button><Button variant="ghost" size="sm" onClick={() => setDailyOffset((current) => current + 1)}><RefreshCw className="size-3.5" /> Show another</Button></div>
              </div>
            </section>

            <section id="journey" className="section-shell section-shell-course mt-7 scroll-mt-20">
              <div className="section-heading flex flex-wrap items-end justify-between gap-3">
                <div><div className="flex items-center gap-2"><GraduationCap className="size-4 text-primary" /><p className="section-label">Guided course</p></div><h2 className="mt-1 text-xl font-semibold">{subject.name} curriculum</h2><p className="mt-1 text-sm text-muted-foreground">Six self-paced modules from first principles to independent, advanced work.</p></div>
                <div className="min-w-[190px]"><Progress value={progressValue}><ProgressLabel>Modules complete</ProgressLabel><ProgressValue>{completedCount}/{subject.journey.length}</ProgressValue></Progress></div>
              </div>
              <Accordion key={subjectId} defaultValue={[nextStep.id]} className="course-accordion">
                {subject.journey.map((step, index) => {
                  const complete = completedSteps.includes(step.id);
                  const current = step.id === nextStep.id;
                  const lessons = courseLessons(subjectId, index);
                  return <AccordionItem key={step.id} value={step.id} className={`course-module ${complete ? 'journey-step-complete' : ''}`}>
                    <div className="flex items-start gap-2">
                      <button type="button" onClick={() => toggleJourneyStep(step.id)} aria-pressed={complete} aria-label={`${complete ? 'Mark incomplete' : 'Mark complete'}: ${step.title}`} className="journey-check">{complete ? <CheckCircle2 className="size-5" /> : <Circle className="size-5" />}</button>
                      <AccordionTrigger className="min-w-0 py-3 hover:no-underline">
                        <span className="min-w-0 flex-1 pr-3"><span className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="text-xs font-semibold text-primary">Module {index + 1}</span><span className="text-base font-semibold text-foreground">{step.title}</span>{current && <span className="current-badge">Next</span>}</span><span className="mt-1 block text-sm font-normal leading-5 text-muted-foreground">{step.objective}</span><span className="mt-1 block text-xs font-normal text-muted-foreground">{lessons.length} lessons · self-paced</span></span>
                      </AccordionTrigger>
                    </div>
                    <AccordionContent className="course-content">
                      <div className="focus-strip" aria-label="Module subsections">{courseFocuses[subjectId][index].map((focus) => <span key={focus}>{focus}</span>)}</div>
                      <div className="course-lessons">
                        <div className="course-lessons-head"><span>Ordered lessons</span><span>{lessons.length} topics</span></div>
                        {lessons.map((entry, lessonIndex) => <button key={entry.title} type="button" onClick={() => openEntry(entry.title)} className="course-lesson"><span className="lesson-index">{index + 1}.{lessonIndex + 1}</span><span className="min-w-0 flex-1"><strong>{entry.title}</strong><small>{entry.summary}</small></span><span className="lesson-meta">{entry.time}<ChevronRight className="size-3" /></span></button>)}
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2"><p className="journey-note"><strong>Module assignment:</strong> {step.project}</p><p className="journey-note"><strong>Ready to advance when:</strong> {step.checkpoint}</p></div>
                    </AccordionContent>
                  </AccordionItem>;
                })}
              </Accordion>
            </section>

            {subjectId === 'cooking' && <section className="archive-panel mt-8" aria-labelledby="recipe-discovery-title">
              <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-primary"><Globe2 className="size-4" /><p className="section-label text-primary">Live external search</p></div><h2 id="recipe-discovery-title" className="mt-1 text-xl font-semibold">Recipe discovery</h2><p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">Search thousands of community recipes and digitized cookbooks. Results open at the original source.</p></div><span className="source-status"><span className="size-1.5 rounded-full bg-emerald-600" /> 2 live archives</span></div>
              <form onSubmit={(event: FormEvent) => { event.preventDefault(); void runRecipeSearch(); }} className="mt-4 flex gap-2">
                <label htmlFor="recipe-search" className="sr-only">Search recipe archives</label><Input id="recipe-search" name="recipe-search" autoComplete="off" value={recipeQuery} onChange={(event) => setRecipeQuery(event.target.value)} placeholder="Try pasta, chickpeas, apple cake…" />
                <Button type="submit" disabled={!recipeQuery.trim() || recipeStatus === 'loading'}>{recipeStatus === 'loading' ? <Loader2 className="size-4 animate-spin" /> : <Search className="size-4" />} Search</Button>
              </form>

              <div className="mt-4" aria-live="polite">
                {recipeStatus === 'loading' && <div className="archive-state"><Loader2 className="size-5 animate-spin text-primary" /><span>Searching Wikibooks and the Internet Archive…</span></div>}
                {recipeStatus === 'error' && <div className="archive-state"><CircleHelp className="size-5 text-primary" /><span>The live archives could not be reached. Use one of the broader searches below.</span></div>}
                {recipeStatus === 'success' && <>
                  <div className="flex items-center justify-between"><h3 className="text-sm font-semibold">Results for “{lastRecipeQuery}”</h3><span className="text-xs text-muted-foreground">{recipeResults.length + archiveResults.length} found</span></div>
                  <div className="mt-2 grid gap-3 md:grid-cols-2">
                    <ResultGroup title="Open recipes" icon={<BookOpen className="size-4" />} results={recipeResults} empty="No matching Wikibooks recipes." />
                    <ResultGroup title="Historical cookbooks" icon={<Archive className="size-4" />} results={archiveResults} empty="No matching digitized cookbooks." />
                  </div>
                </>}
              </div>

              <div className="mt-4 border-t border-border pt-3"><p className="text-xs font-semibold uppercase tracking-[.08em] text-muted-foreground">Search the wider web</p><div className="mt-2 flex flex-wrap gap-1.5">{broadSearchTargets.map((target) => <a key={target.name} href={target.url(lastRecipeQuery)} target="_blank" rel="noreferrer" className="web-source-link">{target.name}<ExternalLink className="size-3" /></a>)}</div></div>
            </section>}

            <section id="library" className="section-shell section-shell-library mt-8 scroll-mt-20">
              <div className="section-heading flex items-end justify-between"><div><p className="section-label">Curated reference</p><h2 className="mt-1 text-xl font-semibold">{query ? `Results for “${query}”` : activeCategory === 'All' ? `${subject.name} library` : activeCategory}</h2></div><div className="text-right"><span className="text-xs text-muted-foreground">{filteredEntries.length} {filteredEntries.length === 1 ? 'entry' : 'entries'}</span><button type="button" onClick={() => { setQuery(''); setActiveCategory('All'); }} className="ml-3 text-xs font-medium text-primary hover:underline">Reset</button></div></div>
              <div className="library-list" aria-live="polite">
                {filteredEntries.length ? filteredEntries.map((entry) => {
                  const key = `${subjectId}:${entry.title}`;
                  const isSaved = saved.includes(key);
                  return <article key={entry.title} className={`atlas-row group ${selectedEntry.title === entry.title ? 'atlas-row-selected' : ''}`}>
                    <button type="button" onClick={() => openEntry(entry.title)} className="min-w-0 flex-1 text-left"><span className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground"><span className="font-semibold text-primary">{entry.kind}</span><span>·</span><span>{entry.level}</span><span>·</span><span>{entry.time}</span></span><span className="mt-1 block text-[15px] font-semibold group-hover:text-primary">{entry.title}</span><span className="mt-1 block text-sm leading-5 text-muted-foreground">{entry.summary}</span></button>
                    <button type="button" onClick={() => toggleSaved(entry.title)} className="icon-button" aria-label={`${isSaved ? 'Remove' : 'Save'} ${entry.title}`}>{isSaved ? <BookmarkCheck className="size-4 text-primary" /> : <Bookmark className="size-4" />}</button>
                    <button type="button" onClick={() => openEntry(entry.title)} className="icon-button" aria-label={`Open ${entry.title}`}><ArrowRight className="size-4" /></button>
                  </article>;
                }) : <div className="py-10 text-center"><Search className="mx-auto size-5 text-muted-foreground" /><h3 className="mt-2 text-sm font-semibold">No Atlas matches</h3><p className="mt-1 text-sm text-muted-foreground">Try a shorter term or ask Atlas.</p></div>}
              </div>
            </section>

          </div>

          <aside className="support-rail min-w-0 space-y-5 lg:sticky lg:top-20 lg:self-start">
            <section className="ask-atlas-card"><div className="flex items-center gap-2"><Sparkles className="size-4 text-primary" /><p className="section-label text-primary">Question desk</p></div><h2 className="mt-2 text-lg font-semibold">Ask {subject.name} Atlas</h2><p className="mt-1 text-sm leading-5 text-muted-foreground">Get a concise answer grounded in the current library.</p><Button className="mt-3 w-full" onClick={() => setAssistantOpen(true)}><MessageCircle className="size-4" /> Ask a question</Button><div className="mt-3 space-y-1.5 border-t border-border pt-3">{subject.suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => { setAssistantOpen(true); askAtlas(suggestion); }} className="ask-suggestion">{suggestion}<ChevronRight className="size-3 shrink-0" /></button>)}</div></section>

            <section className="rail-card rail-card-diagnosis"><div className="rail-card-title flex items-center gap-2"><CircleHelp className="size-4 text-primary" /><h2 className="text-base font-semibold">Quick diagnosis</h2></div><div className="mt-3 flex flex-wrap gap-1.5">{subject.diagnoses.map((item, index) => <button key={item.label} type="button" onClick={() => setActiveDiagnosis(index)} aria-pressed={activeDiagnosis === index} className={`problem-chip ${activeDiagnosis === index ? 'problem-chip-active' : ''}`}>{item.label}</button>)}</div><p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-5 text-muted-foreground" aria-live="polite">{subject.diagnoses[activeDiagnosis].answer}</p><button type="button" onClick={() => openEntry(subject.diagnoses[activeDiagnosis].entry)} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">Open explanation <ArrowRight className="size-3.5" /></button></section>

            <section className="rail-card rail-card-toolkit"><div className="rail-card-title flex items-center gap-2"><Library className="size-4 text-primary" /><h2 className="text-base font-semibold">Working toolkit</h2></div><div className="mt-3 divide-y divide-border">{subject.tools.map((tool) => <div key={tool.label} className="py-2 first:pt-0 last:pb-0"><p className="text-sm font-semibold">{tool.label}</p><p className="mt-0.5 text-xs leading-5 text-muted-foreground">{tool.detail}</p></div>)}</div></section>

            <section className="rail-card rail-card-sources"><div className="rail-card-title flex items-center gap-2"><Globe2 className="size-4 text-primary" /><h2 className="text-base font-semibold">Trusted starting points</h2></div><div className="mt-3 space-y-1">{subject.sources.map((source) => <a key={source.label} href={source.url} target="_blank" rel="noreferrer" className="source-row"><span><strong>{source.label}</strong><small>{source.note}</small></span><ExternalLink className="size-3.5 shrink-0" /></a>)}</div></section>
          </aside>
        </div>
      </main>

      <Sheet open={guideOpen} onOpenChange={setGuideOpen}>
        <SheetContent className="guide-sheet w-full gap-0 border-l-border p-0 sm:max-w-[900px]">
          <SheetHeader className="guide-header shrink-0 border-b border-border px-5 py-4 sm:px-8 sm:py-6">
            <div className="flex flex-wrap items-center gap-2 pr-10 text-xs font-semibold text-primary"><BookOpen className="size-4" /><span>{subject.name} guide</span><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{selectedEntry.category}</span><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{selectedEntry.time}</span></div>
            <SheetTitle className="mt-2 max-w-3xl text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{selectedEntry.title}</SheetTitle>
            <SheetDescription className="mt-2 max-w-3xl text-base leading-7">{selectedEntry.summary}</SheetDescription>
          </SheetHeader>

          <div className="guide-scroll flex-1 overflow-y-auto">
            <article className="guide-article mx-auto max-w-[820px] px-5 py-6 sm:px-8 sm:py-8">
              <div className="guide-intro">
                <p className="section-label text-primary">Core idea</p>
                <p className="mt-2 text-base leading-7">{guideArticle.coreIdea}</p>
              </div>

              <section className="guide-section" aria-labelledby="guide-walkthrough">
                <div className="guide-section-heading"><span className="guide-section-number">01</span><div><p className="section-label">Walkthrough</p><h2 id="guide-walkthrough">Learn the process</h2></div></div>
                <ol className="guide-steps">
                  {guideArticle.steps.map((step, index) => <li key={step.title} className="guide-step"><span className="guide-step-number">{index + 1}</span><div><h3>{step.title}</h3><p>{step.explanation}</p></div></li>)}
                </ol>
              </section>

              <div className="guide-split">
                <section className="guide-callout guide-callout-positive" aria-labelledby="guide-cues"><p className="section-label text-primary">What good looks like</p><h2 id="guide-cues" className="sr-only">What good looks like</h2><ul>{guideArticle.cues.map((cue) => <li key={cue}><CheckCircle2 className="size-4" />{cue}</li>)}</ul></section>
                <section className="guide-callout" aria-labelledby="guide-mistakes"><p className="section-label">Common mistakes</p><h2 id="guide-mistakes" className="sr-only">Common mistakes</h2><ul>{guideArticle.mistakes.map((mistake) => <li key={mistake}><CircleHelp className="size-4" />{mistake}</li>)}</ul></section>
              </div>

              <section className="guide-section" aria-labelledby="guide-practice">
                <div className="guide-section-heading"><span className="guide-section-number">02</span><div><p className="section-label">Guided practice</p><h2 id="guide-practice">Try it deliberately</h2></div></div>
                <div className="guide-practice"><p>{practiceBrief(subjectId, selectedEntry)}</p><div><p className="section-label text-primary">Before you begin</p><ul>{guideArticle.checklist.map((item) => <li key={item}><span className="detail-number">✓</span>{item}</li>)}</ul></div></div>
              </section>

              <section className="guide-section" aria-labelledby="guide-video">
                <div className="guide-section-heading"><span className="guide-section-number">03</span><div><p className="section-label">Watch</p><h2 id="guide-video">Short visual lesson</h2></div></div>
                {guideArticle.video ? <div className="video-lesson"><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${guideArticle.video.id}`} title={`${guideArticle.video.title} by ${guideArticle.video.channel}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="video-meta"><div><p className="font-semibold">{guideArticle.video.title}</p><p className="mt-1 text-sm text-muted-foreground">{guideArticle.video.channel} · {guideArticle.video.duration}</p></div><a href={`https://www.youtube.com/watch?v=${guideArticle.video.id}`} target="_blank" rel="noreferrer" className="web-source-link shrink-0"><PlayCircle className="size-3.5" /> YouTube</a></div></div> : <div className="guide-video-fallback"><p>There is no single general video that represents this topic responsibly. Use the focused search below and prefer teachers with direct experience in the cuisine or practice.</p></div>}
                <a href={guideArticle.videoSearchUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Find more videos on this exact topic <ExternalLink className="size-3.5" /></a>
              </section>

              <section className="guide-section" aria-labelledby="guide-review">
                <div className="guide-section-heading"><span className="guide-section-number">04</span><div><p className="section-label">Review</p><h2 id="guide-review">Check your understanding</h2></div></div>
                <ol className="guide-review">{reviewQuestions(selectedEntry).map((question, index) => <li key={question}><span>{index + 1}</span><p>{question}</p></li>)}</ol>
              </section>

              <section className="guide-related" aria-labelledby="guide-related"><div><p className="section-label text-primary">Continue learning</p><h2 id="guide-related" className="mt-1 text-lg font-semibold">Related guides</h2></div><div>{selectedEntry.related.map((title) => <button key={title} type="button" onClick={() => openEntry(title)} className="related-guide-button"><span>{title}</span><ChevronRight className="size-4" /></button>)}</div></section>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5"><Button onClick={() => { setGuideOpen(false); setAssistantOpen(true); askAtlas(`What should I know about ${selectedEntry.title}?`); }}><MessageCircle className="size-4" /> Ask about this guide</Button><Button variant="outline" onClick={() => setGuideOpen(false)}>Back to the library</Button></div>
            </article>
          </div>
        </SheetContent>
      </Sheet>

      <Sheet open={assistantOpen} onOpenChange={setAssistantOpen}>
        <SheetContent className="w-full gap-0 border-l-border p-0 sm:max-w-[520px]">
          <SheetHeader className="border-b border-border px-5 py-4"><div className="flex items-center gap-2 text-primary"><Sparkles className="size-4" /><span className="section-label text-primary">{subject.name} question desk</span></div><SheetTitle className="mt-1 text-xl">Ask Atlas</SheetTitle><SheetDescription>Curated guidance with visible source entries.</SheetDescription></SheetHeader>
          <div className="chat-scroll flex-1 overflow-y-auto px-5 py-4" aria-live="polite" aria-label="Conversation with Ask Atlas"><div className="space-y-4">{messages.map((message) => <div key={message.id} className={`chat-message ${message.role === 'user' ? 'chat-message-user' : 'chat-message-assistant'}`}><p className="chat-role">{message.role === 'user' ? 'You' : 'Atlas'}</p><p className="mt-1 whitespace-pre-line text-sm leading-6">{message.text}</p>{message.role === 'assistant' && message.sources && message.sources.length > 0 && <div className="mt-3 border-t border-current/10 pt-2"><p className="text-[10px] font-semibold uppercase tracking-[.08em] opacity-60">From the Atlas</p><div className="mt-1.5 flex flex-wrap gap-1.5">{message.sources.map((source) => <button key={source} type="button" onClick={() => { setAssistantOpen(false); openEntry(source); }} className="source-pill"><BookOpen className="size-3" />{source}</button>)}</div></div>}</div>)}<div ref={chatEndRef} /></div></div>
          <div className="border-t border-border bg-card px-5 py-4"><div className="scrollbar-none mb-3 flex gap-1.5 overflow-x-auto">{subject.suggestions.map((prompt) => <button key={prompt} type="button" onClick={() => askAtlas(prompt)} className="problem-chip shrink-0 bg-background">{prompt}</button>)}</div><form onSubmit={(event) => { event.preventDefault(); askAtlas(assistantInput); }} className="flex items-end gap-2"><label htmlFor="atlas-question" className="sr-only">Ask Atlas a question</label><textarea id="atlas-question" name="atlas-question" autoComplete="off" rows={2} value={assistantInput} onChange={(event) => setAssistantInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); askAtlas(assistantInput); } }} placeholder={`Ask a ${subject.name.toLowerCase()} question…`} className="assistant-input" /><Button type="submit" size="icon" disabled={!assistantInput.trim()} aria-label="Send question"><Send className="size-4" /></Button></form><div className="mt-2 flex min-h-6 items-center justify-between gap-3 text-[11px] text-muted-foreground"><button type="button" onClick={() => { setMessages([assistantWelcome(subjectId)]); setLastQuestion(''); }} className="hover:text-foreground">Clear conversation</button>{lastQuestion && <a href={webSearchUrl(lastQuestion)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-foreground">Search the web <ExternalLink className="size-3" /></a>}</div></div>
        </SheetContent>
      </Sheet>

      <footer className="mt-8 border-t border-border"><div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6"><p>Making Atlas — learn the craft through clear steps and deliberate practice.</p><p>Live recipe results remain at their original Wikibooks and Internet Archive sources.</p></div></footer>
    </>
  );
}

function ResultGroup({ title, icon, results, empty }: { title: string; icon: React.ReactNode; results: RecipeResult[]; empty: string }) {
  return <div className="result-group"><div className="flex items-center gap-2 border-b border-border pb-2 text-sm font-semibold text-primary">{icon}{title}<span className="ml-auto text-xs font-normal text-muted-foreground">{results.length}</span></div><div className="divide-y divide-border">{results.length ? results.map((result) => <a key={`${result.source}:${result.url}`} href={result.url} target="_blank" rel="noreferrer" className="recipe-result"><span className="min-w-0"><strong>{result.title}</strong><small>{result.description}</small><em>{result.meta}</em></span><ExternalLink className="size-3.5 shrink-0 text-muted-foreground" /></a>) : <p className="py-4 text-sm text-muted-foreground">{empty}</p>}</div></div>;
}
