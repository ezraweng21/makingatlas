'use client';

import { FormEvent, useMemo, useState } from 'react';

import {
  ArrowRight,
  BookOpen,
  Camera,
  Check,
  ChefHat,
  Clock3,
  Flame,
  Leaf,
  Minus,
  PencilLine,
  Play,
  Plus,
  Search,
  Video,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const subjects = [
  { name: 'Cooking', count: '118 guides', icon: ChefHat, tone: 'bg-[#d87855] text-white' },
  { name: 'Photography', count: 'Coming next', icon: Camera, tone: 'bg-[#d8a355] text-[#332317]' },
  { name: 'Video', count: 'In the studio', icon: Video, tone: 'bg-[#7d7569] text-white' },
  { name: 'Drawing', count: 'Taking shape', icon: PencilLine, tone: 'bg-[#718479] text-white' },
];

const topics = [
  { label: 'Knife skills', detail: '12 techniques', icon: '01' },
  { label: 'Heat & timing', detail: '18 field notes', icon: '02' },
  { label: 'Sauces', detail: '24 recipes', icon: '03' },
  { label: 'Baking', detail: '16 foundations', icon: '04' },
];

const searchItems = [
  { type: 'Technique', title: 'Mastering heat', note: 'How temperature transforms food' },
  { type: 'Field note', title: 'Why sauces break', note: 'Emulsions, temperature, and recovery' },
  { type: 'Ingredient', title: 'Lentils', note: 'Types, cooking ratios, and pairings' },
  { type: 'Recipe', title: 'Braised lentils with greens', note: '45 min · Beginner' },
  { type: 'Tool', title: 'Recipe scaler', note: 'Resize recipes without losing ratios' },
  { type: 'Technique', title: 'Knife foundations', note: 'Grip, control, and essential cuts' },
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
  const [servings, setServings] = useState(7);
  const [ingredients, setIngredients] = useState(['Lentils', 'Spinach', 'Lemon']);
  const [newIngredient, setNewIngredient] = useState('');

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return searchItems.slice(0, 4);
    return searchItems.filter((item) => `${item.title} ${item.type} ${item.note}`.toLowerCase().includes(term)).slice(0, 4);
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

  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <a href="#top" className="group flex items-center gap-3" aria-label="Making Atlas home">
            <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:-rotate-6">
              <Leaf className="size-4" />
            </span>
            <span className="font-heading text-xl font-semibold tracking-[-0.02em]">Making Atlas</span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="text-foreground" href="#explore">Explore</a>
            <a className="transition-colors hover:text-foreground" href="#learn">Learn</a>
            <a className="transition-colors hover:text-foreground" href="#make">Make</a>
            <a className="transition-colors hover:text-foreground" href="#tools">Tools</a>
          </nav>
          <Button onClick={() => setSaved((value) => !value)} variant="outline" size="lg" className="rounded-full border-border bg-card px-4 shadow-none">
            {saved ? <Check data-icon="inline-start" /> : <BookOpen data-icon="inline-start" />} {saved ? 'Saved for later' : 'My notebook'}
          </Button>
        </div>
      </header>

      <section id="top" className="relative border-b border-border px-5 pb-16 pt-14 lg:px-10 lg:pb-24 lg:pt-20">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-[1360px] items-end gap-12 lg:grid-cols-[1.12fr_.88fr]">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6"><span /> A field guide for curious makers</p>
            <h1 className="font-heading text-[clamp(3.25rem,7vw,7rem)] font-medium leading-[.9] tracking-[-0.055em]">
              Learn the craft.<br />Make it <em className="font-normal text-primary">your own.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              An encyclopedia for the hands-on arts—starting with a thoughtful guide to cooking, from first principles to finished plates.
            </p>
            <form onSubmit={submitSearch} className="relative mt-9 flex max-w-2xl items-center gap-2 rounded-[1.35rem] border border-border bg-card p-2 shadow-[0_18px_50px_rgba(79,61,44,.10)]">
              <Search className="ml-3 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <Input value={query} onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} className="h-12 border-0 bg-transparent px-2 text-[15px] shadow-none focus-visible:ring-0" placeholder="Search a technique, ingredient, or question…" aria-label="Search the atlas" />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary"><X className="size-4" /></button>}
              <Button type="submit" className="h-11 rounded-[.95rem] px-5">Explore</Button>
              {searchOpen && (
                <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[1.25rem] border border-border bg-card p-2 shadow-[0_24px_70px_rgba(60,44,31,.18)]">
                  <div className="flex items-center justify-between px-3 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[.15em] text-muted-foreground"><span>{query ? 'Search results' : 'Popular starting points'}</span><button type="button" onClick={() => setSearchOpen(false)} className="rounded-full p-1 hover:bg-secondary" aria-label="Close search results"><X className="size-3.5" /></button></div>
                  {results.length > 0 ? results.map((item) => (
                    <button key={item.title} type="button" onClick={() => { setQuery(item.title); setSearchOpen(false); }} className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left hover:bg-secondary">
                      <span><span className="block text-[10px] font-bold uppercase tracking-[.13em] text-primary">{item.type}</span><strong className="mt-1 block font-heading text-lg font-medium">{item.title}</strong><span className="mt-1 block text-xs text-muted-foreground">{item.note}</span></span>
                      <ArrowRight className="size-4 text-muted-foreground" />
                    </button>
                  )) : <p className="px-3 py-7 text-center text-sm text-muted-foreground">No exact match yet. Try a broader word like “sauce” or “lentils”.</p>}
                </div>
              )}
            </form>
            <p className="mt-3 text-xs text-muted-foreground">Try “why won’t my sauce thicken?” or “what can I make with lentils?”</p>
          </div>

          <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-[#cab39a] p-6 shadow-[0_24px_70px_rgba(70,53,36,.12)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.6),transparent_38%),linear-gradient(145deg,rgba(95,72,50,.03),rgba(75,48,30,.18))]" />
            <div className="absolute -right-14 -top-12 size-56 rounded-full border-[28px] border-[#efe4d3]/75" />
            <div className="absolute bottom-8 left-9 right-9 top-24 rotate-[-2deg] rounded-[1.5rem] bg-[#f6f0e5] p-7 shadow-[0_24px_50px_rgba(63,43,27,.18)]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#dde4d7] px-3 py-1 text-[11px] font-bold uppercase tracking-[.14em] text-[#4d6350]">Today’s practice</span>
                <span className="font-heading text-4xl text-[#c86f4c]">01</span>
              </div>
              <div className="mt-12 grid grid-cols-[86px_1fr] items-center gap-5">
                <div className="grid size-[86px] place-items-center rounded-full border border-[#dcccb8] bg-[#ead8bd]"><Flame className="size-8 text-[#a95338]" /></div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-muted-foreground">Foundation</p>
                  <h2 className="mt-2 font-heading text-4xl leading-none">Mastering heat</h2>
                </div>
              </div>
              <p className="mt-8 border-t border-[#ded2c3] pt-6 text-[15px] leading-7 text-[#655c50]">
                Learn to read the pan, control browning, and understand why temperature—not time—is the cook’s best guide.
              </p>
              <div className="mt-7 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-[#74695d]"><Clock3 className="size-4" /> 14 min</span>
                <span className="flex items-center gap-2 font-semibold text-[#8e4934]">Start lesson <ArrowRight className="size-4" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4"><span /> Browse the atlas</p>
            <h2 className="font-heading text-4xl tracking-[-.035em] sm:text-5xl">Four crafts, one curious mind.</h2>
          </div>
          <a href="#subjects" className="flex items-center gap-2 text-sm font-semibold text-primary">View all subjects <ArrowRight className="size-4" /></a>
        </div>
        <div id="subjects" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <article key={subject.name} className="group rounded-[1.5rem] border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(69,51,34,.10)]">
                <div className={`relative grid h-48 place-items-center overflow-hidden rounded-[1.1rem] ${subject.tone}`}>
                  <div className="absolute inset-3 rounded-[.8rem] border border-white/25" />
                  <Icon className="size-14 stroke-[1.25] transition-transform duration-300 group-hover:scale-110" />
                </div>
                <div className="flex items-center justify-between px-2 pb-2 pt-5">
                  <div><h3 className="font-heading text-2xl">{subject.name}</h3><p className="mt-1 text-xs text-muted-foreground">{subject.count}</p></div>
                  <span className="grid size-9 place-items-center rounded-full border border-border transition-colors group-hover:bg-primary group-hover:text-primary-foreground"><ArrowRight className="size-4" /></span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1360px] px-5 pb-16 lg:px-0 lg:pb-24" aria-label="Featured cooking guide">
        <article className="grid overflow-hidden rounded-[2rem] bg-[#2f3f36] text-[#fbf7ef] lg:grid-cols-[1.08fr_.92fr]">
          <div className="relative min-h-[360px] overflow-hidden lg:min-h-[540px]">
            <img
              src="https://images.unsplash.com/photo-1766431066286-58be7d3a6ac8?auto=format&fit=crop&fm=jpg&q=84&w=1800"
              alt="Warm kitchen counter arranged with cooking ingredients and utensils"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#27342d]/45 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 rounded-full bg-[#fff9ef]/92 px-4 py-2 text-xs font-semibold text-[#2d3d34] backdrop-blur">Featured field guide</span>
          </div>
          <div className="flex flex-col justify-between p-8 lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#c7d2c6]">From principle to plate · 32 min</p>
              <h2 className="mt-8 font-heading text-5xl leading-[.94] tracking-[-.04em] lg:text-6xl">How to build flavor in layers.</h2>
              <p className="mt-6 max-w-lg leading-7 text-[#d5ddd4]">Salt, fat, acid, aroma, and heat each have a moment. Learn how cooks sequence them to create food that tastes considered—not complicated.</p>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-3">
              <Button className="h-11 rounded-full bg-[#f5e9d5] px-6 text-[#304239] hover:bg-white">Read the field guide <ArrowRight data-icon="inline-end" /></Button>
              <span className="text-xs text-[#b9c5bb]">Includes 3 practical exercises</span>
            </div>
          </div>
        </article>
      </section>

      <section id="learn" className="border-y border-border bg-[#e7dfd1] px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-5"><span /> Cooking foundations</p>
            <h2 className="max-w-md font-heading text-5xl leading-[.98] tracking-[-.045em]">Learn the ideas behind every recipe.</h2>
            <p className="mt-6 max-w-md leading-7 text-muted-foreground">Build intuition through short field notes, visual lessons, and practical exercises that connect technique to outcome.</p>
            <Button variant="outline" size="lg" className="mt-7 rounded-full bg-transparent px-5">See the learning path <ArrowRight data-icon="inline-end" /></Button>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[1.7rem] border border-[#cfc3b2] bg-[#cfc3b2] sm:grid-cols-2">
            {topics.map((topic, index) => (
              <article key={topic.label} className="group min-h-52 bg-[#f5efe5] p-7 transition-colors hover:bg-[#fffaf1]">
                <div className="flex items-start justify-between"><span className="font-heading text-4xl text-[#c5a98d]">{topic.icon}</span><ArrowRight className="size-5 text-[#a45e43] transition-transform group-hover:translate-x-1" /></div>
                <h3 className="mt-12 font-heading text-3xl">{topic.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{topic.detail}</p>
                {index === 0 && <span className="mt-5 inline-flex rounded-full bg-[#dfe5da] px-3 py-1 text-[10px] font-bold uppercase tracking-[.13em] text-[#556a55]">Start here</span>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="make" className="mx-auto grid max-w-[1360px] gap-10 px-5 py-16 lg:grid-cols-2 lg:px-0 lg:py-24">
        <div className="rounded-[2rem] bg-[#35483e] p-8 text-[#fbf7ef] lg:p-12">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#c9d4c8]">Make something tonight</p>
          <h2 className="mt-7 max-w-lg font-heading text-5xl leading-none tracking-[-.04em]">Cook by what you have, not what you lack.</h2>
          <p className="mt-6 max-w-lg leading-7 text-[#d4ddd2]">Add a few ingredients from your kitchen and discover recipes, substitutions, and flexible techniques that fit.</p>
          <div className="mt-9 flex flex-wrap gap-2">
            {ingredients.map((item) => <button type="button" onClick={() => setIngredients((items) => items.filter((ingredient) => ingredient !== item))} key={item} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-sm transition-colors hover:bg-white/15">{item} <X className="size-3" /></button>)}
          </div>
          <form onSubmit={addIngredient} className="mt-4 flex max-w-md gap-2">
            <Input value={newIngredient} onChange={(event) => setNewIngredient(event.target.value)} className="h-11 border-white/20 bg-white/8 text-[#fbf7ef] placeholder:text-[#aebbb1]" placeholder="Add another ingredient…" aria-label="Add ingredient" />
            <Button type="submit" variant="outline" className="size-11 rounded-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white" aria-label="Add ingredient"><Plus /></Button>
          </form>
          <Button onClick={() => setQuery(`recipes with ${ingredients.join(', ')}`)} className="mt-7 h-11 rounded-full bg-[#f5e9d5] px-6 text-[#304239] hover:bg-white">Find {Math.max(3, ingredients.length * 3)} ideas <ArrowRight data-icon="inline-end" /></Button>
        </div>
        <div id="tools" className="rounded-[2rem] border border-border bg-card p-8 lg:p-12">
          <p className="eyebrow mb-5"><span /> Quick tool</p>
          <h2 className="font-heading text-5xl leading-none tracking-[-.04em]">Scale any recipe.</h2>
          <p className="mt-5 max-w-lg leading-7 text-muted-foreground">Adjust servings, convert measurements, and keep ingredient ratios accurate.</p>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-secondary p-4 text-sm text-muted-foreground">Original servings <strong className="mt-2 block font-heading text-3xl font-medium text-foreground">4</strong></div>
            <div className="rounded-2xl bg-secondary p-4 text-sm text-muted-foreground">
              I’m cooking for
              <span className="mt-2 flex items-center justify-between">
                <button type="button" onClick={() => setServings((value) => Math.max(1, value - 1))} aria-label="Decrease servings" className="grid size-8 place-items-center rounded-full border border-border bg-card hover:bg-background"><Minus className="size-3.5" /></button>
                <strong className="font-heading text-3xl font-medium text-primary">{servings}</strong>
                <button type="button" onClick={() => setServings((value) => Math.min(24, value + 1))} aria-label="Increase servings" className="grid size-8 place-items-center rounded-full border border-border bg-card hover:bg-background"><Plus className="size-3.5" /></button>
              </span>
            </div>
          </div>
          <div className="mt-6 divide-y divide-border rounded-xl border border-border px-4">
            {scaledRecipe.map((item) => <div key={item.name} className="flex items-center justify-between py-3 text-sm"><span className="capitalize text-muted-foreground">{item.name}</span><strong>{Math.round(item.amount * servings / 4)} {item.unit}</strong></div>)}
          </div>
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-dashed border-border px-4 py-3 text-sm text-muted-foreground"><Play className="size-4 text-primary" /> Ratios update as you change servings</div>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-8 lg:px-10">
        <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>Making Atlas — a living field guide for curious hands.</p><p>Cooking image by <a className="underline underline-offset-4 hover:text-foreground" href="https://unsplash.com/photos/5bRAOKhj_1Q" target="_blank" rel="noreferrer">Annie Spratt</a> · Photography, video, and drawing next.</p>
        </div>
      </footer>
    </main>
  );
}
