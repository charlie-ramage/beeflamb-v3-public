# UX Audit & Fix Plan — Beef & Lamb NZ Prototypes

**Date:** 2026-02-09  
**Auditor:** Charlie (UX Audit Sub-agent)  
**Project:** recipes.co.nz interactive prototypes (v2)  
**Framework:** [Making UX Decisions](https://uxdecisions.com) by Tommy Geoco  

---

## Executive Summary

The prototype suite demonstrates strong foundational thinking — the two-mode entry point ("have a cut" vs. "need inspiration"), mood-based curation, and surfacing buried cut content all directly address validated research insights. However, several flow-breaking issues undermine the user journey, particularly a duplicate question between the homepage and DecisionFlow, the mood picker being trapped inside the mobile hamburger menu, and a lack of contextual linking between the homepage and individual prototypes.

This audit covers **42 issues** across 7 categories, with **4 P0 critical fixes**, **14 P1 important improvements**, and **24 P2 nice-to-haves**. The critical fixes should be addressed before any client presentation.

---

## Macro Bets Alignment

| Bet | Alignment | Rationale |
|-----|-----------|-----------|
| **Velocity** | Strong | Prototypes use React + Tailwind — production-ready code |
| **Accuracy** | Strong | Decisions grounded in workshop research + Algolia data |
| **Innovation** | Moderate | Mood picker + decision flow are novel for recipe sites, but integration is incomplete |
| **Efficiency** | Weak | Three separate prototypes with duplicated components could be unified |

## Jobs to Be Done

| User | Situation | Motivation | Outcome |
|------|-----------|------------|---------|
| Meat-Loving Family parent | Has beef mince in the fridge, it's 5pm | Find a quick, easy recipe | Dinner on the table without decision fatigue |
| Sunday meal planner | Weekend morning, planning the week ahead | Browse inspiring recipes by mood/occasion | Organised meal plan with variety |
| Light Consumption cook | Bought lamb chops, unsure how to cook them | Get guidance on cuts and methods | Confident cooking with a good result |
| Special occasion host | Easter approaching, family coming | Find an impressive centrepiece recipe | Impressive roast that works first time |

---

## A. Critical Fixes (P0)

### A1. Duplicate Question — Homepage → DecisionFlow

**Problem:** The homepage hero (`App.jsx`, lines 130–172) asks "What brings you here today?" with two cards: "I have meat to cook" (links to `/decision-flow`) and "I need inspiration" (links to `/goal-nav`). DecisionFlow (`DecisionFlow.jsx`, lines 142–170) opens with step 0 asking the **exact same question** — "What brings you here today?" — with the same two options.

A user who clicks "I have meat to cook" on the homepage is immediately asked the same question again. This breaks the progressive disclosure principle (ref: `21-patterns-progressive-disclosure.md`) — every step should advance the user, never repeat.

**Impact:** Users feel the site isn't listening to them. First interaction feels broken. Undermines trust in the decision flow concept — the very thing we're prototyping.

**Fix:**
1. **DecisionFlow should accept a URL search parameter** `?mode=have-cut` or `?mode=need-inspiration`
2. When `mode` is present, skip step 0 and initialise `answers.mode` from the URL param
3. Homepage hero links become:
   - "I have meat to cook" → `/decision-flow?mode=have-cut`
   - "I need inspiration" → `/decision-flow?mode=need-inspiration` (or `/goal-nav` — see A3)
4. If someone navigates to `/decision-flow` directly (no param), step 0 still shows

**Implementation in `DecisionFlow.jsx`:**
```jsx
import { useSearchParams } from 'react-router-dom'

export default function DecisionFlow() {
  const [searchParams] = useSearchParams()
  const initialMode = searchParams.get('mode') // 'have-cut' or 'need-inspiration'
  
  const [step, setStep] = useState(initialMode ? 1 : 0)
  const [answers, setAnswers] = useState(
    initialMode ? { mode: initialMode } : {}
  )
  // ... rest unchanged
}
```

**Priority:** P0 — Must fix before client presentation

---

### A2. Mood Picker Trapped Inside Mobile Hamburger Nav

**Problem:** In `Header.jsx` (lines 230–260), the mood picker sits inside the mobile hamburger menu `<AnimatePresence>` block. It renders as the first section within the collapsible `mobileMenuOpen` panel, above the navigation items.

The mood picker is a **content control** — it changes what recipes appear on the homepage. It is not navigation. Placing it inside the hamburger menu:
- Hides the primary content customisation mechanism
- Requires the user to open the nav, change mood, then close the nav — 3 taps for a single content change
- Violates the principle that content controls should be persistent and visible (ref: `28-patterns-personalization.md`)

**Impact:** On mobile (80%+ of traffic per research), the mood feature is effectively invisible. Users won't discover it, and those who do will find the interaction clunky.

**Fix:**
1. **Move mood picker outside the hamburger menu entirely** — render it as a persistent horizontal pill strip below the header, above the hero
2. On the homepage, display it as a horizontally scrollable row of mood pills (similar to the "Popular now" pills)
3. On prototype pages that don't use mood (DecisionFlow, CutExplorer), don't render it

**Implementation in `Header.jsx`:**

Remove the mood picker from inside the `{mobileMenuOpen && ...}` block. Instead, render a new `MoodBar` component below the `</header>` tag:

```jsx
{/* Mobile mood bar — outside nav, always visible on homepage */}
{showMoodPicker && onMoodChange && (
  <div className="md:hidden sticky top-[57px] z-40 bg-white border-b"
       style={{ borderColor: 'var(--cream-400)' }}>
    <div className="px-4 py-3">
      <p className="text-xs font-medium mb-2" 
         style={{ color: 'var(--text-muted)' }}>
        What are you in the mood for?
      </p>
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {MOODS.map(m => (
          <button
            key={m.id}
            onClick={() => onMoodChange(m.id)}
            className={`pill flex items-center gap-2 ${
              m.id === currentMood ? 'pill-active' : 'pill-default'
            }`}
          >
            <MoodIcon moodId={m.id} className="w-4 h-4" />
            <span>{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  </div>
)}
```

**Priority:** P0 — The mood feature is a core concept; hiding it on mobile defeats its purpose

---

### A3. Homepage → Prototype Flow Disconnect

**Problem:** The homepage and individual prototypes feel like separate applications. There is no contextual linking, no shared state, and no visual continuity when navigating between them. Specifically:
- Homepage hero links to `/decision-flow` and `/goal-nav` as flat route links with no state transfer
- The mood picker state on the homepage doesn't carry through to GoalNav
- DecisionFlow doesn't know the user came from the homepage (see A1)
- Navigating to a prototype and pressing back feels like going to a different site

**Impact:** The prototypes are meant to demonstrate improved user journeys, but the journey itself is fragmented. This makes the prototype harder to evaluate and gives a poor impression of the concept's coherence.

**Fix:**
1. **Pass mood state via URL params to GoalNav**: `/goal-nav?mood=bbq`
2. **Pass mode via URL params to DecisionFlow**: `/decision-flow?mode=have-cut` (as per A1)
3. **Add breadcrumb/back link** at the top of each prototype page linking back to homepage
4. **Consider embedding a mini DecisionFlow** directly in the homepage hero (see C1)
5. **Use Framer Motion `AnimatePresence`** for page-level transitions in the router (see G1)

**Implementation for GoalNav URL params (`GoalNav.jsx`):**
```jsx
import { useSearchParams } from 'react-router-dom'

export default function GoalNav() {
  const [searchParams] = useSearchParams()
  const initialMood = searchParams.get('mood') || 'bbq'
  const [currentMood, setCurrentMood] = useState(initialMood)
  // ...
}
```

**Priority:** P0 — Structural issue that undermines the prototype narrative

---

### A4. GoalNav Broken Mood Icon Rendering

**Problem:** In `GoalNav.jsx` line 83, the section title renders `{mood.icon}` — but the `MOODS` array (imported from `Header.jsx`, line 50–56) only has `id` and `label` properties. There is no `icon` property. The `Header.jsx` MOODS definition is:
```js
const MOODS = [
  { id: 'bbq', label: 'BBQ' },
  { id: 'comfort', label: 'Comfort' },
  // ...
]
```

This renders `undefined` in the UI next to the mood label.

**Impact:** Visual bug — broken rendering in a key section heading. Undermines prototype credibility.

**Fix:** Replace `{mood.icon}` on `GoalNav.jsx` line 83 with the `MoodIcon` component already exported from `Header.jsx`:

```jsx
import Header, { MOODS, MoodIcon, getMoodColor, getMoodBg } from '../components/Header'

// In the section heading (~line 80-87):
<h3 className="section-title flex items-center gap-3">
  <span className={`icon-container icon-container-md ${getMoodBg(currentMood)}`}>
    <MoodIcon moodId={currentMood} className={`w-5 h-5 ${getMoodColor(currentMood)}`} />
  </span>
  <span>{mood.label} recipes</span>
</h3>
```

**Priority:** P0 — Renders broken UI; trivial fix

---

## B. Navigation & Information Architecture

### B1. Header Nav Mega-Menu Items Aren't Linked

**Problem:** In `Header.jsx`, the `GOAL_BASED_NAV` array (lines 75–120) defines dropdown sub-items, but all sub-item links are `href="#"` — non-functional. Only the top-level "What's for dinner?" and "Browse by cut" have `link` properties pointing to routes. The dropdown items (e.g., "Under 30 mins", "Beef Mince", "Easy wins") go nowhere.

**Impact:** Navigation promises content it can't deliver. Users clicking sub-items get no response, which feels broken.

**Fix:**
1. For items that map to prototype pages, use React Router `Link` components pointing to routes with filter params (e.g., `/goal-nav?filter=under-30`)
2. For items that can't be routed in the prototype, add a subtle "coming soon" tooltip or disable them with a visual indicator
3. Replace all `<a href="#">` with either `<Link>` components or `<button>` elements (anchors with `#` are an anti-pattern)

**Priority:** P1

---

### B2. Desktop Mood Picker Uses Hover-Only Interaction

**Problem:** The desktop mood picker dropdown (`Header.jsx`, lines 183–255) uses `onMouseEnter` / `onMouseLeave` to open/close. This pattern:
- Doesn't work on touch-screen laptops or tablets in landscape
- Can be accidentally triggered when mousing past
- Provides no click-to-toggle fallback

**Impact:** Growing population of touch-enabled desktop users (Surface, iPad + keyboard, etc.) cannot access the mood picker.

**Fix:** 
1. Add `onClick` toggle alongside hover
2. Add a `useEffect` cleanup to close on outside click
3. Consider matching the pattern used for nav dropdowns (which also use hover, so apply the fix there too)

```jsx
<div
  className="relative ml-auto"
  onMouseEnter={() => setMoodOpen(true)}
  onMouseLeave={() => setMoodOpen(false)}
>
  <button
    onClick={() => setMoodOpen(prev => !prev)}
    // ... existing props
  >
```

**Priority:** P1

---

### B3. Mobile Nav Accordion — No Visual Feedback on Tap

**Problem:** Mobile nav items in `Header.jsx` (lines 280–330) use `onMouseEnter` / `onMouseLeave` for hover styling (inline `background` changes). On mobile, `onMouseEnter` fires on tap then "sticks" — the background colour remains after the user lifts their finger.

**Impact:** Inconsistent visual feedback on mobile; items appear "stuck" in hover state.

**Fix:** Replace inline `onMouseEnter/onMouseLeave` handlers with CSS `:active` pseudo-class or Tailwind's `active:` prefix:
```jsx
className="w-full flex items-center justify-between px-3 py-3 text-left rounded-lg 
           transition-colors active:bg-[var(--cream-200)]"
```
Remove the `onMouseEnter` / `onMouseLeave` handlers entirely for mobile nav items.

**Priority:** P1

---

### B4. No "Back to Homepage" Affordance on Prototype Pages

**Problem:** DecisionFlow, GoalNav, and CutExplorer pages have the header with the logo (which links home), but no explicit breadcrumb or contextual back link. Users who arrive via the homepage hero don't have a clear "go back" affordance beyond the browser back button or clicking the logo.

**Impact:** Reduced wayfinding confidence. Users may feel lost (violates the "Where am I?" principle from `31-patterns-navigation.md`).

**Fix:** Add a breadcrumb bar below the header on each prototype page:
```jsx
<div className="max-w-6xl mx-auto px-4 py-3">
  <nav className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
    <Link to="/" className="hover:text-[var(--brand-700)] transition-colors">Home</Link>
    <span>/</span>
    <span style={{ color: 'var(--text-primary)' }}>Decision Flow</span>
  </nav>
</div>
```

**Priority:** P1

---

### B5. Mobile Nav Items Lack Sufficient Touch Targets

**Problem:** Nav sub-items in the mobile accordion (`Header.jsx`, lines 300–320) have `py-3 px-3` padding but the overall touch target depends on content length. Short labels like "Easy wins" may produce a touch target narrower than the recommended 44×44px minimum (ref: `27-patterns-accessibility.md`).

**Impact:** Accessibility issue — difficult to tap on small screens, especially for users with motor impairments.

**Fix:** Add `min-h-[44px]` to all mobile nav sub-items:
```jsx
className="flex items-center justify-between px-3 py-3 rounded-lg 
           transition-colors min-h-[44px]"
```

**Priority:** P1

---

## C. Homepage Redesign Recommendations

### C1. Embed a Mini Decision Flow in the Hero

**Problem:** The current hero presents two static cards that link away to separate pages. The moment the user clicks, they leave the homepage and land in a different context. This creates a cognitive gap.

**Impact:** The homepage hero is the single most valuable piece of screen real estate (ref: Z-pattern reading from `23-patterns-visual-hierarchy.md`). Using it as a mere signpost to other pages wastes its potential.

**Fix:** Consider embedding the first 1–2 steps of the DecisionFlow directly in the hero section. When the user clicks "I have meat to cook", instead of navigating away, the hero transitions (via Framer Motion `AnimatePresence`) to show "What type of meat?" inline. After the second answer, *then* navigate to `/decision-flow?mode=have-cut&protein=beef` with the results.

This creates a "conversational" feel — the homepage responds to your choice immediately, which aligns with the research insight that users want quick answers, not more navigation.

**Alternative (simpler):** Keep the two-card hero but make the link params work properly (A1 + A3) and add a subtle animated transition when clicking.

**Priority:** P2 — Significant UX improvement but requires meaningful refactoring

---

### C2. Section Ordering and Hierarchy

**Problem:** The current homepage section order is:
1. Hero (decision flow entry)
2. Popular now pills
3. Mood-based recipes (featured + grid)
4. Browse by cut
5. Trending this week
6. Prototype navigation (dev-only)
7. Research insights (dev-only)

The "Prototype Navigation" and "Research Insights" sections are for stakeholder review only and should be clearly flagged or removable. More importantly, the mood-based recipes section has no visual connection to the mood picker in the header — users may not realise the content below changes when they change mood.

**Impact:** The relationship between mood picker and content isn't immediately clear. Users may never discover that changing mood updates the recipe grid.

**Fix:**
1. **Add a visual indicator** connecting mood selection to the recipe section — e.g., a subtle animated colour accent or a label "Showing: BBQ recipes" with a change button
2. **Move the mood picker closer to the content it controls** — either as a horizontal strip directly above the mood-based recipes section, or keep it in the header but add a scroll-to-content animation when mood changes
3. **Flag prototype/dev sections** with a dismissable banner: "This section is for prototype review only"
4. **Recommended section order for production:**
   1. Hero with embedded decision flow
   2. Mood-based recipes (with mood pills directly above)
   3. Browse by cut (quick access)
   4. Seasonal/editorial content
   5. Trending this week

**Priority:** P1

---

### C3. Mood → Content Relationship Is Invisible

**Problem:** When the user changes mood in the header, the "Featured Recipes" section (App.jsx ~line 185) updates silently. There's no scroll-to, no animation of the content swap, and no visual indicator that the content below has changed. On desktop, the mood picker is far from the content it controls.

**Impact:** Users changing mood may not notice the recipe grid updated, especially if the recipes section is scrolled out of view. This makes the feature feel broken.

**Fix:**
1. **Scroll to the recipes section** when mood changes on mobile:
   ```jsx
   const recipeSectionRef = useRef(null)
   const handleMoodChange = (mood) => {
     setCurrentMood(mood)
     recipeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
   }
   ```
2. **Animate recipe card swap** with Framer Motion `AnimatePresence` keyed on `currentMood`:
   ```jsx
   <AnimatePresence mode="wait">
     <motion.div
       key={currentMood}
       initial={{ opacity: 0, y: 12 }}
       animate={{ opacity: 1, y: 0 }}
       exit={{ opacity: 0, y: -12 }}
       transition={{ duration: 0.3 }}
     >
       {/* recipe cards */}
     </motion.div>
   </AnimatePresence>
   ```
3. **Add a visual label** above the recipe grid: "Showing: {mood.label} recipes" with a change link

**Priority:** P1

---

### C4. Seasonal Content Strategy

**Problem:** The research summary identifies strong seasonal patterns (Sunday spikes, winter slow-cook, Christmas lamb, Easter), but the prototype has no mechanism for seasonal content surfacing beyond the static mood picker.

**Impact:** Missed opportunity to demonstrate how the site could be more relevant and timely — a key differentiator over competitor recipe sites.

**Fix:**
1. **Add a seasonal banner/strip** below the hero that rotates based on time of year:
   - Summer: "BBQ season → Our top 20 grill recipes"
   - Winter: "Slow cooker weather → Warm up tonight"
   - Easter: "Easter lamb → Perfect your roast"
   - Christmas: "Christmas cooking temps → Get it right"
2. **Default the mood picker** to the seasonally appropriate mood (e.g., BBQ in summer, Comfort in winter)
3. **Add a "This week's picks"** section that the editorial team can update (mirrors their existing "What's for Dinner" workflow)

**Priority:** P2

---

## D. Prototype Flow Fixes

### D1. DecisionFlow — URL Parameter Support

Covered in **A1** above. The fix enables:
- `/decision-flow` → shows step 0 (full flow)
- `/decision-flow?mode=have-cut` → starts at step 1 (protein selection)
- `/decision-flow?mode=need-inspiration` → starts at step 1 (time selection)

Extend to support deeper params:
- `/decision-flow?mode=have-cut&protein=beef` → starts at step 2 (cut selection)

**Priority:** P0 (part of A1)

---

### D2. DecisionFlow — "Back" Button Should Update URL

**Problem:** The back button (`DecisionFlow.jsx`, line 110, `goBack()`) steps back through the state but doesn't update the URL. If the user refreshes mid-flow, they lose all progress and restart from step 0.

**Impact:** Frustrating on mobile where accidental refreshes are common. Also means the flow can't be shared or bookmarked at a specific step.

**Fix:** Use `useSearchParams` to sync flow state to URL params. Each `handleAnswer` call should update the URL; each `goBack` should remove the latest param.

**Priority:** P2

---

### D3. DecisionFlow — Progress Bar Doesn't Account for URL-Skipped Steps

**Problem:** The progress dots (`DecisionFlow.jsx`, lines 230–245) are based on `step` and `totalSteps`. If step 0 is skipped via URL param, the progress bar starts at step 1 of 4 rather than step 1 of 3 — the user sees they're "behind" when they've actually just started.

**Impact:** Minor confusion about progress. The Zeigarnik effect should motivate, not mislead.

**Fix:** When `initialMode` is set (step 0 skipped), reduce `totalSteps` by 1 and offset the step counter:
```jsx
const adjustedStep = initialMode ? step - 1 : step
const adjustedTotal = initialMode ? totalSteps - 1 : totalSteps
```

**Priority:** P1

---

### D4. GoalNav — Relationship to Homepage Mood Picker

**Problem:** GoalNav (`GoalNav.jsx`) is a standalone page that duplicates much of the homepage content — popular now pills, mood-based recipes, trending. It's unclear whether GoalNav is meant to be an alternative homepage or a sub-page.

**Impact:** Conceptual confusion about what GoalNav demonstrates vs. the homepage. Content duplication suggests the prototypes haven't been unified.

**Fix:** GoalNav should be positioned as a **deeper exploration page** that the homepage mood picker leads to. Specifically:
1. Accept `?mood=bbq` URL param (as per A3) to pre-select the mood
2. Remove duplicated "Popular now" pills (those belong on the homepage)
3. Add more depth that the homepage doesn't have: filters by cook time, difficulty, protein type
4. Add a clear page heading: "BBQ Recipes" (or whatever mood is active) with recipe count
5. Consider renaming GoalNav to something more descriptive (e.g., "MoodRecipes" or "RecipeBrowser")

**Priority:** P1

---

### D5. CutExplorer — Integration with DecisionFlow

**Problem:** CutExplorer exists as a standalone page. DecisionFlow's "have a cut" path also asks about protein type and cut, but the two aren't connected. A user who selects "Beef → Mince" in DecisionFlow sees different recipe cards than if they browsed to CutExplorer and clicked Mince.

**Impact:** Inconsistent experience. The two features should feel like parts of the same system.

**Fix:**
1. **DecisionFlow's results page should link to CutExplorer** for the selected cut: "See all 187 mince recipes →" linking to `/cut-explorer?protein=beef&cut=mince`
2. **CutExplorer should accept URL params** to pre-select protein and cut:
   ```jsx
   const [searchParams] = useSearchParams()
   const [protein, setProtein] = useState(searchParams.get('protein') || 'beef')
   const initialCut = searchParams.get('cut')
   const [selectedCut, setSelectedCut] = useState(initialCut || null)
   ```
3. **The "Browse by Cut" homepage section** should link to CutExplorer with the cut pre-selected: `/cut-explorer?protein=beef&cut=mince`

**Priority:** P1

---

### D6. CutExplorer — Mobile Detail Panel Overlay UX

**Problem:** `CutExplorer.jsx` (lines 160–200, `CutDetail` component) renders a fixed-position overlay on mobile with `position: fixed; inset: 0`. The backdrop is a simple `bg-black/50` div. There's no swipe-to-dismiss, no drag handle, and the close button is small.

**Impact:** On mobile, the bottom sheet pattern should follow platform conventions — iOS users expect to swipe down to dismiss. The current implementation feels web-centric, not mobile-native.

**Fix:**
1. Add a **drag handle** (small grey bar) at the top of the panel
2. Implement **swipe-to-dismiss** using Framer Motion's `drag` prop:
   ```jsx
   <motion.div
     drag="y"
     dragConstraints={{ top: 0 }}
     onDragEnd={(e, info) => {
       if (info.offset.y > 100) onClose()
     }}
   >
   ```
3. Increase the close button touch target to 44×44px minimum
4. Add `border-radius: 1rem 1rem 0 0` to match iOS bottom sheet conventions (already has `rounded-t-2xl`)

**Priority:** P2

---

## E. Visual Hierarchy Issues

### E1. Inconsistent Design System Usage Across Prototypes

**Problem:** The homepage (`App.jsx`) consistently uses CSS custom properties (`var(--text-primary)`, `var(--cream-200)`, etc.), but GoalNav and CutExplorer use hardcoded hex values:
- `GoalNav.jsx`: `#717171`, `#1a1a1a`, `#4a4a4a`, `#8B2332`, `#f7f5f0` (lines throughout)
- `CutExplorer.jsx`: Same hardcoded values

This means if the colour palette changes, GoalNav and CutExplorer won't update.

**Impact:** Design inconsistency; maintenance burden; undermines the design system concept.

**Fix:** Replace all hardcoded colour values in GoalNav and CutExplorer with their CSS custom property equivalents:
- `#717171` → `var(--text-muted)` or `var(--charcoal-400)`
- `#1a1a1a` → `var(--text-primary)` or `var(--charcoal-900)`
- `#4a4a4a` → `var(--text-body)` or `var(--charcoal-600)`
- `#8B2332` → `var(--brand-700)`
- `#f7f5f0` → `var(--cream-200)`

**Priority:** P1

---

### E2. Three Duplicate RecipeCard Components

**Problem:** There are three separate `RecipeCard` implementations:
1. `App.jsx` (line 96) — uses string time formatting
2. `DecisionFlow.jsx` (line 67) — uses numeric minutes with `formatTime()` helper
3. `GoalNav.jsx` (line 72) — uses yet another `formatTime()` with mixed string/numeric cook times

Each has slightly different styling, different data expectations, and different features (DecisionFlow's has difficulty badges; App.jsx's doesn't).

**Impact:** Inconsistent card rendering across pages. Any visual change to recipe cards must be made in 3 places.

**Fix:** Extract a single shared `RecipeCard` component into `src/components/RecipeCard.jsx`:
```jsx
// src/components/RecipeCard.jsx
export default function RecipeCard({ recipe }) {
  // Normalise time display
  // Support both string and numeric time values
  // Include optional difficulty badge
  // Use design system variables consistently
}
```

Import and use across all three pages.

**Priority:** P1

---

### E3. Featured Card Layout — Only Used on Homepage

**Problem:** The `FeaturedRecipeCard` component (`App.jsx`, line 82) creates a beautiful large-format card with image overlay text. However, it's only used on the homepage. GoalNav shows all recipes at the same size in a 4-column grid.

**Impact:** GoalNav's mood-based recipes section feels flat and monotonous compared to the homepage. The editorial layout (featured + supporting grid) better mirrors food magazine aesthetics.

**Fix:** Use the featured + grid layout pattern in GoalNav as well:
1. First recipe in each mood gets `FeaturedRecipeCard` treatment (wide, image overlay)
2. Remaining recipes render as standard `RecipeCard` in a 3-column grid
3. Extract `FeaturedRecipeCard` to a shared component

**Priority:** P2

---

### E4. Typography Hierarchy — Section Overlines Are Inconsistent

**Problem:** The homepage uses `.section-overline` (small, uppercase, brand-coloured text) for "Know what you've got?" and "UX Prototypes", but not for all sections. The mood-based recipes section has no overline. GoalNav and CutExplorer don't use overlines at all.

**Impact:** Inconsistent use of the typographic hierarchy undermines the editorial feel. Overlines are an effective way to provide section context (ref: `23-patterns-visual-hierarchy.md` — Type Hierarchy).

**Fix:** Apply consistent section overline pattern:
- Mood recipes: "Your mood today" or "In the mood for..."
- Browse by cut: "Know what you've got?" (already has this ✓)
- Trending: "What others are cooking"
- GoalNav sections: Add overlines throughout

**Priority:** P2

---

### E5. Brand Burgundy Usage — Inconsistent Hover States

**Problem:** Interactive elements inconsistently use the brand burgundy (`#8B2332` / `var(--brand-700)`) for hover states:
- Recipe card titles: `group-hover:text-[#8B2332]` (hardcoded hex)
- Brand links: Use CSS custom property via `.brand-link`
- Cut cards: `group-hover:text-[#8B2332]` (hardcoded hex)
- Prototype nav cards: `group-hover:text-[#8B2332]` (hardcoded hex)

**Impact:** Maintenance issue — same colour referenced two different ways.

**Fix:** Create a Tailwind theme extension or use `group-hover:text-[var(--brand-700)]` consistently. Better yet, define a Tailwind colour alias:
```css
/* In tailwind config or index.css */
.hover-brand { color: var(--brand-700); }
```

**Priority:** P2

---

### E6. Image Treatment — No Lazy Loading or Aspect Ratio Enforcement

**Problem:** All recipe images use Unsplash URLs with `?w=400&h=300&fit=crop` parameters but there's no `loading="lazy"` attribute, no `<picture>` element for responsive images, and no `aspect-ratio` CSS enforcement to prevent layout shift.

**Impact:** Performance degradation on mobile with multiple images. Layout shift (CLS) during image loading hurts perceived quality.

**Fix:**
1. Add `loading="lazy"` to all images except above-the-fold hero/featured
2. Add `aspect-ratio: 4/3` to image containers (the `aspect-[4/3]` class already handles this in some places — ensure consistency)
3. Consider using `srcset` with Unsplash's `?w=` param for responsive sizing
4. Add a subtle skeleton loader background to image containers

**Priority:** P2

---

## F. Mobile-Specific Issues

### F1. Mood Picker Placement (Mobile)

Covered in **A2** above. Summary: Move outside hamburger menu into a persistent, horizontally scrollable pill strip.

**Priority:** P0

---

### F2. Touch Targets — Header Icon Buttons

**Problem:** Header icon buttons (Search, User) in `Header.jsx` (lines 146–155) have `p-3` padding on a 20px icon, giving a 44×44px touch target — right at the accessibility minimum. On older/smaller devices, this can be tight.

**Impact:** Borderline accessibility compliance. The min-height 44px recommendation (ref: `27-patterns-accessibility.md`) is a minimum, not a target.

**Fix:** Increase to `p-3.5` or set explicit `min-w-[48px] min-h-[48px]` on header icon buttons. The `brand-button` and `brand-button-primary` classes already set `min-height: 48px` — icon buttons should match.

**Priority:** P2

---

### F3. Scroll Behaviour — No Scroll-to-Top on Route Change

**Problem:** When navigating from the homepage to a prototype page (e.g., `/decision-flow`), the scroll position may persist from the previous page. React Router v6 doesn't auto-scroll to top on navigation.

**Impact:** Users land mid-page on prototype pages, missing the header and hero content. Disorienting.

**Fix:** Add a `ScrollToTop` component in `App.jsx`:
```jsx
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// In App():
<BrowserRouter>
  <ScrollToTop />
  <Routes>...</Routes>
</BrowserRouter>
```

**Priority:** P1

---

### F4. Bottom Nav Consideration

**Problem:** The current mobile navigation is a traditional hamburger menu. For a recipe site with 80%+ mobile traffic and 3–4 primary sections (Home, Browse, Search, Saved), a bottom tab bar would provide faster access to key destinations (ref: `31-patterns-navigation.md` — Bottom Navigation).

**Impact:** Hamburger menus have lower discoverability than bottom nav bars. For a content-heavy site where users frequently switch between browsing and searching, persistent bottom nav would improve engagement.

**Fix (future consideration):**
```
┌──────────────────────────────────┐
│         [Content Area]           │
├──────────────────────────────────┤
│  🏠      🔍      📖      ❤️     │
│ Home   Search  Browse  Saved    │
└──────────────────────────────────┘
```

This is a larger architectural decision. For the prototype, flag it as a recommendation rather than implementing it. The mood picker strip (A2) is the immediate priority.

**Priority:** P2 — Recommendation for production, not for prototype

---

### F5. Recipe Card Grid — 2-Column on Mobile Is Tight

**Problem:** Recipe cards use `grid-cols-2` on mobile (e.g., App.jsx trending section, line 235). On a 375px screen with `px-4` padding (32px total), each card gets ~155px width. With the image at 4:3 aspect ratio, that's ~116px tall images. Recipe titles may truncate.

**Impact:** Cards feel cramped on small screens. Images are too small to be appetising — critical for a food site.

**Fix:** Consider:
1. **Single column on very small screens** (`grid-cols-1 sm:grid-cols-2 md:grid-cols-4`)
2. **Horizontal scroll carousel** on mobile for trending/mood recipes (ref: `20-patterns-chunking.md` — Carousels, with the caveat about low engagement)
3. **Increase card padding** to `p-3` on mobile for better spacing

**Priority:** P2

---

### F6. "Popular Now" Pills — No Snap Points on Mobile

**Problem:** The "Popular now" horizontal scrolling pills (`App.jsx`, lines 182–197) use `overflow-x-auto` with `hide-scrollbar` but no scroll snap. On mobile, the pills can stop mid-item after a scroll gesture.

**Impact:** Minor polish issue. Scroll snap creates a more controlled, intentional feel.

**Fix:** Add scroll snap CSS:
```css
.pill-scroll-container {
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}
.pill-scroll-container > * {
  scroll-snap-align: start;
}
```

**Priority:** P2

---

## G. Micro-interactions & Motion

### G1. No Page Transitions

**Problem:** Route changes (`/` → `/decision-flow` → `/cut-explorer`) are instant hard cuts. Framer Motion is imported and used for on-page animations (stagger, fadeUp) but not for page-level transitions.

**Impact:** The transition between pages feels jarring, especially after the smooth on-page animations set an expectation of polished motion. Page transitions would reinforce the "guided journey" concept.

**Fix:** Wrap routes with Framer Motion `AnimatePresence` and a layout wrapper:

```jsx
// App.jsx
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/decision-flow" element={<PageTransition><DecisionFlow /></PageTransition>} />
        {/* ... */}
      </Routes>
    </AnimatePresence>
  )
}

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
```

Keep transitions fast (200–300ms) and subtle (opacity only). Avoid slide transitions that imply spatial hierarchy.

**Priority:** P1

---

### G2. DecisionFlow Step Transitions — Exit Animation Clips

**Problem:** In `DecisionFlow.jsx`, the step transitions use `AnimatePresence mode="wait"` with `stepVariants` that animate `y`, `opacity`, and `scale`. The exit animation (`y: -16, scale: 0.98, opacity: 0`) runs for 250ms. If the container has a fixed height, the exit animation may clip.

**Impact:** Slight visual glitch during step transitions. Not severe, but noticeable.

**Fix:** Ensure the hero container has `min-height` rather than fixed height, and add `overflow: hidden` during transitions:
```jsx
<div className="hero-gradient text-white relative overflow-hidden" style={{ minHeight: '400px' }}>
```

**Priority:** P2

---

### G3. Recipe Card Hover — No Mobile Feedback

**Problem:** Recipe cards (`.recipe-card` in `index.css`, lines 150–165) use `hover:` transforms (`translateY(-4px)`, shadow changes). On mobile, there's only `active:scale-[0.97]` set via inline classes in some places, but not consistently.

**Impact:** Cards feel inert on mobile tap — no visual feedback that the tap registered.

**Fix:** Add consistent `active:` states to `.recipe-card`:
```css
.recipe-card:active {
  transform: translateY(-1px) scale(0.98);
  box-shadow: var(--shadow-md);
  transition-duration: 0.1s;
}
```
This is already partially defined but should be verified across all card usages.

**Priority:** P2

---

### G4. Loading States — No Skeleton Loaders

**Problem:** The design system defines a `.skeleton` CSS class (`index.css`, lines 300–310) with a pulse animation, but it's never used in any component. When images load or when transitioning between mood recipes, there's no loading state.

**Impact:** On slower connections (common in rural NZ), the page loads with blank image containers before Unsplash images appear. This creates a jarring "pop-in" effect.

**Fix:**
1. Use the existing `.skeleton` class for image placeholder states
2. Add skeleton loading to recipe cards:
   ```jsx
   const [imageLoaded, setImageLoaded] = useState(false)
   
   <div className="aspect-[4/3] overflow-hidden relative">
     {!imageLoaded && <div className="skeleton absolute inset-0" />}
     <img
       onLoad={() => setImageLoaded(true)}
       className={`... ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
       // ...
     />
   </div>
   ```
3. Consider skeleton cards for the initial page load (before data mounts)

**Priority:** P2

---

### G5. Scroll-Triggered Animations — Inconsistent Viewport Margins

**Problem:** `whileInView` animations on the homepage use varying `viewport` margins:
- `margin: '-50px'` for most sections
- No margin specified for the prototype nav section
- `once: true` is set on all, preventing re-trigger (good)

**Impact:** Minor inconsistency — some sections animate slightly before entering the viewport, others exactly at the edge.

**Fix:** Standardise viewport margin to `-80px` across all sections (trigger animations slightly before content is fully in view for a smoother scroll experience):
```jsx
viewport={{ once: true, margin: '-80px' }}
```

**Priority:** P2

---

### G6. Mood Change Animation — Content Swaps Without Transition

**Problem:** When the mood changes on the homepage, the recipe cards in the "Featured Recipes" section swap instantly (React re-renders with new data). There's no exit/enter animation for the content change, even though Framer Motion is available and used elsewhere.

Covered in detail in **C3**. Adding `AnimatePresence` keyed on `currentMood` would solve this.

**Priority:** P1 (duplicate of C3)

---

## H. Accessibility Issues

### H1. Missing ARIA Labels on Interactive Elements

**Problem:** Several interactive elements lack proper ARIA attributes:
- Mood picker button has no `aria-expanded` or `aria-haspopup`
- Nav dropdown triggers have no `aria-expanded`
- Mobile menu toggle has no `aria-expanded` or `aria-label`
- Search and User icon buttons have no `aria-label`

**Impact:** Screen reader users cannot understand the state or purpose of these interactive elements.

**Fix:**
```jsx
// Mobile menu toggle
<button
  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
  aria-expanded={mobileMenuOpen}
  aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
  className="..."
>

// Search button
<button aria-label="Search recipes" className="...">
  <Search className="w-5 h-5" />
</button>

// Mood picker
<button
  aria-expanded={moodOpen}
  aria-haspopup="listbox"
  aria-label={`Mood: ${mood?.label}. Click to change`}
  className="..."
>
```

**Priority:** P1

---

### H2. Focus Management — Dropdowns Don't Trap Focus

**Problem:** Desktop nav dropdowns and the mood picker dropdown open on hover/click but don't manage keyboard focus. A keyboard user tabbing through the nav will skip dropdown contents entirely.

**Impact:** Keyboard-only users (and screen reader users) cannot access dropdown content.

**Fix:**
1. When a dropdown opens, move focus to the first item
2. Allow arrow key navigation within the dropdown
3. Escape closes the dropdown and returns focus to the trigger
4. Tab at the last item closes dropdown and moves to next element

This is a larger accessibility refactor but important for production.

**Priority:** P1 (for production readiness; P2 for prototype presentation)

---

### H3. `prefers-reduced-motion` — CSS Respected, JS Not

**Problem:** The CSS (`index.css`, lines 50–56) correctly disables animations for `prefers-reduced-motion: reduce`. However, all Framer Motion animations in the JSX components ignore this preference — they'll still animate regardless of the user's OS setting.

**Impact:** Users who have explicitly requested reduced motion (often due to vestibular disorders) still see all JS-driven animations.

**Fix:** Add a motion preference hook:
```jsx
// src/hooks/useReducedMotion.js
import { useReducedMotion } from 'framer-motion'

// In components:
const shouldReduceMotion = useReducedMotion()

// Use in variants:
const fadeUp = shouldReduceMotion
  ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
  : { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, ... } }
```

Framer Motion has a built-in `useReducedMotion()` hook — leverage it.

**Priority:** P2

---

## Summary Table

| ID | Issue | Category | Priority | Effort |
|----|-------|----------|----------|--------|
| A1 | Duplicate question (Homepage → DecisionFlow) | Flow | **P0** | Small |
| A2 | Mood picker inside mobile hamburger | Mobile | **P0** | Medium |
| A3 | Homepage → prototype disconnect | Flow | **P0** | Medium |
| A4 | GoalNav broken mood icon rendering | Bug | **P0** | Trivial |
| B1 | Nav dropdown sub-items go nowhere | Navigation | P1 | Medium |
| B2 | Mood picker hover-only on desktop | Interaction | P1 | Small |
| B3 | Mobile nav hover state sticks | Mobile | P1 | Small |
| B4 | No breadcrumb on prototype pages | Navigation | P1 | Small |
| B5 | Mobile nav sub-item touch targets | Accessibility | P1 | Small |
| C2 | Section ordering and mood connection | Homepage | P1 | Medium |
| C3 | Mood → content change is invisible | Interaction | P1 | Medium |
| D3 | Progress bar wrong after URL skip | DecisionFlow | P1 | Small |
| D4 | GoalNav role vs. homepage unclear | IA | P1 | Medium |
| D5 | CutExplorer not integrated with DecisionFlow | Integration | P1 | Medium |
| E1 | Hardcoded colours in GoalNav/CutExplorer | Design System | P1 | Medium |
| E2 | Three duplicate RecipeCard components | Code Quality | P1 | Medium |
| F3 | No scroll-to-top on route change | Mobile | P1 | Small |
| G1 | No page transitions | Motion | P1 | Medium |
| H1 | Missing ARIA labels | Accessibility | P1 | Small |
| H2 | Dropdown focus management | Accessibility | P1 | Large |
| C1 | Embed mini DecisionFlow in hero | Homepage | P2 | Large |
| C4 | Seasonal content strategy | Content | P2 | Medium |
| D2 | DecisionFlow URL state sync | DecisionFlow | P2 | Medium |
| D6 | CutExplorer mobile swipe-to-dismiss | Mobile | P2 | Medium |
| E3 | Featured card only on homepage | Visual | P2 | Small |
| E4 | Inconsistent section overlines | Typography | P2 | Small |
| E5 | Hardcoded brand colour in hover states | Design System | P2 | Small |
| E6 | No lazy loading or aspect-ratio enforcement | Performance | P2 | Small |
| F2 | Header icon button touch targets | Accessibility | P2 | Trivial |
| F4 | Bottom nav recommendation | Navigation | P2 | N/A (rec) |
| F5 | 2-column grid tight on mobile | Layout | P2 | Small |
| F6 | No scroll snap on pills | Polish | P2 | Trivial |
| G2 | Step transition clipping | Motion | P2 | Small |
| G3 | No mobile tap feedback on cards | Motion | P2 | Small |
| G4 | Skeleton loaders exist but unused | Loading | P2 | Medium |
| G5 | Inconsistent viewport margins | Motion | P2 | Trivial |
| G6 | Mood change content swap (see C3) | Motion | P1 | — |
| H3 | JS animations ignore reduced-motion | Accessibility | P2 | Medium |

---

## Recommended Implementation Order

### Phase 1 — Before Client Presentation (P0s)
1. ✅ A4 — Fix GoalNav broken mood icon (5 mins)
2. ✅ A1 — DecisionFlow URL params + skip step 0 (30 mins)
3. ✅ A2 — Mood picker outside mobile nav (45 mins)
4. ✅ A3 — URL param passing between pages (30 mins)
5. ✅ F3 — ScrollToTop component (10 mins)

### Phase 2 — Polish Before Wider Sharing (P1s)
6. E1 — Standardise colour variables
7. E2 — Extract shared RecipeCard component
8. C3 — Mood change animation + scroll-to
9. G1 — Page transitions
10. H1 — ARIA labels
11. D4 — GoalNav differentiation from homepage
12. D5 — CutExplorer URL param integration

### Phase 3 — Production Readiness (P2s)
13. All remaining P2 items, prioritised by effort-to-impact ratio

---

*End of audit. All code references verified against source files as of 2026-02-09.*
