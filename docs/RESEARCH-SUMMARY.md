# Beef & Lamb Prototypes - Research Summary

## Project Overview
- **Client:** Beef & Lamb NZ (recipes.co.nz)
- **Objective:** Create UX prototypes to improve user journeys on the recipe site
- **Focus:** UX over high-fidelity design; React code devs can grab

## Three Prototypes to Build

### 1. Homepage Decision Flow
Interactive "journey bar" guiding users based on:
- Starting point: "Have a cut" vs "Need inspiration"
- Confidence level: "Confident cook" vs "Need guidance"
- Time available: Quick meals vs longer cooking

### 2. Goal-Based Navigation
Restructured nav leading with user goals rather than content taxonomy:
- Seasonal/topical elements that rotate (summer BBQ → winter slow-cook → Easter lamb)
- User-goal pathways instead of just category listings

### 3. Cut Explorer
More prominent way to browse by cut:
- Making the excellent Learn > Ingredients content discoverable
- Visual cut diagrams (already have photography showing cuts on animal)
- Search integration (currently Learn content isn't searchable)

---

## Key Insights from Workshop

### Two Core User Modes
1. **"Have a cut"** — Already bought meat, need recipe ideas
   - Validated by Algolia data: "gravy beef" is top search term
   - Need: "I have beef mince — what can I make?"
   
2. **"Need inspiration"** — Planning ahead, browsing for ideas
   - Sunday traffic spikes (planning for the week)
   - Meal planners (50% of red meat eaters)

### Decision Fatigue is Real
- Current homepage has too much content
- Navigation is overwhelming
- Clicking nav links just shows pre-filtered search results
- No clear pathways based on user goals

### Valuable Content is Buried
- **Cuts info** under Learn > Ingredients — hard to find
- **"Easy recipes"** being searched but no landing page
- **How-to content** (e.g., "cook perfect steak") buried under Learn
- Learn content is NOT searchable — only recipes are

### Cooking Skill Levels Matter
- No "beginner" or "easy" pathway
- Less confident cooks need hand-holding
- "Easy" tag exists but not prominently surfaced
- Criteria for "easy": fewer ingredients, fewer pots, less time

### Seasonal Patterns
- **Sunday** = highest traffic day (weekly planning)
- **Winter** = slow cooking searches spike
- **Dec 23-25** = Lamb cooking temperatures page huge
- **Easter** = Lamb content spike
- Site team already rotates "What's for Dinner" section weekly
- **Opportunity:** More intentional seasonal surfacing on homepage

### Search Data (Algolia)
- Top searches are **cuts of meat** (gravy beef, mince, etc.)
- "Easy recipes" now appearing in top 10 (from SEO work)
- People searching for ideas, not specific recipes
- Shift from "beef stroganoff" to "easy mince recipes"

---

## User Segments (from Lassoo Segmentation)

### Meat-Loving Families (34% of households, 47% of market)
- **2.485M people**
- Beef 1-2x/week, lamb fortnightly
- Love red meat, believe in benefits
- Value convenience, appreciate pre-prepared ingredients
- 61% seek new recipes/inspiration
- Buy more mince than any other group
- $239M total beef & lamb spend

### Light Consumption Families (10% of households, 14% population)
- **720K people**
- Beef every 2-3 weeks, lamb monthly
- Less inspired by cooking — same meals on rotation
- Think red meat is expensive
- Buy mainly mince and sausages (familiar cuts)
- Less convinced on nutrition benefits
- More negative towards industry
- $91M total beef & lamb spend

### Key Behavioural Differences
| Dimension | Meat-Loving | Light Consumption |
|-----------|-------------|-------------------|
| Red meat attitude | Love it | Neutral |
| Cooking confidence | Higher | Lower |
| Recipe seeking | Active | Passive |
| Cut variety | Mix of prime/cheap | Mince & sausages only |
| Meal planning | Half meal plan | Same meals on repeat |

---

## User Journey Archetypes

1. **Convenient Recipe Seeker** — Has meat, needs quick dinner idea
2. **Beginner Cook** — New to beef/lamb, needs guidance
3. **Special Occasion Planner** — Easter lamb, Christmas roast
4. **Health-Conscious Eater** — Looking for lean, nutritious options
5. **Adventurous Home Chef** — Wants gourmet/international dishes
6. **Returning Member** — Regular visitor, meal planning

---

## Current Site Structure

### Navigation Issues
- Organised by content taxonomy, not user goals
- Too many items — overwhelming
- Menu clicks → pre-filtered search results (not curated pages)
- Learn content not searchable
- Beef listed before Lamb (long scroll on mobile)

### Homepage Sections
1. Hero with search
2. Quick links: Dinner, Lunch, Breakfast
3. Featured Recipes (updated with new recipes)
4. What's for Dinner (updated weekly for EDM)
5. Trending Recipes (occasionally updated)
6. Featured Chef

### What Works
- Great recipe photography
- Solid cut information (just buried)
- Print/save/share being used heavily
- Seasonal content rotation happening (just not prominent)

### What Doesn't Work
- Meal planner function exists but poorly communicated
- Save functionality requires login (not obvious)
- No easy/beginner pathway
- No "I have X cut" pathway
- Can't search Learn content

---

## Benchmark Sites (from team)
- delicious.com.au — Clean, good navigation
- dish.co.nz — Good layout
- recipesandeats.com.au — Everyone ends up there
- Marion's Kitchen
- Jamie Oliver (desktop good, mobile clunky)
- simple-home-eat.com

**Assignment:** Team to send mobile favourites with notes on what they like

---

## Technical Context
- **CMS:** Sanity (headless, flexible)
- **Frontend:** React
- **Search:** Algolia
- ~1200 recipes in database
- Site is mobile-first (80%+ traffic on mobile)

---

## Design Direction
- Follow current site design loosely
- UX focus over pixel-perfect
- Mobile-first
- Prototypes should be clickable/interactive
- Code should be React that devs can grab

---

## Key Quotes from Workshop

> "There really are two types of people: bought a cut and looking for how to cook it, and people looking for inspiration" — John

> "If we're the authority on beef and lamb, our best information shouldn't be tucked way under everything else" — Kirsten

> "I feel like there's quite a lot of decision fatigue when you get to the homepage" — Kirsten

> "We're trying to solve all of the things for all of the people" — Katie

> "Easy recipes is one of the category tags at the bottom. We don't have an actual landing page for it" — Kirsten

---

## Next Steps

1. ✅ Research consolidation (this document)
2. [ ] Sketch wireframes for 3 prototypes
3. [ ] Build React prototypes with Tailwind
4. [ ] Deploy to Vercel for clickable demos
5. [ ] Share with Blake for review before client presentation
