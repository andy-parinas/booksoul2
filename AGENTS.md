<laravel-boost-guidelines>
=== .ai/booksoul-design-system rules ===

# BookSoul — UI Design System Guidelines

> **For IDE AI agents and MCP tools.** Reference this file when building any new page, component, or feature for the BookSoul application. All visual decisions should align with what is documented here.

---

## ⚠️ Critical: Mockup Files vs Production

Three HTML mockup files exist as visual references:
- `booksoul-login.html`
- `booksoul-mybooks.html`
- `booksoul-profile.html`

**These are design mockups only. Do NOT copy their implementation patterns.**

| Mockup (do not copy) | Production equivalent |
|---|---|
| `<script src="https://cdn.tailwindcss.com">` | Compiled Tailwind via Vite |
| Inline `tailwind.config` inside `<script>` | `tailwind.config.js` at project root |
| `onclick="handler()"` vanilla JS | React event handlers / Inertia `router` |
| Hardcoded static data | Props from Inertia / Laravel controller |
| `<style>` blocks in HTML | `resources/css/app.css` |

The mockups are the **source of truth for visual design only** — colors, spacing, typography, component shapes, and animations.

---

## 1. Tech Stack

| Layer | Technology |
|---|---|
| Backend | Laravel 11+ |
| Frontend Bridge | Inertia.js |
| UI | React (TypeScript) |
| Styling | Tailwind CSS (compiled, NOT CDN) |
| ORM | Eloquent |

---

## 2. Color System

Define all colors in `tailwind.config.js` under `theme.extend.colors`. **Never use raw hex values in className strings.**

```js
// tailwind.config.js
colors: {
  ink:   '#0E0D0B',  // Page/body background — darkest layer
  parch: '#F5F0E8',  // Primary text — warm off-white, never pure white
  amber: '#C8873A',  // Primary accent: CTAs, borders, active states, highlights
  ember: '#E85D3A',  // Destructive / warning (remove, DNF, errors)
  sage:  '#4A7C6A',  // Success / positive (read status, pulse dot)
  dust:  '#8C8075',  // Muted/secondary text, placeholders, labels
  panel: '#141210',  // Drawer, sidebar, nested panel backgrounds
  card:  '#1A1815',  // Card backgrounds
}
```

### Color Usage Rules

- **`ink`** — always the outermost background (`bg-ink` on `<body>`)
- **`parch`** — all primary readable text
- **`amber`** — primary CTA buttons, active/focus borders, link highlights, eyebrow labels, star ratings
- **`ember`** — destructive actions only (remove, delete, DNF badge)
- **`sage`** — read status badge, the animated pulse dot in nav
- **`dust`** — secondary text, metadata, placeholders, muted labels
- **`panel`** — drawer and sidebar backgrounds (slightly lighter than `ink`)
- **`card`** — rec-card gradient base (see CSS classes section)
- Never use Tailwind default palette (`blue-500`, `gray-300`, etc.)

---

## 3. Typography

### Font Families

Configure in `tailwind.config.js`:

```js
fontFamily: {
  display: ['"Playfair Display"', 'serif'],
  body:    ['"DM Sans"', 'sans-serif'],
  mono:    ['"DM Mono"', 'monospace'],
}
```

Load from Google Fonts in the root layout:

```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
```

### When to use each font

| Font | Token | Use for |
|---|---|---|
| Playfair Display | `font-display` | Page titles, section headings, book titles, hero text, card titles. Always serif. |
| DM Sans | `font-body` | Body copy, descriptions, form inputs, button labels, nav links. This is the default. |
| DM Mono | `font-mono` | Tags, filter buttons, status pills, stats numbers, metadata, eyebrow labels, timestamps. |

### Type Scale Patterns

```tsx
// Page H1
<h1 className="font-display text-4xl md:text-5xl font-black text-parch leading-tight">
  My <em className="text-amber">Books</em>
</h1>

// Eyebrow label (always above H1)
<p className="text-xs font-mono text-amber tracking-widest uppercase mb-1.5 flex items-center gap-2">
  <span className="block w-4 h-px bg-amber" />
  Reading Library
</p>

// Section heading
<h2 className="font-display text-2xl font-bold text-parch">

// Card title
<h4 className="font-display font-bold text-parch text-xs leading-tight line-clamp-2">

// Muted metadata / label
<p className="text-dust text-[10px] font-mono">

// Section stat number
<div className="font-display font-bold text-amber text-xl leading-none">
```

---

## 4. Custom CSS Classes

These **must** live in `resources/css/app.css`. They cannot be replicated with Tailwind utilities alone.

### `rec-card`

Standard card component. Used on book cards, stat panels, banners, modals.

```css
.rec-card {
  background: linear-gradient(135deg, #1A1815 0%, #141210 100%);
  border: 1px solid rgba(200,135,58,0.15);
  transition: border-color 0.25s ease, transform 0.25s ease;
}
.rec-card:hover {
  border-color: rgba(200,135,58,0.45);
  transform: translateY(-3px);
}
```

### `book-card`

Applied **in addition to** `rec-card` on book cover grid items. Stronger lift on hover.

```css
.book-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.book-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
}
```

### `share-card`

Special card used on profile page with rotating conic-gradient border.

```css
.share-card {
  background: linear-gradient(135deg, #1C1108 0%, #0E0D0B 50%, #12100A 100%);
  border: 1px solid rgba(200,135,58,0.30);
  position: relative;
  overflow: hidden;
}
.share-card::after {
  content: '';
  position: absolute; top: -50%; left: -50%;
  width: 200%; height: 200%;
  background: conic-gradient(transparent 270deg, rgba(200,135,58,0.05) 360deg);
  animation: spin 8s linear infinite;
  pointer-events: none;
}
```

### `field`

All form inputs, selects, textareas.

```css
.field {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.10);
  color: #F5F0E8;
  transition: border-color 0.2s;
}
.field:focus { outline: none; border-color: #C8873A; }
.field::placeholder { color: #5a554e; }
```

### `filter-btn`

Status filter buttons (All / Read / Reading / DNF / Wishlist).

```css
.filter-btn        { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10); transition: all 0.2s; }
.filter-btn:hover  { border-color: rgba(200,135,58,0.35); color: #C8873A; }
.filter-btn.active { background: rgba(200,135,58,0.15); border-color: rgba(200,135,58,0.40); color: #C8873A; }
```

### `tab-btn`

Top nav links.

```css
.tab-btn { border-bottom: 2px solid transparent; transition: border-color 0.2s, color 0.2s; }
.tab-btn.active { border-color: #C8873A; color: #C8873A; }
```

### `tag`

Small metadata chips: genres, categories, misc labels.

```css
.tag { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.10); }
```

### `divider`

Horizontal amber-fade separator between sections.

```css
.divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(200,135,58,0.25), transparent); }
```

### `archetype-ring` / `archetype-inner`

Conic-gradient logo ring used in nav and profile avatar.

```css
.archetype-ring {
  background: conic-gradient(#C8873A 0% 35%, #4A7C6A 35% 58%, #E85D3A 58% 74%, #8C8075 74% 100%);
  border-radius: 50%;
  padding: 3px;
}
.archetype-inner {
  background: #0E0D0B;
  border-radius: 50%;
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
}
```

### Status Badge Classes

Used on all reading status pills.

```css
.status-read     { background: rgba(74,124,106,0.18);  color: #6BB89A; border: 1px solid rgba(74,124,106,0.25); }
.status-reading  { background: rgba(200,135,58,0.18);  color: #D4973F; border: 1px solid rgba(200,135,58,0.25); }
.status-dnf      { background: rgba(232,93,58,0.15);   color: #E88060; border: 1px solid rgba(232,93,58,0.20); }
.status-wishlist { background: rgba(140,128,117,0.15); color: #A09080; border: 1px solid rgba(140,128,117,0.20); }
```

### `modal-backdrop`

Overlay behind modals and drawers.

```css
.modal-backdrop { background: rgba(10,9,8,0.85); backdrop-filter: blur(8px); }
```

### `pulse-dot`

Animated green dot used in the nav bar.

```css
.pulse-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #4A7C6A;
  animation: pulseDot 2s ease-in-out infinite;
}
```

### `trait-fill` / `trait-fill-muted`

Animated progress bars on the profile page.

```css
.trait-fill {
  height: 3px; border-radius: 2px;
  background: linear-gradient(90deg, #C8873A, #E85D3A);
  transition: width 1.2s cubic-bezier(0.16,1,0.3,1);
}
.trait-fill-muted {
  height: 3px; border-radius: 2px;
  background: linear-gradient(90deg, #5a554e, #6b6560);
  transition: width 1.2s cubic-bezier(0.16,1,0.3,1);
}
```

### `ai-badge`

Badge indicating AI-generated content.

```css
.ai-badge {
  background: rgba(74,124,106,0.15);
  border: 1px solid rgba(74,124,106,0.25);
  color: #6BB89A;
}
```

### `null-chip`

For fields that are null / still generating.

```css
.null-chip {
  background: rgba(255,255,255,0.04);
  border: 1px dashed rgba(255,255,255,0.12);
  color: #5A5248;
}
```

### Noise overlay (global, on `body::before`)

Subtle grain texture. Must be in the root layout.

```css
body::before {
  content: '';
  position: fixed; inset: 0; z-index: 0; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.35;
}
```

---

## 5. Animations

Configure in `tailwind.config.js`:

```js
animation: {
  'fade-up':   'fadeUp 0.7s ease both',
  'fade-up-2': 'fadeUp 0.7s ease 0.1s both',
  'fade-up-3': 'fadeUp 0.7s ease 0.2s both',
  'fade-up-4': 'fadeUp 0.7s ease 0.3s both',
  'fade-up-5': 'fadeUp 0.7s ease 0.45s both',
  'pulse-dot': 'pulseDot 2s ease-in-out infinite',
},
keyframes: {
  fadeUp: {
    '0%':   { opacity: '0', transform: 'translateY(18px)' },
    '100%': { opacity: '1', transform: 'translateY(0)' },
  },
  pulseDot: {
    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
    '50%':      { opacity: '0.5', transform: 'scale(0.8)' },
  },
},
```

### Stagger pattern for page entrance

Apply in order, top to bottom, on each major section:

| Class | Delay | Apply to |
|---|---|---|
| `animate-fade-up` | 0s | Page header |
| `animate-fade-up-2` | 0.1s | Banner / stats row |
| `animate-fade-up-3` | 0.2s | Filters / controls |
| `animate-fade-up-4` | 0.3s | Content grid / list |
| `animate-fade-up-5` | 0.45s | Last section / pagination |

---

## 6. Box Shadows

```js
boxShadow: {
  amber: '0 8px 28px rgba(200,135,58,0.28)', // Primary CTA hover shadow
  book:  '0 20px 40px rgba(0,0,0,0.5)',       // Book card hover shadow
}
```

---

## 7. Page Layout Shell

Every page follows this structure:

```tsx
<AppLayout>
  <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pb-28 pt-8">

    {/* 1. Page Header — animate-fade-up */}
    <div className="animate-fade-up flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
      <div>
        <p className="text-xs font-mono text-amber tracking-widest uppercase mb-1.5 flex items-center gap-2">
          <span className="block w-4 h-px bg-amber" />
          Section Label
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-black text-parch leading-tight">
          Page <em className="text-amber">Title</em>
        </h1>
      </div>
      <PrimaryButton>Action</PrimaryButton>
    </div>

    {/* 2. Banner / Stats — animate-fade-up-2 */}

    {/* 3. Filters / Controls — animate-fade-up-3 */}

    {/* 4. Content — animate-fade-up-4 */}

    {/* 5. Pagination */}

  </main>
</AppLayout>
```

---

## 8. Navigation

### Top Nav (persistent, sticky)

```tsx
<nav className="relative z-20 flex items-center justify-between
                px-6 md:px-12 py-4 border-b border-white/5
                bg-ink/80 backdrop-blur-md sticky top-0">

  {/* Logo */}
  <div className="flex items-center gap-3">
    <div className="archetype-ring w-8 h-8 flex-shrink-0">
      <div className="archetype-inner text-sm">📖</div>
    </div>
    <span className="font-display font-bold text-lg text-parch tracking-tight">BookSoul</span>
  </div>

  {/* Desktop tabs — hidden on mobile */}
  <div className="hidden md:flex items-center gap-8 text-sm font-body text-dust">
    <a href="#" className="tab-btn pb-1">My Profile</a>
    <a href="#" className="tab-btn active pb-1">My Books</a>
    <a href="#" className="tab-btn pb-1">Discover</a>
    <a href="#" className="tab-btn pb-1">Share</a>
  </div>

  {/* Right — user info + avatar */}
  <div className="flex items-center gap-3">
    <div className="pulse-dot hidden md:block" />
    <span className="text-xs text-dust hidden md:block font-mono">34 books</span>
    <div className="w-8 h-8 rounded-full bg-amber/20 border border-amber/40
                    flex items-center justify-center text-amber text-sm font-bold">
      A
    </div>
  </div>
</nav>
```

### Mobile Bottom Nav (`md:hidden`)

Four tabs: Profile, Books, Discover, Share.

```tsx
<nav className="fixed bottom-0 left-0 right-0 z-20 md:hidden
                flex border-t border-white/5 bg-ink/95 backdrop-blur-md">
  <a href="#" className="flex-1 py-3.5 flex flex-col items-center gap-1">
    <span className="text-dust text-base">👤</span>
    <span className="text-[10px] text-dust">Profile</span>
  </a>
  {/* ... repeat for Books, Discover, Share */}
</nav>
```

---

## 9. Component Patterns

### Primary CTA Button

```tsx
<button className="flex items-center gap-2.5 bg-amber hover:bg-amber/90
                   text-ink font-semibold text-sm px-5 py-3 rounded-xl
                   hover:shadow-amber hover:-translate-y-px active:translate-y-0
                   transition-all duration-200 relative overflow-hidden">
  <span className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent pointer-events-none" />
  Button Label
</button>
```

### Ghost / Secondary Button

```tsx
<button className="bg-white/5 border border-white/10 text-dust
                   hover:text-parch hover:border-white/20
                   font-body text-sm py-3 px-5 rounded-xl transition-all duration-200">
  Cancel
</button>
```

### Destructive Button

```tsx
<button className="w-full bg-ember/10 border border-ember/20 text-ember
                   hover:bg-ember/20 text-sm py-2.5 rounded-xl transition-all duration-200">
  Remove from Library
</button>
```

### Icon Button (close / dismiss)

```tsx
<button className="w-8 h-8 rounded-lg bg-white/5 border border-white/10
                   flex items-center justify-center text-dust hover:text-parch
                   hover:border-amber/30 transition-all duration-200 text-lg">
  ×
</button>
```

### Form Controls

All use the `.field` CSS class:

```tsx
<input className="field w-full rounded-xl px-4 py-3 text-sm" />
<select className="field w-full rounded-xl px-4 py-3 text-sm cursor-pointer" />
<textarea className="field w-full rounded-xl px-4 py-3 text-sm resize-none" />
```

### Book Card (Grid)

```tsx
<div className="book-card rec-card rounded-xl overflow-hidden cursor-pointer group">
  <div className="aspect-[2/3] relative overflow-hidden">
    <img
      src={book.cover_url}
      alt={book.title}
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
    />
    <div className="absolute top-2 right-2">
      <span className={`status-${book.pivot.status} text-[9px] font-mono px-2 py-0.5 rounded-full`}>
        {book.pivot.status}
      </span>
    </div>
  </div>
  <div className="p-3">
    <h4 className="font-display font-bold text-parch text-xs leading-tight line-clamp-2 mb-0.5">
      {book.title}
    </h4>
    <p className="text-dust text-[10px] line-clamp-1 mb-1.5">{book.author}</p>
    <div className="flex items-center justify-between">
      {/* Star rating */}
      <span className="tag text-[9px] font-mono px-1.5 py-0.5 rounded text-dust">
        {book.genres[0]?.name}
      </span>
    </div>
  </div>
</div>
```

### Book Card (List Row)

```tsx
<div className="book-card rec-card rounded-xl p-4 flex items-center gap-4 group cursor-pointer">
  <div className="w-10 h-14 rounded-lg flex-shrink-0 overflow-hidden">
    <img src={book.cover_url} className="w-full h-full object-cover" />
  </div>
  <div className="flex-1 min-w-0">
    <div className="flex items-start justify-between gap-3 mb-0.5">
      <h4 className="font-display font-bold text-parch text-sm leading-tight">{book.title}</h4>
      <span className={`status-${book.pivot.status} text-[9px] font-mono px-2 py-0.5 rounded-full flex-shrink-0`}>
        {book.pivot.status}
      </span>
    </div>
    <p className="text-dust text-xs mb-1.5">{book.author}</p>
    {book.pivot.review && (
      <p className="text-dust/70 text-xs italic line-clamp-1">"{book.pivot.review}"</p>
    )}
  </div>
</div>
```

### Grid Layout (Book Grid)

```tsx
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
```

### Reading Goal Banner

```tsx
<div className="rec-card rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center gap-5">
  {/* Progress ring SVG */}
  <div className="relative flex-shrink-0">
    <svg width="72" height="72" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
      <circle cx="36" cy="36" r="30" fill="none" stroke="#C8873A" strokeWidth="5"
              strokeLinecap="round" strokeDasharray="188.5"
              strokeDashoffset={188.5 - (188.5 * progress)}
              className="progress-ring-circle" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <span className="font-display font-bold text-amber text-lg leading-none">{booksRead}</span>
      <span className="text-dust text-[9px] mt-0.5">/ {goal}</span>
    </div>
  </div>

  {/* Text */}
  <div className="flex-1 text-center sm:text-left">
    <p className="font-display font-bold text-parch text-lg leading-tight mb-0.5">2025 Reading Goal</p>
    <p className="text-dust text-sm">...</p>
  </div>

  {/* Stats columns */}
  <div className="flex gap-4 flex-shrink-0">
    <div className="text-center">
      <div className="font-display font-bold text-amber text-xl leading-none">{toGo}</div>
      <div className="text-dust text-[10px] mt-1 font-mono">to go</div>
    </div>
    <div className="w-px bg-white/10" />
    {/* repeat for avg rating, genres */}
  </div>
</div>
```

### Modal

```tsx
<div className="fixed inset-0 z-50 flex items-center justify-center p-4">
  <div className="modal-backdrop absolute inset-0" onClick={onClose} />
  <div className="relative z-10 w-full max-w-lg rec-card rounded-2xl p-6 md:p-8 animate-fade-up">
    {/* Modal header */}
    <div className="flex items-center justify-between mb-6">
      <div>
        <p className="text-xs font-mono text-amber tracking-widest uppercase mb-1">Context</p>
        <h2 className="font-display text-2xl font-bold text-parch">Modal Title</h2>
      </div>
      <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/5 border border-white/10
                                            flex items-center justify-center text-dust hover:text-parch
                                            hover:border-amber/30 transition-all duration-200 text-lg">×</button>
    </div>
    {/* content */}
  </div>
</div>
```

### Side Drawer

```tsx
<div
  id="book-drawer"
  className="fixed right-0 top-0 bottom-0 z-40 w-full max-w-sm
             bg-panel border-l border-amber/15 overflow-y-auto
             translate-x-full transition-transform duration-300 ease-out"
>
  <div className="p-6">{/* content */}</div>
</div>
<div id="drawer-backdrop" className="fixed inset-0 z-30 modal-backdrop hidden" />
```

Open/close via plain JS (avoids framework lifecycle issues on navigation):

```ts
// Open
document.getElementById('book-drawer')!.classList.remove('translate-x-full');
document.getElementById('drawer-backdrop')!.classList.remove('hidden');

// Close
document.getElementById('book-drawer')!.classList.add('translate-x-full');
document.getElementById('drawer-backdrop')!.classList.add('hidden');

// Event-based (from book card clicks)
window.dispatchEvent(new CustomEvent('open-drawer', { detail: { book } }));
window.addEventListener('open-drawer', (e) => openDrawer(e.detail.book));
```

### Status Filter Buttons

```tsx
{(['all', 'read', 'reading', 'dnf', 'wishlist'] as const).map(s => (
  <button
    key={s}
    onClick={() => onStatusChange(s)}
    className={`filter-btn text-xs font-mono px-3 py-1.5 rounded-lg ${status === s ? 'active' : 'text-dust'}`}
  >
    {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
    <span className="ml-1 text-dust">{bookCounts[s] ?? 0}</span>
  </button>
))}
```

### Genre Chip Row

```tsx
<div className="flex gap-2 mb-7 overflow-x-auto pb-1">
  {genres.map(genre => (
    <button
      key={genre}
      className="tag text-xs font-mono px-3 py-1.5 rounded-full whitespace-nowrap text-dust hover:text-parch transition-colors"
    >
      {genre}
    </button>
  ))}
</div>
```

### Sort Select

```tsx
<select
  value={sortValue}
  onChange={e => onSortChange(e.target.value)}
  className="field text-xs font-mono px-3 py-1.5 rounded-lg cursor-pointer"
>
  <option value="created_at|desc">Recently Added</option>
  <option value="rating|desc">Highest Rated</option>
  <option value="title|asc">Title A–Z</option>
  <option value="title|desc">Title Z–A</option>
  <option value="author|asc">Author A–Z</option>
  <option value="author|desc">Author Z–A</option>
</select>
```

### Grid / List View Toggle

```tsx
<div className="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
  <button
    onClick={() => onViewTypeChange('grid')}
    className={`view-btn p-2 transition-all ${viewType === 'grid' ? 'active' : 'text-dust'}`}
  >
    {/* Grid icon SVG */}
  </button>
  <button
    onClick={() => onViewTypeChange('list')}
    className={`view-btn p-2 transition-all ${viewType === 'list' ? 'active' : 'text-dust'}`}
  >
    {/* List icon SVG */}
  </button>
</div>
```

### Empty State

```tsx
<div className="text-center py-20">
  <div className="text-6xl mb-5 animate-[float_3s_ease-in-out_infinite]">📚</div>
  <h3 className="font-display text-2xl font-bold text-parch mb-2">No books found</h3>
  <p className="text-dust text-sm mb-6">Try a different search or filter, or add a new book.</p>
  <PrimaryButton>+ Add Your First Book</PrimaryButton>
</div>
```

### Trait / Progress Bar (Profile page)

```tsx
<div>
  <div className="flex justify-between text-sm mb-2">
    <span className="text-parch">{label}</span>
    <span className={`font-mono text-xs ${value >= 70 ? 'text-amber font-bold' : 'text-dust'}`}>{value}%</span>
  </div>
  <div className="h-0.5 bg-white/5 rounded-full">
    <div className={value >= 70 ? 'trait-fill' : 'trait-fill-muted'} style={{ width: `${value}%` }} />
  </div>
</div>
```

---

## 10. Inertia + Laravel Conventions

### Filtering & Sorting (server-side)

All filters must use `router.get()`. Never use `useState` for values that affect the query.

```ts
const applyFilter = (params: Record<string, string>) => {
  router.get(
    route('mybooks'),
    { ...filters, ...params },
    { preserveState: true, replace: true }
  );
};
```

### Pagination

Use `router.visit()` — the paginator URL already contains all active filters via `withQueryString()`.

```ts
function handlePageClick(url: string | null) {
  if (!url) return;
  router.visit(url, { preserveState: true, preserveScroll: true });
}
```

### Always pass filters back from the controller

```php
// Laravel controller
return inertia('MyBooks/Index', [
    'userBooks' => $books->withQueryString()->paginate(12),
    'filters'   => $request->only(['search', 'status', 'sort']),
]);
```

```ts
// React page props
interface Props {
  userBooks: PaginatedUserBooks;
  filters: {
    search?: string;
    status?: string;
    sort?: string;
  };
}
```

### View type stays local

Grid/list toggle is UI-only — use `useState`, no server round-trip:

```ts
const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
```

### Search debounce

```ts
const handleSearch = useCallback(
  debounce((value: string) => {
    router.get(route('mybooks'), { ...filters, search: value }, { preserveState: true, replace: true });
  }, 300),
  [filters]
);
```

---

## 11. Laravel Backend Conventions

### Pivot fields for UserBook

Always use `withPivot()` and `withTimestamps()` on the relationship:

```php
public function books(): BelongsToMany
{
    return $this->belongsToMany(Book::class, 'user_books', 'user_id', 'book_id')
                ->withPivot('status', 'rating', 'review')
                ->withTimestamps();
}
```

### Sorting pivot fields

Use a correlated subquery (avoids double-join issues with Eloquent):

```php
$pivotFields = ['rating', 'status', 'created_at'];

->when(in_array($sortBy, $pivotFields), function ($query) use ($sortBy, $sortDirection) {
    $query->orderBy(
        DB::raw('(SELECT "' . $sortBy . '" FROM "user_books"
                  WHERE "user_books"."book_id" = "books"."id"
                  AND "user_books"."user_id" = ' . Auth::id() . ')'),
        $sortDirection
    );
}, function ($query) use ($sortBy, $sortDirection) {
    $query->orderBy($sortBy, $sortDirection);
})
```

### Filtering by pivot status

Reference the already-joined pivot table directly — do NOT use `wherePivot()` as it causes a double join:

```php
->when($status !== 'all', fn($q) => $q->where('user_books.status', $status))
```

### Sort value format

Sort is encoded as `field|direction` in a single string, parsed on use:

```php
[$sortBy, $sortDirection] = explode('|', $request->sort ?? 'created_at|desc');
```

---

## 12. Page Inventory

### Login (`/login` → `Auth/Login`)

- Two-column: left = editorial branding panel with book spines; right = auth form
- Book spines use `writing-mode: vertical-rl` and `transform: rotate(180deg)`
- Left panel has ambient amber radial glow blob
- Form fields use `.field` class

### My Books (`/my-books` → `MyBooks/Index`)

- Page header + Add Book CTA
- Reading Goal Banner with SVG progress ring
- Search input + Status filters + Sort select + Grid/List toggle
- Genre quick-filter chip row (horizontal scroll, `overflow-x-auto`)
- Grid view: `grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6`
- List view: horizontal rows with cover thumbnail, title, author, review snippet
- Add Book modal (centered overlay)
- Book Detail drawer (slides from right)
- Empty state with floating icon

### Profile (`/profile` → `Profile/Index`)

- Archetype hero card (`share-card`) with name, archetype type, summary, tags
- Reading stats sidebar card + Mood Palette color swatches
- Writing Style Affinity trait bars (AI scored)
- Emotional Reading Map trait bars (AI scored)
- Recent reads horizontal carousel
- Null/generating states use `.null-chip` class

---

## 13. Do's and Don'ts

### ✅ Do

- Use `font-display` for all headings and book titles
- Use `font-mono` for all metadata, stats, labels, tags, and filter buttons
- Apply staggered `animate-fade-up-*` classes on page sections
- Use `.rec-card` for any card/panel surface
- Use `.field` on all form inputs
- Use the amber eyebrow label pattern above every page H1
- Use `text-dust` for secondary/muted text, never `text-gray-*`
- Use `border-white/10` for subtle borders (not `border-gray-*`)
- Use `bg-white/5` for subtle hover backgrounds
- Keep all destructive actions styled with `ember` color

### ❌ Don't

- Don't use Tailwind default colors (`blue-*`, `gray-*`, `red-*`, etc.)
- Don't use pure white (`text-white`) — always use `text-parch`
- Don't use pure black backgrounds — always use `bg-ink` or `bg-panel`
- Don't add `font-display` to body copy or form labels
- Don't skip the noise overlay on new layouts
- Don't create cards without `rec-card` — it's the visual foundation
- Don't use `border-gray-*` — use `border-white/10` or `border-amber/15`
- Don't use `rounded-md` — use `rounded-xl` or `rounded-2xl` for cards/buttons
- Don't use `shadow-md` — use `shadow-amber` or `shadow-book`

=== foundation rules ===

# Laravel Boost Guidelines

The Laravel Boost guidelines are specifically curated by Laravel maintainers for this application. These guidelines should be followed closely to ensure the best experience when building Laravel applications.

## Foundational Context

This application is a Laravel application and its main Laravel ecosystems package & versions are below. You are an expert with them all. Ensure you abide by these specific packages & versions.

- php - 8.4
- inertiajs/inertia-laravel (INERTIA_LARAVEL) - v2
- laravel/fortify (FORTIFY) - v1
- laravel/framework (LARAVEL) - v13
- laravel/prompts (PROMPTS) - v0
- laravel/wayfinder (WAYFINDER) - v0
- laravel/boost (BOOST) - v2
- laravel/mcp (MCP) - v0
- laravel/pail (PAIL) - v1
- laravel/pint (PINT) - v1
- laravel/sail (SAIL) - v1
- pestphp/pest (PEST) - v4
- phpunit/phpunit (PHPUNIT) - v12
- @inertiajs/react (INERTIA_REACT) - v2
- react (REACT) - v19
- tailwindcss (TAILWINDCSS) - v4
- @laravel/vite-plugin-wayfinder (WAYFINDER_VITE) - v0
- eslint (ESLINT) - v9
- prettier (PRETTIER) - v3

## Skills Activation

This project has domain-specific skills available. You MUST activate the relevant skill whenever you work in that domain—don't wait until you're stuck.

- `laravel-best-practices` — Apply this skill whenever writing, reviewing, or refactoring Laravel PHP code. This includes creating or modifying controllers, models, migrations, form requests, policies, jobs, scheduled commands, service classes, and Eloquent queries. Triggers for N+1 and query performance issues, caching strategies, authorization and security patterns, validation, error handling, queue and job configuration, route definitions, and architectural decisions. Also use for Laravel code reviews and refactoring existing Laravel code to follow best practices. Covers any task involving Laravel backend PHP code patterns.
- `wayfinder-development` — Activates whenever referencing backend routes in frontend components. Use when importing from @/actions or @/routes, calling Laravel routes from TypeScript, or working with Wayfinder route functions.
- `pest-testing` — Use this skill for Pest PHP testing in Laravel projects only. Trigger whenever any test is being written, edited, fixed, or refactored — including fixing tests that broke after a code change, adding assertions, converting PHPUnit to Pest, adding datasets, and TDD workflows. Always activate when the user asks how to write something in Pest, mentions test files or directories (tests/Feature, tests/Unit, tests/Browser), or needs browser testing, smoke testing multiple pages for JS errors, or architecture tests. Covers: it()/expect() syntax, datasets, mocking, browser testing (visit/click/fill), smoke testing, arch(), Livewire component tests, RefreshDatabase, and all Pest 4 features. Do not use for factories, seeders, migrations, controllers, models, or non-test PHP code.
- `inertia-react-development` — Develops Inertia.js v2 React client-side applications. Activates when creating React pages, forms, or navigation; using <Link>, <Form>, useForm, or router; working with deferred props, prefetching, or polling; or when user mentions React with Inertia, React pages, React forms, or React navigation.
- `tailwindcss-development` — Always invoke when the user's message includes 'tailwind' in any form. Also invoke for: building responsive grid layouts (multi-column card grids, product grids), flex/grid page structures (dashboards with sidebars, fixed topbars, mobile-toggle navs), styling UI components (cards, tables, navbars, pricing sections, forms, inputs, badges), adding dark mode variants, fixing spacing or typography, and Tailwind v3/v4 work. The core use case: writing or fixing Tailwind utility classes in HTML templates (Blade, JSX, Vue). Skip for backend PHP logic, database queries, API routes, JavaScript with no HTML/CSS component, CSS file audits, build tool configuration, and vanilla CSS.
- `fortify-development` — ACTIVATE when the user works on authentication in Laravel. This includes login, registration, password reset, email verification, two-factor authentication (2FA/TOTP/QR codes/recovery codes), profile updates, password confirmation, or any auth-related routes and controllers. Activate when the user mentions Fortify, auth, authentication, login, register, signup, forgot password, verify email, 2FA, or references app/Actions/Fortify/, CreateNewUser, UpdateUserProfileInformation, FortifyServiceProvider, config/fortify.php, or auth guards. Fortify is the frontend-agnostic authentication backend for Laravel that registers all auth routes and controllers. Also activate when building SPA or headless authentication, customizing login redirects, overriding response contracts like LoginResponse, or configuring login throttling. Do NOT activate for Laravel Passport (OAuth2 API tokens), Socialite (OAuth social login), or non-auth Laravel features.

## Conventions

- You must follow all existing code conventions used in this application. When creating or editing a file, check sibling files for the correct structure, approach, and naming.
- Use descriptive names for variables and methods. For example, `isRegisteredForDiscounts`, not `discount()`.
- Check for existing components to reuse before writing a new one.

## Verification Scripts

- Do not create verification scripts or tinker when tests cover that functionality and prove they work. Unit and feature tests are more important.

## Application Structure & Architecture

- Stick to existing directory structure; don't create new base folders without approval.
- Do not change the application's dependencies without approval.

## Frontend Bundling

- If the user doesn't see a frontend change reflected in the UI, it could mean they need to run `npm run build`, `npm run dev`, or `composer run dev`. Ask them.

## Documentation Files

- You must only create documentation files if explicitly requested by the user.

## Replies

- Be concise in your explanations - focus on what's important rather than explaining obvious details.

=== boost rules ===

# Laravel Boost

## Tools

- Laravel Boost is an MCP server with tools designed specifically for this application. Prefer Boost tools over manual alternatives like shell commands or file reads.
- Use `database-query` to run read-only queries against the database instead of writing raw SQL in tinker.
- Use `database-schema` to inspect table structure before writing migrations or models.
- Use `get-absolute-url` to resolve the correct scheme, domain, and port for project URLs. Always use this before sharing a URL with the user.
- Use `browser-logs` to read browser logs, errors, and exceptions. Only recent logs are useful, ignore old entries.

## Searching Documentation (IMPORTANT)

- Always use `search-docs` before making code changes. Do not skip this step. It returns version-specific docs based on installed packages automatically.
- Pass a `packages` array to scope results when you know which packages are relevant.
- Use multiple broad, topic-based queries: `['rate limiting', 'routing rate limiting', 'routing']`. Expect the most relevant results first.
- Do not add package names to queries because package info is already shared. Use `test resource table`, not `filament 4 test resource table`.

### Search Syntax

1. Use words for auto-stemmed AND logic: `rate limit` matches both "rate" AND "limit".
2. Use `"quoted phrases"` for exact position matching: `"infinite scroll"` requires adjacent words in order.
3. Combine words and phrases for mixed queries: `middleware "rate limit"`.
4. Use multiple queries for OR logic: `queries=["authentication", "middleware"]`.

## Artisan

- Run Artisan commands directly via the command line (e.g., `php artisan route:list`). Use `php artisan list` to discover available commands and `php artisan [command] --help` to check parameters.
- Inspect routes with `php artisan route:list`. Filter with: `--method=GET`, `--name=users`, `--path=api`, `--except-vendor`, `--only-vendor`.
- Read configuration values using dot notation: `php artisan config:show app.name`, `php artisan config:show database.default`. Or read config files directly from the `config/` directory.
- To check environment variables, read the `.env` file directly.

## Tinker

- Execute PHP in app context for debugging and testing code. Do not create models without user approval, prefer tests with factories instead. Prefer existing Artisan commands over custom tinker code.
- Always use single quotes to prevent shell expansion: `php artisan tinker --execute 'Your::code();'`
  - Double quotes for PHP strings inside: `php artisan tinker --execute 'User::where("active", true)->count();'`

=== php rules ===

# PHP

- Always use curly braces for control structures, even for single-line bodies.
- Use PHP 8 constructor property promotion: `public function __construct(public GitHub $github) { }`. Do not leave empty zero-parameter `__construct()` methods unless the constructor is private.
- Use explicit return type declarations and type hints for all method parameters: `function isAccessible(User $user, ?string $path = null): bool`
- Use TitleCase for Enum keys: `FavoritePerson`, `BestLake`, `Monthly`.
- Prefer PHPDoc blocks over inline comments. Only add inline comments for exceptionally complex logic.
- Use array shape type definitions in PHPDoc blocks.

=== herd rules ===

# Laravel Herd

- The application is served by Laravel Herd at `https?://[kebab-case-project-dir].test`. Use the `get-absolute-url` tool to generate valid URLs. Never run commands to serve the site. It is always available.
- Use the `herd` CLI to manage services, PHP versions, and sites (e.g. `herd sites`, `herd services:start <service>`, `herd php:list`). Run `herd list` to discover all available commands.

=== tests rules ===

# Test Enforcement

- Every change must be programmatically tested. Write a new test or update an existing test, then run the affected tests to make sure they pass.
- Run the minimum number of tests needed to ensure code quality and speed. Use `php artisan test --compact` with a specific filename or filter.

=== inertia-laravel/core rules ===

# Inertia

- Inertia creates fully client-side rendered SPAs without modern SPA complexity, leveraging existing server-side patterns.
- Components live in `resources/js/pages` (unless specified in `vite.config.js`). Use `Inertia::render()` for server-side routing instead of Blade views.
- ALWAYS use `search-docs` tool for version-specific Inertia documentation and updated code examples.
- IMPORTANT: Activate `inertia-react-development` when working with Inertia client-side patterns.

# Inertia v2

- Use all Inertia features from v1 and v2. Check the documentation before making changes to ensure the correct approach.
- New features: deferred props, infinite scroll, merging props, polling, prefetching, once props, flash data.
- When using deferred props, add an empty state with a pulsing or animated skeleton.

=== laravel/core rules ===

# Do Things the Laravel Way

- Use `php artisan make:` commands to create new files (i.e. migrations, controllers, models, etc.). You can list available Artisan commands using `php artisan list` and check their parameters with `php artisan [command] --help`.
- If you're creating a generic PHP class, use `php artisan make:class`.
- Pass `--no-interaction` to all Artisan commands to ensure they work without user input. You should also pass the correct `--options` to ensure correct behavior.

### Model Creation

- When creating new models, create useful factories and seeders for them too. Ask the user if they need any other things, using `php artisan make:model --help` to check the available options.

## APIs & Eloquent Resources

- For APIs, default to using Eloquent API Resources and API versioning unless existing API routes do not, then you should follow existing application convention.

## URL Generation

- When generating links to other pages, prefer named routes and the `route()` function.

## Testing

- When creating models for tests, use the factories for the models. Check if the factory has custom states that can be used before manually setting up the model.
- Faker: Use methods such as `$this->faker->word()` or `fake()->randomDigit()`. Follow existing conventions whether to use `$this->faker` or `fake()`.
- When creating tests, make use of `php artisan make:test [options] {name}` to create a feature test, and pass `--unit` to create a unit test. Most tests should be feature tests.

## Vite Error

- If you receive an "Illuminate\Foundation\ViteException: Unable to locate file in Vite manifest" error, you can run `npm run build` or ask the user to run `npm run dev` or `composer run dev`.

=== wayfinder/core rules ===

# Laravel Wayfinder

Wayfinder generates TypeScript functions for Laravel routes. Import from `@/actions/` (controllers) or `@/routes/` (named routes).

- IMPORTANT: Activate `wayfinder-development` skill whenever referencing backend routes in frontend components.
- Invokable Controllers: `import StorePost from '@/actions/.../StorePostController'; StorePost()`.
- Parameter Binding: Detects route keys (`{post:slug}`) — `show({ slug: "my-post" })`.
- Query Merging: `show(1, { mergeQuery: { page: 2, sort: null } })` merges with current URL, `null` removes params.
- Inertia: Use `.form()` with `<Form>` component or `form.submit(store())` with useForm.

=== pint/core rules ===

# Laravel Pint Code Formatter

- If you have modified any PHP files, you must run `vendor/bin/pint --dirty --format agent` before finalizing changes to ensure your code matches the project's expected style.
- Do not run `vendor/bin/pint --test --format agent`, simply run `vendor/bin/pint --format agent` to fix any formatting issues.

=== pest/core rules ===

## Pest

- This project uses Pest for testing. Create tests: `php artisan make:test --pest {name}`.
- Run tests: `php artisan test --compact` or filter: `php artisan test --compact --filter=testName`.
- Do NOT delete tests without approval.

=== inertia-react/core rules ===

# Inertia + React

- IMPORTANT: Activate `inertia-react-development` when working with Inertia React client-side patterns.

</laravel-boost-guidelines>
