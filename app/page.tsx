'use client';

import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calculator,
  Camera,
  Check,
  ChefHat,
  ChevronRight,
  CircleHelp,
  Clock3,
  Flame,
  Leaf,
  Minus,
  PencilLine,
  Plus,
  Scale,
  Search,
  Shuffle,
  Thermometer,
  Timer,
  Utensils,
  Video,
  Wrench,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type TaskId = 'learn' | 'recipes' | 'fix' | 'tools';

const tasks = [
  { id: 'learn' as TaskId, label: 'Learn the basics', icon: BookOpen },
  { id: 'recipes' as TaskId, label: 'Find a recipe', icon: Utensils },
  { id: 'fix' as TaskId, label: 'Fix a problem', icon: Wrench },
  { id: 'tools' as TaskId, label: 'Use a tool', icon: Calculator },
];

const taskDetails: Record<TaskId, { eyebrow: string; title: string; description: string; steps: string[]; category: string }> = {
  learn: {
    eyebrow: 'Recommended start',
    title: 'Build confidence with heat, salt, and timing.',
    description: 'These 3 skills explain most everyday cooking. Start here before collecting more recipes.',
    steps: ['Heat control', 'Seasoning', 'Meal timing'],
    category: 'Basics',
  },
  recipes: {
    eyebrow: 'Recipe finder',
    title: 'Choose by ingredient, time, or technique.',
    description: 'Recipes include substitutions, doneness cues, and the reason behind each important step.',
    steps: ['Add ingredients', 'Set your time', 'Choose a method'],
    category: 'Recipes',
  },
  fix: {
    eyebrow: 'Troubleshooting',
    title: 'Start with what you can see or taste.',
    description: 'Name the symptom, check the likely cause, then make one adjustment at a time.',
    steps: ['Describe it', 'Check the cause', 'Apply one fix'],
    category: 'Troubleshooting',
  },
  tools: {
    eyebrow: 'Quick tools',
    title: 'Handle the math and timing quickly.',
    description: 'Scale recipes, convert units, run timers, and compare substitutions without leaving the page.',
    steps: ['Recipe scaler', 'Converter', 'Timers'],
    category: 'All',
  },
};

const categories = [
  { name: 'All', count: 118 },
  { name: 'Basics', count: 18 },
  { name: 'Techniques', count: 34 },
  { name: 'Ingredients', count: 27 },
  { name: 'Recipes', count: 24 },
  { name: 'Troubleshooting', count: 15 },
];

const entries = [
  { title: 'Control heat without guessing', type: 'Basics', kind: 'Guide', level: 'Beginner', time: '10 min', summary: 'Read the pan, prevent burning, and get better browning.', featured: true },
  { title: 'Season as you cook', type: 'Basics', kind: 'Field note', level: 'Beginner', time: '6 min', summary: 'Build flavor gradually instead of correcting everything at the end.' },
  { title: 'Knife grip and 5 essential cuts', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '14 min', summary: 'A safer grip, consistent pieces, and less wasted movement.' },
  { title: 'Roast vegetables with crisp edges', type: 'Techniques', kind: 'Technique', level: 'Beginner', time: '12 min', summary: 'Control moisture, spacing, oil, and oven temperature.' },
  { title: 'Lentils: types, ratios, and uses', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '7 min', summary: 'Choose the right lentil and cook it to the texture you want.' },
  { title: 'Eggs: 8 methods compared', type: 'Ingredients', kind: 'Ingredient', level: 'Reference', time: '9 min', summary: 'Temperature and timing for soft, firm, creamy, or crisp results.' },
  { title: 'Braised lentils with greens', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '45 min', summary: 'A flexible one-pot dinner with clear substitutions.' },
  { title: 'Crisp roasted vegetables and grains', type: 'Recipes', kind: 'Recipe', level: 'Beginner', time: '40 min', summary: 'A reliable template for using vegetables you already have.' },
  { title: 'Why a sauce turns watery', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '4 min', summary: 'Identify excess moisture, weak reduction, or poor thickening.' },
  { title: 'Rescue an oversalted dish', type: 'Troubleshooting', kind: 'Fix', level: 'Quick answer', time: '3 min', summary: 'Dilute strategically, then restore body and contrast.' },
];

const coreSkills = [
  { name: 'Heat', note: 'Sear, roast, simmer, steam', icon: Flame },
  { name: 'Seasoning', note: 'Salt, acid, sweetness, spice', icon: Leaf },
  { name: 'Timing', note: 'Sequence a complete meal', icon: Clock3 },
  { name: 'Temperature', note: 'Cook by cues and doneness', icon: Thermometer },
];

const problemData = [
  { label: 'Bland', answer: 'Try a small amount of acid, then retaste before adding more salt.' },
  { label: 'Watery', answer: 'Use a wider pan and simmer uncovered to increase evaporation.' },
  { label: 'Burning', answer: 'Remove the pan from heat first. Transfer unburned food without scraping the bottom.' },
  { label: 'Tough', answer: 'Check the ingredient: lean foods may be overcooked; collagen-rich cuts may need more time.' },
  { label: 'Too salty', answer: 'Dilute with unsalted ingredients or liquid, then rebuild body and acidity.' },
];

const utilityInfo = {
  scaler: { title: 'Recipe scaler', description: 'Adjust a 4-serving lentil recipe.' },
  converter: { title: 'Unit converter', description: '180 °C equals 356 °F.' },
  timer: { title: 'Kitchen timer', description: 'Set a named timer before you start another task.' },
  substitute: { title: 'Substitutions', description: 'Search by function: fat, acid, binder, liquid, or leavener.' },
};

const recipeIngredients = [
  { amount: 200, unit: 'g', name: 'green lentils' },
  { amount: 480, unit: 'ml', name: 'vegetable stock' },
  { amount: 120, unit: 'g', name: 'spinach' },
];

export default function Home() {
  const [activeTask, setActiveTask] = useState<TaskId>('learn');
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [activeProblem, setActiveProblem] = useState(0);
  const [activeUtility, setActiveUtility] = useState<keyof typeof utilityInfo>('scaler');
  const [servings, setServings] = useState(4);

  const filteredEntries = useMemo(() => {
    const term = query.trim().toLowerCase();
    return entries.filter((entry) => {
      const matchesCategory = activeCategory === 'All' || entry.type === activeCategory;
      const matchesQuery = !term || `${entry.title} ${entry.kind} ${entry.summary}`.toLowerCase().includes(term);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const detail = taskDetails[activeTask];
  const utility = utilityInfo[activeUtility];

  function chooseTask(id: TaskId) {
    setActiveTask(id);
    setActiveCategory(taskDetails[id].category);
    setQuery('');
  }

  function submitSearch(event: FormEvent) {
    event.preventDefault();
  }

  function toggleSaved(title: string) {
    setSaved((items) => items.includes(title) ? items.filter((item) => item !== title) : [...items, title]);
  }

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1280px] items-center gap-5 px-4 sm:px-6">
          <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="Making Atlas home">
            <span className="grid size-7 place-items-center rounded-md bg-primary text-primary-foreground"><Leaf className="size-3.5" aria-hidden="true" /></span>
            <span className="font-semibold tracking-[-0.02em]" translate="no">Making Atlas</span>
          </a>
          <nav aria-label="Subjects" className="scrollbar-none flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
            <a href="#main-content" className="subject-tab subject-tab-active"><ChefHat className="size-3.5" aria-hidden="true" /> Cooking</a>
            <span className="subject-tab"><Camera className="size-3.5" aria-hidden="true" /> Photo <small>Soon</small></span>
            <span className="subject-tab"><Video className="size-3.5" aria-hidden="true" /> Video <small>Soon</small></span>
            <span className="subject-tab"><PencilLine className="size-3.5" aria-hidden="true" /> Drawing <small>Soon</small></span>
          </nav>
          <button type="button" className="hidden items-center gap-2 text-sm text-muted-foreground hover:text-foreground sm:flex" aria-label={`Open notebook with ${saved.length} saved items`}><Bookmark className="size-4" aria-hidden="true" /> Notebook {saved.length > 0 && <span className="count-badge">{saved.length}</span>}</button>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-muted-foreground">Encyclopedia / Cooking</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Cooking Atlas</h1>
          </div>
          <p className="max-w-lg text-sm leading-6 text-muted-foreground">Techniques, ingredients, recipes, advice, and troubleshooting in one searchable reference.</p>
        </div>

        <form onSubmit={submitSearch} role="search" className="search-shell">
          <label htmlFor="atlas-search" className="sr-only">Search the Cooking Atlas</label>
          <Search className="size-4.5 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Input id="atlas-search" name="atlas-search" autoComplete="off" value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0" placeholder="Search techniques, ingredients, recipes, or problems…" />
          <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground sm:block">/</kbd>
        </form>

        <section aria-labelledby="task-heading" className="mt-4">
          <h2 id="task-heading" className="sr-only">Choose a task</h2>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {tasks.map((task) => {
              const Icon = task.icon;
              const active = activeTask === task.id;
              return <button key={task.id} type="button" aria-pressed={active} onClick={() => chooseTask(task.id)} className={`task-button ${active ? 'task-button-active' : ''}`}><Icon className="size-4" aria-hidden="true" /><span>{task.label}</span><ChevronRight className="ml-auto size-3.5 opacity-60" aria-hidden="true" /></button>;
            })}
          </div>
        </section>

        <section className="mt-4 grid gap-4 border border-border bg-card p-4 md:grid-cols-[1fr_auto] md:items-center" aria-live="polite">
          <div className="min-w-0">
            <p className="text-xs font-medium text-primary">{detail.eyebrow}</p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-balance">{detail.title}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">{detail.description}</p>
          </div>
          <ol className="flex flex-wrap items-center gap-2 text-xs">
            {detail.steps.map((step, index) => <li key={step} className="flex items-center gap-2"><span className="step-number">{index + 1}</span><span>{step}</span>{index < detail.steps.length - 1 && <ChevronRight className="hidden size-3 text-muted-foreground sm:block" aria-hidden="true" />}</li>)}
          </ol>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[180px_minmax(0,1fr)_260px]">
          <aside aria-label="Browse Cooking Atlas" className="lg:sticky lg:top-20 lg:self-start">
            <h2 className="section-label">Browse</h2>
            <nav className="mt-2 flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-0.5">
              {categories.map((category) => <button key={category.name} type="button" onClick={() => setActiveCategory(category.name)} aria-pressed={activeCategory === category.name} className={`browse-link ${activeCategory === category.name ? 'browse-link-active' : ''}`}><span>{category.name}</span><span className="tabular-nums text-xs text-muted-foreground">{category.count}</span></button>)}
            </nav>
            <div className="mt-6 hidden border-t border-border pt-5 lg:block">
              <h2 className="section-label">Collections</h2>
              <div className="mt-2 space-y-1 text-sm">
                {['Start here', 'Weeknight cooking', 'Cook without recipes', 'Baking basics'].map((item) => <a key={item} href="#content-list" className="block py-1.5 text-muted-foreground hover:text-foreground">{item}</a>)}
              </div>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div><h2 className="text-lg font-semibold">{activeCategory === 'All' ? 'Recommended' : activeCategory}</h2><p className="mt-0.5 text-xs text-muted-foreground">{filteredEntries.length} shown in this prototype</p></div>
              <button type="button" onClick={() => { setActiveCategory('All'); setQuery(''); }} className="text-xs font-medium text-muted-foreground hover:text-foreground">Clear filters</button>
            </div>

            <div id="content-list" className="divide-y divide-border" aria-live="polite">
              {filteredEntries.length > 0 ? filteredEntries.map((entry, index) => {
                const isSaved = saved.includes(entry.title);
                return <article key={entry.title} className="content-row group">
                  {entry.featured && <img src="https://images.unsplash.com/photo-1766431066286-58be7d3a6ac8?auto=format&fit=crop&fm=jpg&q=80&w=480" alt="Cooking ingredients and utensils on a warm kitchen counter" width="480" height="320" fetchPriority="high" className="hidden h-20 w-28 shrink-0 rounded-md object-cover sm:block" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground"><span className="font-medium text-primary">{entry.kind}</span><span aria-hidden="true">·</span><span>{entry.level}</span><span aria-hidden="true">·</span><span>{entry.time}</span></div>
                    <h3 className="mt-1 text-[15px] font-semibold leading-5 group-hover:text-primary">{entry.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted-foreground">{entry.summary}</p>
                  </div>
                  <button type="button" onClick={() => toggleSaved(entry.title)} aria-label={`${isSaved ? 'Remove' : 'Save'} ${entry.title}`} className="icon-button"><span aria-live="polite" className="sr-only">{isSaved ? 'Saved' : 'Not saved'}</span>{isSaved ? <BookmarkCheck className="size-4 text-primary" aria-hidden="true" /> : <Bookmark className="size-4" aria-hidden="true" />}</button>
                  <a href="#quick-tools" aria-label={`Open ${entry.title}`} className="icon-button"><ArrowRight className="size-4" aria-hidden="true" /></a>
                </article>;
              }) : <div className="py-12 text-center"><Search className="mx-auto size-5 text-muted-foreground" aria-hidden="true" /><h3 className="mt-3 text-sm font-semibold">No matches</h3><p className="mt-1 text-sm text-muted-foreground">Try a shorter search or clear the filters.</p></div>}
            </div>

            <section className="mt-8">
              <div className="flex items-center justify-between border-b border-border pb-3"><h2 className="text-lg font-semibold">Core skills</h2><a href="#" className="text-xs font-medium text-primary hover:underline">View learning path</a></div>
              <div className="grid sm:grid-cols-2">
                {coreSkills.map((skill) => { const Icon = skill.icon; return <a key={skill.name} href="#content-list" className="core-skill"><Icon className="size-4 text-primary" aria-hidden="true" /><span><strong className="block text-sm">{skill.name}</strong><small className="mt-0.5 block text-xs text-muted-foreground">{skill.note}</small></span><ChevronRight className="ml-auto size-3.5 text-muted-foreground" aria-hidden="true" /></a>; })}
              </div>
            </section>

            <section className="mt-8 border-t border-border pt-5">
              <div className="grid gap-4 sm:grid-cols-[160px_1fr] sm:items-center">
                <img src="/og.png" alt="Bread, tomatoes, olive oil, a camera, and a sketchbook on a warm worktable" width="1731" height="909" loading="lazy" className="aspect-[4/3] w-full rounded-md object-cover object-[72%_center]" />
                <div><p className="text-xs font-medium text-primary">Featured guide · 18 min</p><h2 className="mt-1 text-xl font-semibold tracking-[-0.02em]">Build flavor in layers</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">A direct guide to salt, fat, acid, aroma, and heat—with 3 short practice recipes.</p><a href="#" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Open guide <ArrowRight className="size-3.5" aria-hidden="true" /></a></div>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
            <section id="quick-tools" className="border border-border bg-card p-4">
              <div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Quick tools</h2><Calculator className="size-4 text-muted-foreground" aria-hidden="true" /></div>
              <div className="mt-3 grid grid-cols-2 gap-1">
                {[
                  { id: 'scaler' as const, label: 'Scale', icon: Scale },
                  { id: 'converter' as const, label: 'Convert', icon: Shuffle },
                  { id: 'timer' as const, label: 'Timer', icon: Timer },
                  { id: 'substitute' as const, label: 'Substitute', icon: Leaf },
                ].map((item) => { const Icon = item.icon; return <button key={item.id} type="button" onClick={() => setActiveUtility(item.id)} aria-pressed={activeUtility === item.id} className={`utility-tab ${activeUtility === item.id ? 'utility-tab-active' : ''}`}><Icon className="size-3.5" aria-hidden="true" />{item.label}</button>; })}
              </div>
              <div className="mt-4 border-t border-border pt-4" aria-live="polite">
                <h3 className="text-sm font-semibold">{utility.title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{utility.description}</p>
                {activeUtility === 'scaler' && <div className="mt-3"><div className="flex items-center justify-between rounded-md bg-muted p-2"><span className="text-xs text-muted-foreground">Servings</span><span className="flex items-center gap-2"><button type="button" onClick={() => setServings((value) => Math.max(1, value - 1))} aria-label="Decrease servings" className="mini-button"><Minus className="size-3" aria-hidden="true" /></button><strong className="w-5 text-center text-sm tabular-nums">{servings}</strong><button type="button" onClick={() => setServings((value) => Math.min(24, value + 1))} aria-label="Increase servings" className="mini-button"><Plus className="size-3" aria-hidden="true" /></button></span></div><div className="mt-2 space-y-1.5">{recipeIngredients.map((item) => <div key={item.name} className="flex justify-between text-xs"><span className="text-muted-foreground">{item.name}</span><span className="font-medium tabular-nums">{Math.round(item.amount * servings / 4)} {item.unit}</span></div>)}</div></div>}
                {activeUtility === 'converter' && <div className="mt-3 flex items-center gap-2 text-sm"><span className="flex-1 rounded-md border border-border px-2 py-2 tabular-nums">180 °C</span><ArrowRight className="size-3.5 text-muted-foreground" aria-hidden="true" /><span className="flex-1 rounded-md border border-border px-2 py-2 tabular-nums">356 °F</span></div>}
                {activeUtility === 'timer' && <Button className="mt-3 w-full">Set a timer</Button>}
                {activeUtility === 'substitute' && <div className="mt-3 rounded-md bg-muted p-2 text-xs leading-5"><strong>Example:</strong> Replace buttermilk by matching its liquid and acidity—not just its volume.</div>}
              </div>
            </section>

            <section className="border border-border bg-card p-4">
              <div className="flex items-center gap-2"><CircleHelp className="size-4 text-primary" aria-hidden="true" /><h2 className="text-sm font-semibold">Quick diagnosis</h2></div>
              <div className="mt-3 flex flex-wrap gap-1.5">{problemData.map((problem, index) => <button key={problem.label} type="button" onClick={() => setActiveProblem(index)} aria-pressed={activeProblem === index} className={`problem-chip ${activeProblem === index ? 'problem-chip-active' : ''}`}>{problem.label}</button>)}</div>
              <p className="mt-3 border-l-2 border-primary pl-3 text-xs leading-5 text-muted-foreground" aria-live="polite">{problemData[activeProblem].answer}</p>
              <a href="#content-list" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">Full troubleshooting guide <ArrowRight className="size-3" aria-hidden="true" /></a>
            </section>

            <section className="bg-[#e6dfd2] p-4">
              <h2 className="text-sm font-semibold">Useful advice</h2>
              <p className="mt-2 text-sm leading-6">Taste earlier. Early tasting shows direction; late tasting only shows the result.</p>
              <div className="mt-3 flex items-center gap-2 border-t border-[#d2c8b8] pt-3 text-xs text-muted-foreground"><Check className="size-3.5 text-primary" aria-hidden="true" /> Ask: salt, acid, depth, or contrast?</div>
            </section>
          </aside>
        </div>
      </main>

      <footer className="mt-6 border-t border-border">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6"><p>Making Atlas — practical knowledge for curious people.</p><p>Cooking image by <a href="https://unsplash.com/photos/5bRAOKhj_1Q" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-foreground">Annie Spratt</a>.</p></div>
      </footer>
    </>
  );
}
