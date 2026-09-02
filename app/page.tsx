'use client';

import { FormEvent, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Camera,
  Check,
  ChefHat,
  CircleHelp,
  Clock3,
  Compass,
  CookingPot,
  Flame,
  Gauge,
  GraduationCap,
  Leaf,
  Lightbulb,
  Minus,
  PencilLine,
  Play,
  Plus,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  TimerReset,
  UtensilsCrossed,
  Video,
  Wrench,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const searchItems = [
  { type: 'Technique', title: 'Mastering heat', note: 'How temperature transforms food' },
  { type: 'Field note', title: 'Why sauces break', note: 'Emulsions, temperature, and recovery' },
  { type: 'Ingredient', title: 'Lentils', note: 'Types, cooking ratios, and pairings' },
  { type: 'Recipe', title: 'Braised lentils with greens', note: '45 min · Beginner' },
  { type: 'Advice', title: 'How to taste as you cook', note: 'A simple four-question check' },
  { type: 'Tool', title: 'Recipe scaler', note: 'Resize recipes without losing ratios' },
  { type: 'Technique', title: 'Knife foundations', note: 'Grip, control, and essential cuts' },
  { type: 'Troubleshooting', title: 'Rescue an oversalted dish', note: 'Practical fixes by dish type' },
];

const goals = [
  {
    id: 'beginner',
    label: 'I’m brand new',
    icon: GraduationCap,
    title: 'Start with one forgiving meal.',
    intro: 'You do not need dozens of techniques. Learn heat, seasoning, and timing through a flexible vegetable-and-grain bowl.',
    steps: ['Read the 8-minute heat primer', 'Cook one pan of deeply browned vegetables', 'Finish with a simple lemon dressing'],
    meta: 'About 45 minutes · no special gear',
  },
  {
    id: 'pantry',
    label: 'Use what I have',
    icon: ShoppingBasket,
    title: 'Turn ingredients into a direction.',
    intro: 'Start with what needs using, then choose a format: soup, tray bake, grain bowl, pasta, or warm salad.',
    steps: ['Add three ingredients from your kitchen', 'Choose your available time', 'Get flexible recipes with substitutions'],
    meta: 'Fastest route to dinner',
  },
  {
    id: 'rescue',
    label: 'Something went wrong',
    icon: Wrench,
    title: 'Pause, diagnose, then adjust.',
    intro: 'Most cooking problems come from heat, moisture, seasoning, or time. We’ll narrow down which one changed your result.',
    steps: ['Name the symptom you can see or taste', 'Check the two most likely causes', 'Try the safest recovery step first'],
    meta: 'Calm, practical troubleshooting',
  },
  {
    id: 'technique',
    label: 'Learn a technique',
    icon: Sparkles,
    title: 'Practice one idea in three ways.',
    intro: 'Choose a foundational technique and repeat it across ingredients so the principle sticks—not just the recipe.',
    steps: ['Watch the visual explanation', 'Try the five-minute practice', 'Use it in a complete recipe'],
    meta: 'A better way to build intuition',
  },
];

const popular = [
  { type: 'Start here', title: 'The 7 cooking ideas that unlock most recipes', time: '12 min', icon: Compass, tone: 'bg-[#dfe6da] text-[#375044]' },
  { type: 'Technique', title: 'How to get real browning—not pale steaming', time: '9 min', icon: Flame, tone: 'bg-[#f0d5c5] text-[#934b34]' },
  { type: 'Advice', title: 'Taste with a question, not just a spoon', time: '5 min', icon: Lightbulb, tone: 'bg-[#eadfbd] text-[#6c5726]' },
];

const categories = [
  { label: 'Heat', detail: 'Sear, roast, simmer, steam', icon: Flame, color: '#b95e42' },
  { label: 'Seasoning', detail: 'Salt, acid, sweetness, spice', icon: Sparkles, color: '#a87932' },
  { label: 'Texture', detail: 'Crisp, tender, creamy, chewy', icon: Gauge, color: '#5d7668' },
  { label: 'Knife skills', detail: 'Safer, faster preparation', icon: UtensilsCrossed, color: '#785e4e' },
  { label: 'Ingredients', detail: 'Choose, store, substitute', icon: Leaf, color: '#5e7a55' },
  { label: 'Timing', detail: 'Sequence a whole meal', icon: Clock3, color: '#866b82' },
];

const advice = [
  {
    kicker: 'Before you begin',
    title: 'Read for decisions, not directions.',
    short: 'Notice where heat changes, ingredients are divided, or timing overlaps.',
    detail: 'Those are the moments that determine the result. Mark them mentally before you start so the recipe becomes a plan instead of a surprise.',
  },
  {
    kicker: 'While you cook',
    title: 'Taste earlier than feels necessary.',
    short: 'Early tasting shows direction; late tasting only shows the result.',
    detail: 'Taste after aromatics soften, after liquid is added, and before the final adjustment. Ask: does it need salt, brightness, depth, or contrast?',
  },
  {
    kicker: 'When you are unsure',
    title: 'Use your senses before the clock.',
    short: 'Look for color, listen for the sizzle, and feel resistance with a utensil.',
    detail: 'Times are estimates because pans, burners, ingredients, and kitchens differ. Sensory cues transfer from one kitchen to another.',
  },
  {
    kicker: 'After the meal',
    title: 'Change only one thing next time.',
    short: 'A tiny note turns dinner into useful practice without making it homework.',
    detail: 'Write one sentence: what worked, what you would adjust, and the first moment you noticed it. That is enough to improve quickly.',
  },
];

const problems = [
  {
    label: 'Bland',
    diagnosis: 'It may need contrast, not simply more salt.',
    checks: ['Taste a spoonful with a few drops of lemon', 'Check whether the aroma is muted', 'Add salt in a tiny amount, then retaste'],
    action: 'Try acid first, then salt.',
  },
  {
    label: 'Watery',
    diagnosis: 'There is likely too much free moisture or too little evaporation.',
    checks: ['Increase surface area with a wider pan', 'Remove the lid', 'Simmer steadily rather than aggressively'],
    action: 'Reduce uncovered and stir occasionally.',
  },
  {
    label: 'Burning',
    diagnosis: 'The pan is storing more heat than the food can absorb.',
    checks: ['Move the pan completely off the burner', 'Transfer unburned food without scraping', 'Add a small amount of liquid if appropriate'],
    action: 'Stop the heat before trying to fix flavor.',
  },
  {
    label: 'Tough',
    diagnosis: 'It may need either much less cooking—or much more.',
    checks: ['Identify whether it is lean or collagen-rich', 'Check moisture level', 'Test a small piece rather than relying on time'],
    action: 'Choose the fix based on the ingredient.',
  },
  {
    label: 'Too salty',
    diagnosis: 'Dilution works; myths about “absorbing” salt usually do not.',
    checks: ['Reserve part of the salty base', 'Add unsalted ingredients or liquid', 'Restore body and acidity after dilution'],
    action: 'Dilute strategically, then rebalance.',
  },
];

const tools = [
  { title: 'Kitchen timers', note: 'Name and run several timers', icon: TimerReset },
  { title: 'Unit converter', note: 'Weight, volume, and temperature', icon: RotateCcw },
  { title: 'Substitution guide', note: 'Swap by function, not guesswork', icon: Scale },
  { title: 'Food safety', note: 'Temperatures and safe storage', icon: ShieldCheck },
];

const scaledRecipe = [
  { amount: 200, unit: 'g', name: 'green lentils' },
  { amount: 480, unit: 'ml', name: 'vegetable stock' },
  { amount: 120, unit: 'g', name: 'baby spinach' },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activeGoal, setActiveGoal] = useState(0);
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeAdvice, setActiveAdvice] = useState(0);
  const [activeProblem, setActiveProblem] = useState(0);
  const [servings, setServings] = useState(4);
  const [ingredients, setIngredients] = useState(['Lentils', 'Spinach', 'Lemon']);
  const [newIngredient, setNewIngredient] = useState('');

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return searchItems.slice(0, 5);
    return searchItems.filter((item) => `${item.title} ${item.type} ${item.note}`.toLowerCase().includes(term)).slice(0, 5);
  }, [query]);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) setQuery('heat');
    setSearchOpen(true);
  }

  function addIngredient(event: FormEvent) {
    event.preventDefault();
    const value = newIngredient.trim();
    if (value && !ingredients.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setIngredients((items) => [...items, value]);
    }
    setNewIngredient('');
  }

  const selectedGoal = goals[activeGoal];
  const selectedProblem = problems[activeProblem];

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="bg-[#2f4138] px-5 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[.14em] text-[#f4ecdf]">
        Cooking atlas is open <span className="mx-2 text-[#b9c8bd]">•</span> Photography, video & drawing are growing next
      </div>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/92 backdrop-blur-xl">
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <a href="#top" className="group flex items-center gap-3" aria-label="Making Atlas home">
            <span className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_6px_18px_rgba(142,74,50,.22)] transition-transform group-hover:-rotate-6"><Leaf className="size-4" /></span>
            <span><strong className="block font-heading text-xl leading-none tracking-[-.02em]">Making Atlas</strong><small className="mt-1 hidden text-[10px] uppercase tracking-[.14em] text-muted-foreground sm:block">A field guide for curious hands</small></span>
          </a>
          <nav className="hidden items-center gap-1 rounded-full border border-border bg-card/70 p-1 text-sm lg:flex" aria-label="Main navigation">
            {['Start', 'Explore', 'Advice', 'Make', 'Tools'].map((item, index) => <a key={item} className={`rounded-full px-4 py-2 transition-colors hover:bg-secondary ${index === 0 ? 'bg-secondary text-foreground' : 'text-muted-foreground'}`} href={`#${item.toLowerCase()}`}>{item}</a>)}
          </nav>
          <Button onClick={() => setSaved((value) => !value)} variant="outline" size="lg" className="rounded-full border-border bg-card px-4 shadow-none">
            {saved ? <Check data-icon="inline-start" /> : <BookOpen data-icon="inline-start" />} <span className="hidden sm:inline">{saved ? 'Saved' : 'My notebook'}</span>
          </Button>
        </div>
      </header>

      <section id="top" className="relative px-5 pb-12 pt-8 lg:px-10 lg:pb-20 lg:pt-12">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-[1360px] gap-7 lg:grid-cols-[1.02fr_.98fr]">
          <div className="soft-enter flex flex-col justify-center rounded-[2rem] border border-border bg-[#fbf6ed]/70 p-7 sm:p-10 lg:min-h-[610px] lg:p-14">
            <p className="eyebrow mb-6"><span /> Cooking, made understandable</p>
            <h1 className="max-w-3xl font-heading text-[clamp(3.45rem,6.2vw,6.6rem)] font-medium leading-[.88] tracking-[-.06em]">
              Know what to do.<br />Understand <em className="font-normal text-primary">why.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">Recipes, techniques, advice, and rescue guides—connected so you can find an answer quickly and become a more confident cook over time.</p>

            <form onSubmit={submitSearch} className="relative mt-8 flex max-w-2xl items-center gap-2 rounded-[1.25rem] border border-border bg-card p-2 shadow-[0_18px_55px_rgba(79,61,44,.11)]">
              <Search className="ml-3 size-5 shrink-0 text-primary" aria-hidden="true" />
              <Input value={query} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} className="h-12 border-0 bg-transparent px-2 text-[15px] shadow-none focus-visible:ring-0" placeholder="Ask anything about cooking…" aria-label="Search the atlas" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary"><X className="size-4" /></button>}
              <Button type="submit" className="h-11 rounded-[.9rem] px-5">Find it</Button>
              {searchOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[1.25rem] border border-border bg-card p-2 shadow-[0_24px_70px_rgba(60,44,31,.2)]">
                  <div className="flex items-center justify-between px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground"><span>{query ? 'Closest answers' : 'Popular starting points'}</span><button type="button" onClick={() => setSearchOpen(false)} className="rounded-full p-1 hover:bg-secondary" aria-label="Close search results"><X className="size-3.5" /></button></div>
                  {results.length ? results.map((item) => (
                    <button key={item.title} type="button" onClick={() => { setQuery(item.title); setSearchOpen(false); }} className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-secondary">
                      <span><span className="block text-[10px] font-bold uppercase tracking-[.13em] text-primary">{item.type}</span><strong className="mt-1 block font-heading text-lg font-medium">{item.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{item.note}</span></span><ArrowRight className="size-4 text-muted-foreground" />
                    </button>
                  )) : <p className="px-3 py-7 text-center text-sm text-muted-foreground">No exact match yet. Try a broader word like “sauce”, “heat”, or “lentils”.</p>}
                </div>
              )}
            </form>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"><span>Popular:</span>{['crispy vegetables', 'sauce too thin', 'easy dinner'].map((item) => <button key={item} onClick={() => { setQuery(item); setSearchOpen(true); }} className="border-b border-muted-foreground/40 pb-0.5 hover:text-foreground">{item}</button>)}</div>
          </div>

          <div className="soft-enter soft-enter-delayed group relative min-h-[520px] overflow-hidden rounded-[2rem] bg-[#c9b59e] shadow-[0_28px_80px_rgba(74,55,37,.16)] lg:min-h-[610px]">
            <img src="https://images.unsplash.com/photo-1766431066286-58be7d3a6ac8?auto=format&fit=crop&fm=jpg&q=88&w=1800" alt="A warm kitchen counter with ingredients and cooking tools" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#25342c]/70 via-transparent to-black/5" />
            <span className="absolute left-6 top-6 rounded-full border border-white/30 bg-[#fffaf0]/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[.13em] text-[#314138] backdrop-blur">Today in the kitchen</span>
            <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] border border-white/15 bg-[#2d3e35]/88 p-6 text-[#f9f4ea] shadow-2xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7 sm:p-7">
              <div className="flex items-start justify-between gap-5">
                <div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#bccbbe]">15-minute foundation</p><h2 className="mt-2 font-heading text-3xl leading-none sm:text-4xl">Mastering heat</h2></div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#f0dbc8] text-[#91482f]"><Flame className="size-5" /></span>
              </div>
              <p className="mt-5 max-w-lg text-sm leading-6 text-[#d6e0d7]">Learn to read the pan, control browning, and know when to turn the heat up—or get the food out.</p>
              <div className="mt-6 flex items-center justify-between"><span className="flex items-center gap-2 text-xs text-[#c5d0c7]"><Play className="size-3.5" /> Visual lesson + practice</span><button className="flex items-center gap-2 text-sm font-semibold">Begin <ArrowRight className="size-4" /></button></div>
            </div>
          </div>
        </div>
      </section>

      <section id="start" className="mx-auto max-w-[1360px] px-5 pb-20 lg:px-0 lg:pb-28">
        <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end"><div><p className="eyebrow mb-4"><span /> No idea where to start?</p><h2 className="font-heading text-4xl tracking-[-.04em] sm:text-5xl">Tell us what you need right now.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">Choose one. You’ll get a calm next step—not a wall of information.</p></div>
        <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {goals.map((goal, index) => {
              const Icon = goal.icon;
              const active = activeGoal === index;
              return <button key={goal.id} type="button" aria-pressed={active} onClick={() => setActiveGoal(index)} className={`group flex items-center gap-4 rounded-[1.15rem] border p-4 text-left transition-all ${active ? 'border-[#8f4c36] bg-[#fff8ee] shadow-[0_10px_30px_rgba(92,62,40,.09)]' : 'border-border bg-card/60 hover:bg-card'}`}><span className={`grid size-11 shrink-0 place-items-center rounded-full ${active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}><Icon className="size-5" /></span><span className="flex-1"><strong className="block font-heading text-xl font-medium">{goal.label}</strong><small className="mt-1 block text-muted-foreground">{goal.meta}</small></span><ArrowRight className={`size-4 transition-transform ${active ? 'translate-x-0 text-primary' : '-translate-x-1 text-muted-foreground group-hover:translate-x-0'}`} /></button>;
            })}
          </div>
          <div className="relative overflow-hidden rounded-[1.75rem] bg-[#2f4138] p-7 text-[#f8f3e9] sm:p-10">
            <div className="absolute -right-20 -top-20 size-64 rounded-full border-[42px] border-white/5" />
            <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#b9c8bd]">Your easiest next step</p>
            <h3 className="relative mt-5 max-w-2xl font-heading text-4xl leading-[.96] tracking-[-.035em] sm:text-5xl">{selectedGoal.title}</h3>
            <p className="relative mt-5 max-w-2xl leading-7 text-[#d3ded5]">{selectedGoal.intro}</p>
            <ol className="relative mt-8 grid gap-3 sm:grid-cols-3">
              {selectedGoal.steps.map((step, index) => <li key={step} className="rounded-2xl border border-white/12 bg-white/[.06] p-4"><span className="text-xs font-bold text-[#d79774]">0{index + 1}</span><p className="mt-3 text-sm leading-6">{step}</p></li>)}
            </ol>
            <Button className="relative mt-7 h-11 rounded-full bg-[#f4e5cf] px-6 text-[#2f4138] hover:bg-white">Show me the guide <ArrowRight data-icon="inline-end" /></Button>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-[#e9e1d5] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1360px]">
          <div className="mb-8 flex items-end justify-between"><div><p className="eyebrow mb-4"><span /> Useful right now</p><h2 className="font-heading text-4xl tracking-[-.04em] sm:text-5xl">Three good places to begin.</h2></div><span className="hidden text-sm text-muted-foreground sm:block">Short, practical, and reusable</span></div>
          <div className="grid gap-4 lg:grid-cols-3">
            {popular.map((item, index) => {
              const Icon = item.icon;
              return <article key={item.title} className="group flex min-h-[280px] flex-col justify-between rounded-[1.5rem] border border-[#d3c8b8] bg-[#faf5ec] p-6 transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(81,60,42,.1)]"><div className="flex items-start justify-between"><span className={`grid size-12 place-items-center rounded-full ${item.tone}`}><Icon className="size-5" /></span><span className="font-heading text-4xl text-[#d0c0ad]">0{index + 1}</span></div><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-primary">{item.type} · {item.time}</p><h3 className="mt-3 font-heading text-3xl leading-[1.05]">{item.title}</h3><button className="mt-5 flex items-center gap-2 text-sm font-semibold text-primary">Open guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></button></div></article>;
            })}
          </div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-[1360px] px-5 py-20 lg:px-0 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-5"><span /> The cooking map</p>
            <h2 className="max-w-md font-heading text-5xl leading-[.96] tracking-[-.045em]">Learn the small set of ideas behind thousands of recipes.</h2>
            <p className="mt-6 max-w-md leading-7 text-muted-foreground">Browse by principle when you want understanding, or search by dish when you need dinner.</p>
            <div className="mt-8 rounded-2xl border border-border bg-card p-5"><p className="text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground">Selected path</p><strong className="mt-2 block font-heading text-2xl" style={{ color: categories[activeCategory].color }}>{categories[activeCategory].label}</strong><p className="mt-2 text-sm leading-6 text-muted-foreground">Begin with the foundation, practice one variable at a time, then use it in three different dishes.</p></div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {categories.map((category, index) => {
              const Icon = category.icon;
              const active = activeCategory === index;
              return <button key={category.label} type="button" onClick={() => setActiveCategory(index)} aria-pressed={active} className={`group min-h-52 rounded-[1.4rem] border p-6 text-left transition-all ${active ? 'border-transparent bg-[#2f4138] text-[#f8f3e9] shadow-[0_18px_45px_rgba(47,65,56,.18)]' : 'border-border bg-card hover:-translate-y-1 hover:shadow-lg'}`}><span className={`grid size-11 place-items-center rounded-full ${active ? 'bg-white/10' : 'bg-secondary'}`}><Icon className="size-5" style={{ color: active ? '#e4b294' : category.color }} /></span><h3 className="mt-8 font-heading text-3xl">{category.label}</h3><p className={`mt-2 text-sm ${active ? 'text-[#cdd9d0]' : 'text-muted-foreground'}`}>{category.detail}</p><span className={`mt-6 flex items-center gap-2 text-xs font-semibold ${active ? 'text-[#e6b496]' : 'text-primary'}`}>Explore {category.label.toLowerCase()} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></span></button>;
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 pb-20 lg:px-0 lg:pb-28" aria-label="Featured field guide">
        <article className="grid overflow-hidden rounded-[2rem] bg-[#2f3f36] text-[#fbf7ef] lg:grid-cols-[1.08fr_.92fr]">
          <div className="relative min-h-[390px] overflow-hidden lg:min-h-[570px]">
            <img src="/og.png" alt="Bread, tomatoes, olive oil, a camera, and a sketchbook arranged on a warm worktable" className="absolute inset-0 h-full w-full scale-110 object-cover object-[76%_center]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#25342d]/65 via-transparent to-transparent" />
            <span className="absolute bottom-6 left-6 rounded-full bg-[#fff9ef]/92 px-4 py-2 text-xs font-semibold text-[#2d3d34] backdrop-blur">The deeper guide</span>
          </div>
          <div className="flex flex-col justify-between p-8 lg:p-12">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#c7d2c6]">From principle to plate · 32 min</p><h2 className="mt-8 font-heading text-5xl leading-[.94] tracking-[-.04em] lg:text-6xl">How to build flavor in layers.</h2><p className="mt-6 max-w-lg leading-7 text-[#d5ddd4]">Salt, fat, acid, aroma, and heat each have a moment. Learn how cooks sequence them to create food that tastes considered—not complicated.</p></div>
            <div className="mt-10 space-y-3">{['Understand the five flavor levers', 'Watch the sequence in one pan', 'Practice with three flexible recipes'].map((step, index) => <div key={step} className="flex items-center gap-3 border-b border-white/10 pb-3 text-sm"><span className="grid size-7 place-items-center rounded-full bg-white/10 text-[10px] text-[#e7b698]">{index + 1}</span>{step}</div>)}<Button className="mt-4 h-11 rounded-full bg-[#f5e9d5] px-6 text-[#304239] hover:bg-white">Read the field guide <ArrowRight data-icon="inline-end" /></Button></div>
          </div>
        </article>
      </section>

      <section id="advice" className="border-y border-border bg-[#f0e8dc] px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1360px]">
          <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div><p className="eyebrow mb-5"><span /> Advice that actually helps</p><h2 className="max-w-lg font-heading text-5xl leading-[.96] tracking-[-.045em]">A calmer cook notices more.</h2><p className="mt-6 max-w-lg leading-7 text-muted-foreground">Good advice is less about rigid rules and more about knowing what to pay attention to at the right moment.</p><div className="mt-8 rounded-[1.4rem] bg-[#d8a17f] p-6 text-[#37261f]"><Lightbulb className="size-6" /><p className="mt-5 font-heading text-2xl leading-snug">“The goal is not to follow a recipe perfectly. It is to notice what the food is telling you.”</p></div></div>
            <div className="divide-y divide-border overflow-hidden rounded-[1.5rem] border border-border bg-card">
              {advice.map((item, index) => {
                const active = activeAdvice === index;
                return <button key={item.title} type="button" onClick={() => setActiveAdvice(index)} aria-expanded={active} className="block w-full p-5 text-left sm:p-6"><span className="flex items-start justify-between gap-5"><span><span className="text-[10px] font-bold uppercase tracking-[.15em] text-primary">{item.kicker}</span><strong className="mt-2 block font-heading text-2xl font-medium">{item.title}</strong><span className="mt-2 block text-sm leading-6 text-muted-foreground">{item.short}</span></span><span className={`grid size-8 shrink-0 place-items-center rounded-full border border-border transition-transform ${active ? 'rotate-45 bg-primary text-primary-foreground' : 'bg-secondary'}`}><Plus className="size-4" /></span></span>{active && <span className="mt-4 block border-l-2 border-primary pl-4 text-sm leading-6 text-foreground/80">{item.detail}</span>}</button>;
              })}
            </div>
          </div>

          <div className="mt-16 grid gap-5 rounded-[2rem] bg-[#fff9ef] p-6 shadow-[0_18px_55px_rgba(83,62,42,.08)] lg:grid-cols-[.75fr_1.25fr] lg:p-9">
            <div className="p-2"><span className="grid size-12 place-items-center rounded-full bg-[#f0d2c2] text-[#954a33]"><CircleHelp className="size-5" /></span><p className="mt-5 text-[10px] font-bold uppercase tracking-[.15em] text-primary">Something went wrong?</p><h3 className="mt-3 font-heading text-4xl leading-none">Start with the symptom.</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">Choose what you can observe. The atlas will suggest the most likely cause and the safest first move.</p><div className="mt-6 flex flex-wrap gap-2">{problems.map((problem, index) => <button key={problem.label} type="button" onClick={() => setActiveProblem(index)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${activeProblem === index ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-background hover:bg-secondary'}`}>{problem.label}</button>)}</div></div>
            <div className="rounded-[1.4rem] bg-[#2f4138] p-6 text-[#f8f3e9] sm:p-8"><div className="flex items-start justify-between gap-5"><div><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#b9c8bd]">Likely explanation</p><h4 className="mt-3 font-heading text-3xl leading-tight">{selectedProblem.diagnosis}</h4></div><AlertTriangle className="size-6 shrink-0 text-[#df9d78]" /></div><ul className="mt-7 space-y-3">{selectedProblem.checks.map((check) => <li key={check} className="flex gap-3 text-sm leading-6 text-[#d7e0d8]"><Check className="mt-1 size-4 shrink-0 text-[#e6b496]" />{check}</li>)}</ul><div className="mt-7 rounded-xl border border-white/10 bg-white/[.06] p-4"><span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#b9c8bd]">Do this first</span><strong className="mt-1 block text-lg">{selectedProblem.action}</strong></div></div>
          </div>
        </div>
      </section>

      <section id="make" className="mx-auto max-w-[1360px] px-5 py-20 lg:px-0 lg:py-28">
        <div className="mb-8"><p className="eyebrow mb-4"><span /> Make dinner easier</p><h2 className="font-heading text-4xl tracking-[-.04em] sm:text-5xl">Two useful tools, ready when you are.</h2></div>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-[2rem] bg-[#35483e] p-7 text-[#fbf7ef] sm:p-10">
            <span className="grid size-12 place-items-center rounded-full bg-white/10"><ShoppingBasket className="size-5 text-[#e7b698]" /></span><p className="mt-7 text-xs font-bold uppercase tracking-[.16em] text-[#c9d4c8]">Pantry finder</p><h3 className="mt-3 max-w-lg font-heading text-5xl leading-none tracking-[-.04em]">Cook by what you have.</h3><p className="mt-5 max-w-lg leading-7 text-[#d4ddd2]">Add ingredients and get flexible directions, not recipes that collapse when one item is missing.</p>
            <div className="mt-7 flex min-h-11 flex-wrap gap-2">{ingredients.map((item) => <button type="button" onClick={() => setIngredients((items) => items.filter((ingredient) => ingredient !== item))} key={item} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-sm hover:bg-white/15">{item} <X className="size-3" /></button>)}</div>
            <form onSubmit={addIngredient} className="mt-4 flex max-w-md gap-2"><Input value={newIngredient} onChange={(event) => setNewIngredient(event.target.value)} className="h-11 border-white/20 bg-white/8 text-[#fbf7ef] placeholder:text-[#aebbb1]" placeholder="Add another ingredient…" aria-label="Add ingredient" /><Button type="submit" variant="outline" className="size-11 rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" aria-label="Add ingredient"><Plus /></Button></form>
            <Button onClick={() => { setQuery(`recipes with ${ingredients.join(', ')}`); setSearchOpen(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="mt-7 h-11 rounded-full bg-[#f5e9d5] px-6 text-[#304239] hover:bg-white">Find {Math.max(3, ingredients.length * 3)} ideas <ArrowRight data-icon="inline-end" /></Button>
          </div>

          <div className="rounded-[2rem] border border-border bg-card p-7 sm:p-10">
            <span className="grid size-12 place-items-center rounded-full bg-secondary text-primary"><Scale className="size-5" /></span><p className="eyebrow mb-4 mt-7"><span /> Recipe scaler</p><h3 className="font-heading text-5xl leading-none tracking-[-.04em]">Resize without the math.</h3><p className="mt-5 max-w-lg leading-7 text-muted-foreground">Adjust servings and keep ingredient ratios accurate.</p>
            <div className="mt-7 flex items-center justify-between rounded-2xl bg-secondary p-4"><span className="text-sm text-muted-foreground">Cooking for</span><span className="flex items-center gap-4"><button type="button" onClick={() => setServings((value) => Math.max(1, value - 1))} aria-label="Decrease servings" className="grid size-9 place-items-center rounded-full border border-border bg-card"><Minus className="size-3.5" /></button><strong className="min-w-8 text-center font-heading text-3xl font-medium text-primary">{servings}</strong><button type="button" onClick={() => setServings((value) => Math.min(24, value + 1))} aria-label="Increase servings" className="grid size-9 place-items-center rounded-full border border-border bg-card"><Plus className="size-3.5" /></button></span></div>
            <div className="mt-5 divide-y divide-border rounded-xl border border-border px-4">{scaledRecipe.map((item) => <div key={item.name} className="flex items-center justify-between py-3 text-sm"><span className="capitalize text-muted-foreground">{item.name}</span><strong>{Math.round(item.amount * servings / 4)} {item.unit}</strong></div>)}</div><p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground"><Check className="size-3.5 text-primary" /> Based on a four-serving recipe</p>
          </div>
        </div>
      </section>

      <section id="tools" className="border-y border-border bg-[#e9e1d5] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1360px]"><div className="mb-8 flex items-end justify-between"><div><p className="eyebrow mb-4"><span /> The tool drawer</p><h2 className="font-heading text-4xl tracking-[-.04em] sm:text-5xl">Small helpers for real kitchens.</h2></div><Button variant="outline" className="hidden rounded-full bg-transparent sm:flex">See all tools <ArrowRight data-icon="inline-end" /></Button></div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{tools.map((tool) => { const Icon = tool.icon; return <button key={tool.title} className="group rounded-[1.25rem] border border-[#d3c8b8] bg-[#faf5ec] p-5 text-left transition-all hover:-translate-y-1 hover:bg-card hover:shadow-lg"><span className="flex items-start justify-between"><span className="grid size-10 place-items-center rounded-full bg-secondary text-primary"><Icon className="size-4.5" /></span><ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" /></span><strong className="mt-8 block font-heading text-2xl font-medium">{tool.title}</strong><span className="mt-2 block text-sm text-muted-foreground">{tool.note}</span></button>; })}</div></div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 py-20 lg:px-0 lg:py-28">
        <div className="mb-8"><p className="eyebrow mb-4"><span /> One atlas, four crafts</p><h2 className="font-heading text-4xl tracking-[-.04em] sm:text-5xl">The same approachable system will grow with you.</h2></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: 'Cooking', state: 'Open now', icon: ChefHat, tone: 'bg-[#bd6548]' },
            { name: 'Photography', state: 'Coming next', icon: Camera, tone: 'bg-[#c69a4c]' },
            { name: 'Video', state: 'In the studio', icon: Video, tone: 'bg-[#736e67]' },
            { name: 'Drawing', state: 'Taking shape', icon: PencilLine, tone: 'bg-[#667c70]' },
          ].map((subject) => { const Icon = subject.icon; return <article key={subject.name} className="group overflow-hidden rounded-[1.4rem] border border-border bg-card"><div className={`grid h-40 place-items-center ${subject.tone} text-white`}><Icon className="size-12 stroke-[1.3] transition-transform group-hover:scale-110" /></div><div className="flex items-center justify-between p-5"><div><h3 className="font-heading text-2xl">{subject.name}</h3><p className="mt-1 text-xs text-muted-foreground">{subject.state}</p></div><span className="grid size-9 place-items-center rounded-full border border-border"><ArrowRight className="size-4" /></span></div></article>; })}
        </div>
      </section>

      <footer className="bg-[#293a31] px-5 py-12 text-[#e7eee8] lg:px-10">
        <div className="mx-auto grid max-w-[1360px] gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.7fr]"><div><span className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-full bg-[#e7b698] text-[#293a31]"><Leaf className="size-4" /></span><strong className="font-heading text-2xl">Making Atlas</strong></span><p className="mt-5 max-w-md text-sm leading-6 text-[#bdc9c0]">A living field guide to the practical and creative crafts—made to help you start, understand, and keep going.</p></div><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#8fa094]">Explore</p><div className="mt-4 space-y-3 text-sm">{['Start here', 'Cooking map', 'Advice', 'Tools'].map((item) => <a key={item} href="#top" className="block text-[#d4ddd5] hover:text-white">{item}</a>)}</div></div><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#8fa094]">A note</p><p className="mt-4 text-sm leading-6 text-[#bdc9c0]">Built as a thoughtful experiment in making useful knowledge easier to approach.</p><p className="mt-4 text-xs text-[#8fa094]">Kitchen photo by <a className="underline underline-offset-4" href="https://unsplash.com/photos/5bRAOKhj_1Q" target="_blank" rel="noreferrer">Annie Spratt</a></p></div></div>
      </footer>
    </main>
  );
}
