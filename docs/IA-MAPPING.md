# Information Architecture Mapping
## recipes.co.nz — Beef & Lamb New Zealand

**Document type:** UX Information Architecture & Navigation Redesign  
**Version:** 1.0  
**Date:** 9 February 2026  
**Author:** Ramage Digital  
**Status:** Draft for client review  

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Current IA Map](#2-current-ia-map)
3. [Proposed IA Map](#3-proposed-ia-map)
4. [Navigation Mapping Table](#4-navigation-mapping-table)
5. [Mobile Navigation Design](#5-mobile-navigation-design)
6. [URL & Content Strategy Notes](#6-url--content-strategy-notes)
7. [Proposed Homepage Wireframe](#7-proposed-homepage-wireframe)
8. [Appendix: Data Informing Decisions](#appendix-data-informing-decisions)

---

## 1. Executive Summary

### The Problem

The current recipes.co.nz navigation is organised around **content taxonomy** (what type of content is it?) rather than **user goals** (what is the person trying to do?). This results in:

- **Decision fatigue** on arrival — too many items, no clear pathway
- **Valuable content buried** — cuts information hidden 3 levels deep under Learn > Ingredients
- **No goal-based pathways** — no "I have a cut" journey, no "easy recipes" landing page, no confidence-level filtering
- **Protein-first hierarchy** — Beef listed before Lamb creates excessive scrolling on mobile (80%+ of traffic)
- **Search-only paradigm** — most navigation leads to pre-filtered Algolia results rather than curated experiences
- **Learn content invisible to search** — educational content (how-tos, cuts info) not indexed by Algolia

### The Approach

Restructure navigation around **two core user modes** identified in research:

1. **"I have a cut"** → Already purchased meat, need recipe inspiration (validated by Algolia data: top searches are cuts like "gravy beef", "mince")
2. **"I need inspiration"** → Planning ahead, browsing for ideas (Sunday = peak traffic day for weekly planning)

Layer in **confidence-level pathways** (easy → intermediate → adventurous) and **seasonal content rotation** to address the full range of user segments — from Light Consumption families (less confident, same meals on rotation) to Meat-Loving Families (active recipe seekers).

### Key Principles

| Principle | Rationale |
|---|---|
| Goal-based, not taxonomy-based | Users arrive with a task, not a content category |
| Mobile-first | 80%+ traffic is mobile — every decision tested on small screen |
| Minimal depth | 2 taps maximum to reach any recipe from homepage |
| Cuts are first-class content | Top searches are cuts — elevate from buried Learn subpage |
| Seasonal rotation over static nav | Content feels fresh, relevant to what's in season |
| Curated over filtered | Editorial collections outperform raw search results |
| Easy is a pathway, not a tag | "Easy recipes" needs a real landing page, not just a filter |

---

## 2. Current IA Map

### 2.1 Full Sitemap Tree

```
recipes.co.nz
│
├── 🏠 Homepage
│   ├── Hero with search bar
│   ├── Quick links: Dinner | Lunch | Breakfast
│   ├── Featured Recipes (updated with new recipes)
│   ├── What's for Dinner (updated weekly for EDM)
│   ├── Trending Recipes (occasionally updated)
│   └── Featured Chef
│
├── 📖 Recipes                          ⚠️ ISSUES NOTED BELOW
│   ├── Dinner                          → Pre-filtered Algolia search
│   ├── Lunch                           → Pre-filtered Algolia search
│   ├── Breakfast                       → Pre-filtered Algolia search
│   ├── Entertaining                    → Pre-filtered Algolia search
│   ├── Baking                          → Pre-filtered Algolia search
│   └── [Category tags at bottom]
│       ├── Quick & Easy
│       ├── Barbecue
│       ├── Slow Cooker
│       ├── Salads & Sides
│       └── [Various other tags]
│
├── 🥩 Beef                             ⚠️ ISSUES NOTED BELOW
│   ├── [Subcategories by cut]
│   │   ├── Mince
│   │   ├── Steak
│   │   ├── Roast
│   │   └── [etc.]
│   └── [Subcategories by occasion]
│       ├── Everyday
│       ├── Entertaining
│       └── [etc.]
│
├── 🐑 Lamb                             ⚠️ ISSUES NOTED BELOW
│   ├── [Subcategories by cut]
│   │   ├── Chops
│   │   ├── Leg
│   │   ├── Shoulder
│   │   └── [etc.]
│   └── [Subcategories by occasion]
│       ├── Everyday
│       ├── Entertaining
│       └── [etc.]
│
├── 📚 Learn                            ⚠️ ISSUES NOTED BELOW
│   ├── Ingredients                     🔴 BURIED — Cuts info here!
│   │   ├── Beef Cuts
│   │   │   ├── [Individual cut pages with photos, diagrams]
│   │   │   ├── Blade steak
│   │   │   ├── Gravy beef
│   │   │   ├── Mince
│   │   │   ├── Scotch fillet
│   │   │   └── [~20+ individual cuts]
│   │   └── Lamb Cuts
│   │       ├── [Individual cut pages with photos, diagrams]
│   │       ├── Leg
│   │       ├── Shoulder
│   │       ├── Rack
│   │       └── [~15+ individual cuts]
│   ├── How-Tos                         🔴 HIGH-VALUE, poorly surfaced
│   │   ├── How to Cook the Perfect Steak
│   │   ├── How to Roast Lamb
│   │   ├── [Cooking technique guides]
│   │   └── [Sorted by date, not usability]
│   └── Tips & Guides
│       ├── Nutrition articles
│       ├── Seasonal content
│       └── Listicles/collections
│
├── 🔍 Search                           → Algolia-powered recipe search
│   └── [Recipes only — Learn content NOT searchable]
│
├── 👤 People                            → Featured chefs/authors
│
├── 🥗 Salad Generator                   → Seasonal tool
│
├── 💾 Save / Print                      → Requires login
│   └── My Recipes (saved recipes)
│
├── 📅 Meal Planner                      🔴 EXISTS but poorly communicated
│   └── [Requires login, hidden functionality]
│
└── 🔧 Utility
    ├── About Us
    ├── Contact Us
    ├── My Account
    ├── Terms & Conditions
    ├── Policies
    └── Newsletter Sign-up
```

### 2.2 Issues by Navigation Level

#### Primary Navigation Issues

| Nav Item | Issue | Severity |
|---|---|---|
| **Recipes** | Leads to pre-filtered search results, not curated pages. Not ideal for SEO. No editorial experience. | 🔴 High |
| **Beef** | Protein-first hierarchy. On mobile, must scroll through all beef before reaching lamb. Duplicates Recipes content. | 🔴 High |
| **Lamb** | Positioned after Beef = requires scrolling on mobile. Treated identically to Beef despite different consumption patterns. | 🔴 High |
| **Learn** | Misleading label — hides the site's most authoritative content (cuts, how-tos). Not searchable via Algolia. | 🔴 High |
| **Search** | Only indexes recipes. Learn content invisible. Search logic inconsistent (protein-rich search returns entire site). | 🟡 Medium |
| **People** | Low-priority content occupying primary nav space. | 🟡 Medium |
| **Salad Generator** | Seasonal tool in primary nav — takes space year-round. | 🟡 Medium |

#### Buried/Hidden Valuable Content

| Content | Current Location | Why It's a Problem |
|---|---|---|
| **Cuts of meat info** (with diagrams showing position on animal) | Learn > Ingredients > [Beef/Lamb] > [Individual cut] | 3 clicks deep. Top searches are cuts (gravy beef, mince). This is the site's authority content — should be front and centre. |
| **How to cook the perfect steak** | Learn > How-Tos | Top-performing content buried under generic "Learn" label. High-value for less confident cooks. |
| **Lamb cooking temperatures** | Learn > How-Tos or Tips | Massive traffic spikes Dec 23–25 and Easter. Users find it via Google, not internal nav. |
| **Easy recipes** | Category tag (bottom of page) | Top 10 search term. No landing page. No pathway for less confident cooks. |
| **Meal planner** | Behind login, no communication | 50% of red meat eaters meal plan. Feature exists but users don't know about it. |
| **Nutrition information** | Learn > Tips & Guides | Valuable trust-building content. Important for Light Consumption segment who are sceptical about red meat nutrition. |

#### Structural Problems

1. **Everything is search results** — Clicking nav links shows pre-filtered Algolia results. No curated, editorial landing pages. No ability to tell a story or guide a journey.
2. **Flat hierarchy for deep content** — 1,200 recipes displayed via search pagination, not meaningful groupings.
3. **No user-mode awareness** — Site doesn't distinguish between "have a cut" and "need inspiration" users despite these being the two dominant modes.
4. **No skill-level filtering** — A beginner and a confident cook see the same content. No "easy" pathway despite user demand.
5. **Duplicate pathways** — Beef/Lamb nav items overlap with Recipes categories. Confusing: do I click "Beef" or "Recipes > Dinner"?

---

## 3. Proposed IA Map

### 3.1 Navigation Philosophy

**From:** "Here's everything we have, organised by what it is"  
**To:** "What are you trying to do? Let us help you get there"

The restructured navigation is built on three tiers:

1. **Primary Navigation** — Core user goals (3–4 items max)
2. **Contextual Navigation** — Mood picker / journey bar on homepage (changes content dynamically)
3. **Utility Navigation** — Search, account, save (always accessible, never dominant)

### 3.2 Proposed Sitemap

```
recipes.co.nz (PROPOSED)
│
├── 🏠 Homepage
│   ├── Search bar (persistent, top)
│   ├── 🎯 Mood Picker / Journey Bar
│   │   ├── "I have a cut" → Cut Explorer pathway
│   │   ├── "Inspire me" → Curated seasonal content
│   │   ├── "Quick & easy" → Easy recipes pathway
│   │   └── "Something special" → Entertaining/occasion pathway
│   ├── Seasonal Hero (rotates: summer BBQ → winter slow-cook → Easter lamb)
│   ├── What's for Dinner This Week (curated 4–6 recipes, refreshed weekly)
│   ├── Trending Now (auto-updated from analytics)
│   └── Featured Chef / Collection
│
├── 🥩 Cuts & Cooking                   [PRIMARY NAV]
│   │
│   ├── Beef Cuts                       → Visual cut explorer
│   │   ├── Overview (diagram showing cuts on animal)
│   │   ├── [Individual Cut Pages]
│   │   │   ├── What it is (description, diagram position)
│   │   │   ├── How to cook it (methods, temperatures, tips)
│   │   │   ├── Best recipes for this cut (linked)
│   │   │   └── Buy / What to look for
│   │   ├── Mince
│   │   ├── Steak (scotch fillet, sirloin, rump, etc.)
│   │   ├── Slow-cook cuts (gravy beef, blade, chuck)
│   │   ├── Roasting cuts (topside, silverside, rib eye)
│   │   └── Quick-cook cuts (stir-fry, schnitzel)
│   │
│   ├── Lamb Cuts                       → Visual cut explorer
│   │   ├── Overview (diagram showing cuts on animal)
│   │   ├── [Individual Cut Pages — same structure as beef]
│   │   ├── Chops & cutlets
│   │   ├── Leg (whole, butterflied, boneless)
│   │   ├── Shoulder
│   │   ├── Rack
│   │   ├── Shanks
│   │   └── Mince & sausages
│   │
│   └── How to Cook                     → Technique hub
│       ├── How to Cook the Perfect Steak
│       ├── How to Roast Lamb
│       ├── Slow Cooking Guide
│       ├── BBQ & Grilling Guide
│       ├── Stir-Fry Basics
│       ├── Cooking Temperatures Guide  🔥 (Dec/Easter spike page)
│       └── [More technique guides]
│
├── 🍽️ Recipes                          [PRIMARY NAV]
│   │
│   ├── Easy Recipes                    🆕 NEW LANDING PAGE
│   │   ├── ≤5 ingredients
│   │   ├── One-pot / one-pan meals
│   │   ├── Under 30 minutes
│   │   └── "First time cooking [X]" guides
│   │
│   ├── By Meal
│   │   ├── Weeknight Dinners
│   │   ├── Lunch
│   │   ├── Breakfast & Brunch
│   │   └── Meal Prep / Batch Cooking
│   │
│   ├── By Occasion
│   │   ├── Entertaining & Dinner Party
│   │   ├── BBQ & Outdoor
│   │   ├── Sunday Roast
│   │   ├── Easter
│   │   ├── Christmas
│   │   └── Budget-Friendly
│   │
│   ├── By Style
│   │   ├── Slow Cooker
│   │   ├── Salads & Sides
│   │   ├── Soups & Stews
│   │   ├── Baking & Pies
│   │   ├── International (Asian, Mediterranean, etc.)
│   │   └── Healthy & High-Protein
│   │
│   └── Collections                     🆕 NEW — Curated editorial
│       ├── This Week's Picks (replaces "What's for Dinner")
│       ├── Seasonal Spotlight (auto-rotates)
│       ├── Chef Collections
│       └── Listicles ("8 Dishes for National Lamb Day")
│
├── 💡 Tips & Nutrition                  [PRIMARY NAV]
│   ├── Cooking Tips
│   │   ├── Kitchen basics
│   │   ├── Seasoning & marinades
│   │   └── Storage & leftovers
│   ├── Nutrition & Health
│   │   ├── Benefits of beef & lamb
│   │   ├── Lean cuts guide
│   │   └── Balanced meal ideas
│   └── Seasonal Guides
│       ├── Winter warming
│       ├── Summer entertaining
│       └── Holiday cooking
│
├── 🔍 Search                           [UTILITY NAV — always visible]
│   └── Unified search: recipes + cuts + how-tos + articles
│       ├── Smart suggestions (when typing "gravy" → suggest "Gravy Beef" cut page)
│       ├── Filter: Protein | Meal | Time | Difficulty | Style
│       └── Results grouped: Recipes | Cuts & Guides | Collections
│
├── ❤️ My Recipes                        [UTILITY NAV — persistent icon]
│   ├── Saved recipes (no login wall for saving — cookie-based, prompt to register to sync)
│   ├── Recently viewed
│   ├── My meal plan (simplified — "this week's recipes")
│   └── Shopping list (future enhancement)
│
└── 🔧 Utility / Footer
    ├── About Beef & Lamb NZ
    ├── Contact Us
    ├── Newsletter Sign-up
    ├── People / Chefs (moved from primary nav)
    ├── Salad Generator (seasonal tool — linked contextually, not in nav)
    ├── My Account / Register
    ├── Terms & Conditions
    └── Policies
```

### 3.3 Primary Navigation Rationale

| Proposed Nav Item | What It Replaces | Why |
|---|---|---|
| **Cuts & Cooking** | Beef + Lamb + Learn > Ingredients + Learn > How-Tos | Unifies the "I have a cut" journey. Cuts are first-class content, not buried. Includes technique guides alongside cut info (natural pairing). Removes protein-first hierarchy — both beef and lamb are equal children. |
| **Recipes** | Recipes + (partial) Beef + (partial) Lamb | Goal-based structure: Easy, By Meal, By Occasion, By Style. Curated landing pages replace pre-filtered search. "Easy Recipes" gets a proper home. |
| **Tips & Nutrition** | Learn > Tips & Guides + nutrition content | Clearer label than "Learn". Builds trust (nutrition) and confidence (tips). Lighter-weight section — not core journey but important for authority. |
| **Search** (utility) | Search | Upgraded to unified search (recipes + cuts + articles). Persistent, always accessible. Smart suggestions based on top search terms. |
| **My Recipes** (utility) | Save/Print + Meal Planner | Simplified save functionality. No login wall for basic saving. Heart icon always visible. |

### 3.4 Content Mapping: Old → New

#### Cuts & Cooking (elevated from buried Learn content)

```
OLD: Learn > Ingredients > [Beef Cuts] > [Individual cut page]
NEW: Cuts & Cooking > Beef Cuts > [Individual cut page]
     ↑ Promoted from 3rd level to 2nd level
     ↑ Now includes linked recipes per cut
     ↑ Now searchable via unified search

OLD: Learn > Ingredients > [Lamb Cuts] > [Individual cut page]  
NEW: Cuts & Cooking > Lamb Cuts > [Individual cut page]

OLD: Learn > How-Tos > [Individual technique page]
NEW: Cuts & Cooking > How to Cook > [Individual technique page]
     ↑ Paired with cut content (natural user journey)

OLD: Beef > [category] > [recipes]
NEW: Cuts & Cooking > Beef Cuts > [Cut] > Best Recipes for [Cut]
     + Recipes > [various categories]
     ↑ Recipes appear in both contexts (cut page + recipe browse)
     
OLD: Lamb > [category] > [recipes]
NEW: Cuts & Cooking > Lamb Cuts > [Cut] > Best Recipes for [Cut]
     + Recipes > [various categories]
```

#### Recipes (restructured around goals)

```
OLD: Recipes > Dinner (pre-filtered search)
NEW: Recipes > By Meal > Weeknight Dinners (curated landing page)

OLD: Recipes > Lunch (pre-filtered search)
NEW: Recipes > By Meal > Lunch (curated landing page)

OLD: Recipes > Breakfast (pre-filtered search)
NEW: Recipes > By Meal > Breakfast & Brunch (curated landing page)

OLD: Recipes > Entertaining (pre-filtered search)
NEW: Recipes > By Occasion > Entertaining & Dinner Party (curated landing page)

OLD: Recipes > Baking (pre-filtered search)
NEW: Recipes > By Style > Baking & Pies (curated landing page)

OLD: [No landing page — tag only]
NEW: Recipes > Easy Recipes (NEW curated landing page)
     ↑ Top 10 search term now has a real home

OLD: [Category tags at page bottom]
NEW: Recipes > By Style > [Slow Cooker / Salads / Soups / etc.]
     ↑ Promoted from hidden tags to visible categories
```

#### Tips & Nutrition (simplified Learn)

```
OLD: Learn > Tips & Guides
NEW: Tips & Nutrition > Cooking Tips

OLD: [Scattered nutrition content]
NEW: Tips & Nutrition > Nutrition & Health

OLD: [Seasonal content in various locations]
NEW: Tips & Nutrition > Seasonal Guides
     + Homepage Seasonal Hero (rotates automatically)
     + Recipes > Collections > Seasonal Spotlight
```

---

## 4. Navigation Mapping Table

### 4.1 Complete Content Migration

| # | Current Location | Current Label | Proposed Location | Proposed Label | Change Type | Rationale |
|---|---|---|---|---|---|---|
| 1 | Primary nav | Recipes | Primary nav | Recipes | **Restructured** | Same label, entirely new internal structure. Goal-based subcategories replace flat search filters. |
| 2 | Primary nav > Recipes | Dinner | Recipes > By Meal | Weeknight Dinners | **Renamed + Curated** | Curated landing page replaces pre-filtered search. "Weeknight Dinners" is more goal-oriented than "Dinner". |
| 3 | Primary nav > Recipes | Lunch | Recipes > By Meal | Lunch | **Curated** | Same label, but now a curated landing page, not filtered search results. |
| 4 | Primary nav > Recipes | Breakfast | Recipes > By Meal | Breakfast & Brunch | **Renamed + Curated** | Expanded scope. Curated landing page. |
| 5 | Primary nav > Recipes | Entertaining | Recipes > By Occasion | Entertaining & Dinner Party | **Moved + Curated** | Moved to "By Occasion" grouping where it logically belongs. |
| 6 | Primary nav > Recipes | Baking | Recipes > By Style | Baking & Pies | **Moved + Curated** | Moved to "By Style" grouping. Baking is a cooking method, not a meal type. |
| 7 | Primary nav | Beef | Primary nav > Cuts & Cooking | Beef Cuts | **Demoted + Enriched** | No longer a top-level protein silo. Now a rich cut explorer within "Cuts & Cooking". Linked to recipes per cut. |
| 8 | Primary nav > Beef | [Subcategories by cut] | Cuts & Cooking > Beef Cuts | [Individual cut pages] | **Restructured** | Cut pages now include: description, diagram, cooking methods, and linked recipes. Single destination instead of filtered results. |
| 9 | Primary nav > Beef | [Subcategories by occasion] | Recipes > By Occasion | [Occasion categories] | **Merged** | Occasion-based recipe browsing consolidated into Recipes section. No more protein-first silos. |
| 10 | Primary nav | Lamb | Primary nav > Cuts & Cooking | Lamb Cuts | **Demoted + Enriched** | Same treatment as Beef. Equal prominence (no more scrolling past all beef to reach lamb on mobile). |
| 11 | Primary nav > Lamb | [Subcategories by cut] | Cuts & Cooking > Lamb Cuts | [Individual cut pages] | **Restructured** | Same enriched cut page format as beef. |
| 12 | Primary nav > Lamb | [Subcategories by occasion] | Recipes > By Occasion | [Occasion categories] | **Merged** | Consolidated with beef occasion content. |
| 13 | Primary nav | Learn | Primary nav | Cuts & Cooking + Tips & Nutrition | **Split** | "Learn" was too vague. Its valuable content is split into two clearer homes. |
| 14 | Learn > Ingredients | Ingredients | Cuts & Cooking > Beef/Lamb Cuts | Beef Cuts / Lamb Cuts | **Elevated** 🔺 | Promoted from 3rd-level buried content to 2nd-level primary feature. This is the site's authority content. |
| 15 | Learn > How-Tos | How-Tos | Cuts & Cooking > How to Cook | How to Cook | **Elevated + Reorganised** | Paired with cuts content. Technique guides now sit alongside the ingredients they relate to. |
| 16 | Learn > Tips & Guides | Tips & Guides | Tips & Nutrition > Cooking Tips | Cooking Tips | **Reorganised** | Clearer label, dedicated section. |
| 17 | Learn > [Nutrition content] | [Various] | Tips & Nutrition > Nutrition & Health | Nutrition & Health | **Consolidated** | All nutrition content in one place. Important for trust-building with Light Consumption segment. |
| 18 | Primary nav | Search | Utility nav (persistent) | Search | **Upgraded** | Now searches ALL content (recipes + cuts + articles). Smart suggestions for top search terms. |
| 19 | Primary nav | People | Footer / Utility | People / Chefs | **Demoted** | Not a core user goal. Moved to footer/utility. Chef content surfaces via recipe attribution and Collections. |
| 20 | Primary nav | Salad Generator | Contextual (seasonal) | Salad Generator | **Contextual** | Linked from summer seasonal content, not occupying permanent nav space. |
| 21 | Behind login | Save / Print | Utility nav (persistent icon) | My Recipes (❤️) | **Elevated + Simplified** | Heart icon always visible. Cookie-based saving (no login wall). Prompt to register for sync across devices. |
| 22 | Behind login | Meal Planner | My Recipes > My Meal Plan | My Meal Plan | **Simplified** | Simplified to "this week's recipes" rather than full day-by-day planner (nutritional limitations acknowledged). |
| 23 | Homepage | What's for Dinner | Recipes > Collections | This Week's Picks | **Renamed + Elevated** | Editorial collections are a content type, not just a homepage section. Also featured on homepage. |
| 24 | Homepage | Trending Recipes | Homepage + Recipes | Trending Now | **Maintained** | Auto-updated from analytics. Appears on homepage and within Recipes browse. |
| 25 | Homepage | Featured Chef | Homepage + Footer | Featured Chef | **Maintained** | Rotates on homepage. Chef profiles accessible via People in footer. |
| 26 | [Does not exist] | — | Recipes > Easy Recipes | Easy Recipes | **🆕 NEW** | Top 10 search term gets a dedicated landing page. Curated for ≤5 ingredients, one-pot, under 30 min. |
| 27 | [Does not exist] | — | Homepage | Mood Picker / Journey Bar | **🆕 NEW** | Interactive element addressing core user modes. Reduces decision fatigue on arrival. |
| 28 | [Does not exist] | — | Recipes > Collections | Collections | **🆕 NEW** | Curated editorial groupings (seasonal, thematic, chef-led). Replaces static homepage sections. |
| 29 | [Does not exist] | — | Recipes > By Occasion > Budget-Friendly | Budget-Friendly | **🆕 NEW** | Addresses Light Consumption segment price sensitivity. |
| 30 | [Category tag only] | Quick & Easy | Recipes > Easy Recipes | Easy Recipes | **Promoted** | From hidden tag to primary pathway with curated landing page. |
| 31 | [Category tag only] | Barbecue | Recipes > By Occasion > BBQ & Outdoor | BBQ & Outdoor | **Promoted** | From category tag to curated seasonal landing page. |
| 32 | [Category tag only] | Slow Cooker | Recipes > By Style > Slow Cooker | Slow Cooker | **Promoted** | From tag to landing page. Major search term in winter. |
| 33 | [Homepage section only] | Quick links: Dinner, Lunch, Breakfast | Homepage > Mood Picker | [Integrated into mood picker] | **Replaced** | Static quick links replaced by interactive, personalised mood picker. |

### 4.2 Content That Is Removed or Deprioritised

| Content | Current Location | Action | Rationale |
|---|---|---|---|
| Preference centre / heavy personalisation | Behind registration | **Remove** | Team acknowledged this was over-engineered. Replace with lightweight mood picker (no login required). |
| Automated onboarding emails (post-registration) | Email system | **Simplify** | Were shut off previously. Replace with simple welcome + "here's how to save recipes" email. |
| Day-by-day meal planner grid | Behind login | **Simplify to "this week's recipes"** | Can't recommend beef/lamb 7 days a week (MoH guidelines: 3–4x/week). Simplified list is more honest and useful. |

---

## 5. Mobile Navigation Design

### 5.1 Design Principles for Mobile

- **80%+ of traffic is mobile** — this is the primary design target
- Maximum **2 taps** to reach any recipe from homepage
- Touch targets minimum **44×44px** (Apple HIG)
- **No hamburger menu for primary actions** — mood picker and search always visible
- Scrollable horizontal chips for secondary navigation
- **Bottom navigation bar** for persistent actions (common in modern mobile-first sites)

### 5.2 Mobile Navigation Architecture

```
┌─────────────────────────────────────┐
│ 🔍 Search recipes, cuts, tips...    │  ← Persistent search bar (top)
├─────────────────────────────────────┤
│                                     │
│         [PAGE CONTENT]              │
│                                     │
├─────────────────────────────────────┤
│  🏠    🥩    🍽️    💡    ❤️        │  ← Bottom nav bar (persistent)
│ Home  Cuts  Recipes Tips  Saved     │
└─────────────────────────────────────┘
```

#### Bottom Navigation Bar (5 items — iOS/Android standard)

| Icon | Label | Tap Action |
|---|---|---|
| 🏠 | Home | Returns to homepage with mood picker |
| 🥩 | Cuts | Opens cut explorer (choose beef or lamb, then browse cuts visually) |
| 🍽️ | Recipes | Opens recipe browse with Easy / By Meal / By Occasion / By Style tabs |
| 💡 | Tips | Opens Tips & Nutrition hub |
| ❤️ | Saved | Opens My Recipes (saved, recently viewed, meal plan) |

#### Why Bottom Nav, Not Hamburger

Research consistently shows that hamburger menus reduce discoverability by 50%+ on mobile. A persistent bottom bar:
- Shows all primary destinations at all times
- Matches user expectations (Instagram, YouTube, banking apps)
- One tap to any primary section
- Current section highlighted (wayfinding)

### 5.3 Mobile Homepage with Mood Picker

```
┌─────────────────────────────────────┐
│ 🔍 Search recipes, cuts, tips...    │
├─────────────────────────────────────┤
│                                     │
│  What are you in the mood for?      │
│                                     │
│  ┌─────────┐ ┌─────────┐           │
│  │  🥩     │ │  ✨     │           │
│  │ I have  │ │ Inspire │           │
│  │ a cut   │ │   me    │           │
│  └─────────┘ └─────────┘           │
│  ┌─────────┐ ┌─────────┐           │
│  │  ⏱️     │ │  🎉     │           │
│  │ Quick   │ │Something│           │
│  │ & easy  │ │ special │           │
│  └─────────┘ └─────────┘           │
│                                     │
│  ─── This Week's Picks ───          │
│  [Recipe Card] [Recipe Card] →      │
│  (horizontally scrollable)          │
│                                     │
│  ─── Trending Now ────              │
│  [Recipe Card] [Recipe Card] →      │
│                                     │
│  ─── [Seasonal Section] ───         │
│  "Winter Slow-Cook Favourites"      │
│  [Recipe Card] [Recipe Card] →      │
│                                     │
│  ─── Featured Chef ────             │
│  [Chef Card with photo & recipes]   │
│                                     │
├─────────────────────────────────────┤
│  🏠    🥩    🍽️    💡    ❤️        │
│ Home  Cuts  Recipes Tips  Saved     │
└─────────────────────────────────────┘
```

### 5.4 Mood Picker Flows (Mobile)

#### Flow 1: "I have a cut"
```
Tap "I have a cut"
    → Choose: Beef | Lamb (two large tap targets)
        → See visual cut grid (photos, not text list)
            → Tap a cut (e.g., "Mince")
                → Cut page: What it is | How to cook it | Recipes
                    → Tap a recipe → Recipe page
                    
Total taps to recipe: 4 (mood → protein → cut → recipe)
```

#### Flow 2: "Inspire me"
```
Tap "Inspire me"
    → Curated seasonal content changes based on time of year:
        Summer: BBQ ideas, salads, quick meals
        Winter: Slow cooker, soups, comfort food
        Easter: Lamb roasts, family feasts
        Dec: Christmas lamb, hosting guides
    → Horizontal scroll recipe cards
        → Tap a recipe → Recipe page
        
Total taps to recipe: 2 (mood → recipe)
```

#### Flow 3: "Quick & easy"
```
Tap "Quick & easy"
    → Easy Recipes landing page
        → Filter chips: Under 30 min | 5 ingredients | One pot
        → Sorted by popularity
        → Tap a recipe → Recipe page
        
Total taps to recipe: 2 (mood → recipe)
```

#### Flow 4: "Something special"
```
Tap "Something special"
    → Occasion-based landing page
        → Tabs: Dinner party | Sunday roast | Holiday | BBQ
        → Curated premium recipes
        → Tap a recipe → Recipe page
        
Total taps to recipe: 2–3 (mood → [occasion] → recipe)
```

### 5.5 Mood Picker Behaviour

The mood picker is **not a modal or wizard** — it's an inline section at the top of the homepage that:
- Shows on every homepage visit (above the fold on mobile)
- Can be dismissed/minimised by scrolling past it
- Does not require login or preference storage
- **Changes the content below it** when a mood is selected:
  - "I have a cut" → homepage content shifts to cut explorer
  - "Inspire me" → homepage shows seasonal collections
  - "Quick & easy" → homepage shows easy recipes, sorted by time
  - "Something special" → homepage shows entertaining recipes
- Returns to default state on next visit (no cookie persistence needed — keep it simple)
- On desktop, the four options sit as a horizontal bar below the hero

### 5.6 Mobile: Cuts Explorer Navigation

The current problem: Beef is listed before Lamb, requiring excessive scrolling. All cuts are in a text list.

**Proposed mobile cut explorer:**

```
┌─────────────────────────────────────┐
│ 🔍 Search cuts...                   │
├─────────────────────────────────────┤
│                                     │
│  ┌──────────────┐ ┌──────────────┐  │
│  │   [Beef      │ │   [Lamb      │  │
│  │    diagram]  │ │    diagram]  │  │
│  │              │ │              │  │
│  │  Beef Cuts   │ │  Lamb Cuts   │  │
│  └──────────────┘ └──────────────┘  │
│                                     │
│  Popular Cuts                       │
│  [Mince] [Steak] [Gravy Beef]      │
│  [Lamb Chops] [Lamb Leg] [Shanks]  │
│  (scrollable chips)                 │
│                                     │
│  ─── How to Cook ────               │
│  [Perfect Steak] [Roast Lamb]  →    │
│                                     │
├─────────────────────────────────────┤
│  🏠    🥩    🍽️    💡    ❤️        │
│ Home  Cuts  Recipes Tips  Saved     │
└─────────────────────────────────────┘
```

**After tapping "Beef Cuts":**

```
┌─────────────────────────────────────┐
│ ← Beef Cuts                        │
├─────────────────────────────────────┤
│                                     │
│  [Beef diagram with tappable        │
│   regions highlighting cuts]        │
│                                     │
│  Or browse by type:                 │
│                                     │
│  Quick Cook          Slow Cook      │
│  ┌──────────┐       ┌──────────┐   │
│  │ Steak    │       │ Gravy    │   │
│  │ Stir-fry │       │ Blade    │   │
│  │ Schnitzel│       │ Chuck    │   │
│  └──────────┘       └──────────┘   │
│                                     │
│  Roasting            Everyday       │
│  ┌──────────┐       ┌──────────┐   │
│  │ Topside  │       │ Mince    │   │
│  │ Sirloin  │       │ Sausages │   │
│  │ Rib eye  │       │ Burgers  │   │
│  └──────────┘       └──────────┘   │
│                                     │
├─────────────────────────────────────┤
│  🏠    🥩    🍽️    💡    ❤️        │
│ Home  Cuts  Recipes Tips  Saved     │
└─────────────────────────────────────┘
```

---

## 6. URL & Content Strategy Notes

### 6.1 Landing Pages vs Search Filters

A core problem with the current site is that navigation leads to **pre-filtered Algolia search results** rather than **curated landing pages**. This is poor for:
- **SEO** — search result pages aren't indexable/rankable
- **User experience** — no editorial voice, no storytelling, no guidance
- **Engagement** — raw results don't build trust or inspire

#### Proposed: What Gets a Landing Page

| Content | Type | URL | Why a Landing Page |
|---|---|---|---|
| Easy Recipes | **🆕 New landing page** | `/recipes/easy/` | Top 10 search term. Curated intro + criteria explanation + recipe grid. SEO target: "easy beef recipes NZ", "easy lamb recipes NZ". |
| Weeknight Dinners | **🆕 New landing page** | `/recipes/weeknight-dinners/` | Replaces generic "Dinner" filter. Curated, editorial intro, seasonal rotation. |
| Individual beef cuts | **Enriched existing** | `/cuts/beef/[cut-name]/` | Elevates from `/learn/ingredients/`. Adds recipes, cooking methods, buying tips. |
| Individual lamb cuts | **Enriched existing** | `/cuts/lamb/[cut-name]/` | Same as above. |
| How to Cook [X] | **Enriched existing** | `/cuts/how-to-cook/[topic]/` | Elevates from `/learn/how-tos/`. Cross-links to relevant cuts and recipes. |
| Slow Cooker | **🆕 New landing page** | `/recipes/slow-cooker/` | Major search term (winter). Curated collection with seasonal rotation. |
| BBQ & Outdoor | **🆕 New landing page** | `/recipes/bbq/` | Seasonal (summer). Curated with technique tips inline. |
| Budget-Friendly | **🆕 New landing page** | `/recipes/budget-friendly/` | Addresses price sensitivity (Light Consumption segment). |
| Sunday Roast | **🆕 New landing page** | `/recipes/sunday-roast/` | Sunday = peak traffic day. Give these users a home. |
| Collections (editorial) | **🆕 New content type** | `/collections/[collection-name]/` | Replaces listicles scattered across Learn. "8 Dishes for National Lamb Day" etc. |
| Cooking Temperatures | **Enriched existing** | `/cuts/how-to-cook/cooking-temperatures/` | Massive Dec/Easter traffic. Enrich with printable guide, diagrams. |

#### Proposed: What Stays as Search + Filter

| Content | Approach | Why |
|---|---|---|
| Full recipe catalogue (1,200+) | Algolia search with improved filters | Too many recipes for manual curation. Search + filter is the right tool here. |
| Recipe results within a cut page | Algolia filtered by cut tag | Cut pages show "Recipes with [cut]" — dynamic, always up to date. |
| Niche category combinations | Search filter | e.g., "lamb + Asian + quick" — too specific for a landing page. |

### 6.2 URL Structure: Proposed Hierarchy

```
recipes.co.nz/                              Homepage
recipes.co.nz/recipes/                      Recipe browse hub
recipes.co.nz/recipes/easy/                 Easy Recipes landing page
recipes.co.nz/recipes/weeknight-dinners/    Weeknight Dinners landing page
recipes.co.nz/recipes/slow-cooker/          Slow Cooker landing page
recipes.co.nz/recipes/bbq/                  BBQ landing page
recipes.co.nz/recipes/sunday-roast/         Sunday Roast landing page
recipes.co.nz/recipes/budget-friendly/      Budget-Friendly landing page
recipes.co.nz/recipes/entertaining/         Entertaining landing page
recipes.co.nz/recipes/[recipe-slug]/        Individual recipe page (unchanged)
recipes.co.nz/cuts/                         Cut explorer hub
recipes.co.nz/cuts/beef/                    Beef cuts overview (with diagram)
recipes.co.nz/cuts/beef/[cut-name]/         Individual beef cut page
recipes.co.nz/cuts/lamb/                    Lamb cuts overview (with diagram)
recipes.co.nz/cuts/lamb/[cut-name]/         Individual lamb cut page
recipes.co.nz/cuts/how-to-cook/             How to Cook hub
recipes.co.nz/cuts/how-to-cook/[topic]/     Individual technique guide
recipes.co.nz/tips/                         Tips & Nutrition hub
recipes.co.nz/tips/[article-slug]/          Individual tip/nutrition article
recipes.co.nz/collections/                  Collections hub
recipes.co.nz/collections/[collection]/     Individual curated collection
recipes.co.nz/my-recipes/                   Saved recipes (user's collection)
recipes.co.nz/search/                       Search results page
```

### 6.3 SEO Considerations

#### Redirects Required

| Old URL | New URL | Type |
|---|---|---|
| `/beef/` | `/cuts/beef/` | 301 redirect |
| `/lamb/` | `/cuts/lamb/` | 301 redirect |
| `/learn/` | `/tips/` | 301 redirect |
| `/learn/ingredients/` | `/cuts/` | 301 redirect |
| `/learn/ingredients/[cut]/` | `/cuts/beef/[cut]/` or `/cuts/lamb/[cut]/` | 301 redirect (per item) |
| `/learn/how-tos/` | `/cuts/how-to-cook/` | 301 redirect |
| `/learn/how-tos/[topic]/` | `/cuts/how-to-cook/[topic]/` | 301 redirect (per item) |
| `/learn/tips-and-guides/` | `/tips/` | 301 redirect |
| `/recipes/` (if pre-filtered pages had URLs) | Corresponding new landing page | 301 redirect |

#### SEO Opportunities

1. **"Easy beef recipes NZ"** — Currently no landing page. New `/recipes/easy/` page targets this high-intent search.
2. **"How to cook [cut]"** — Technique guides at `/cuts/how-to-cook/` can rank for informational queries that currently go to competitors.
3. **"[Cut name] recipes"** — Enriched cut pages at `/cuts/beef/[cut]/` include recipe sections, competing for "[cut] recipes" searches.
4. **Seasonal landing pages** — `/recipes/slow-cooker/`, `/recipes/bbq/` target seasonal search intent.
5. **Internal linking** — Every recipe page links back to its cut page. Every cut page links to technique guides. Creates a strong internal link graph.

#### Algolia Search Upgrade

| Current | Proposed |
|---|---|
| Searches recipes only | Searches recipes + cuts + how-tos + articles |
| Generic keyword matching | Smart suggestions: "gravy" → "Gravy Beef (cut)" + "Gravy beef recipes" |
| Single result type | Grouped results: "Recipes" / "Cuts & Guides" / "Collections" |
| No difficulty filtering | Filter by: Easy / Intermediate / Adventurous |
| No time filtering | Filter by: Under 30 min / 30–60 min / 60+ min |

### 6.4 Content Creation Needed

| New Content | Priority | Effort | Notes |
|---|---|---|---|
| Easy Recipes landing page | 🔴 High | Low | Curate from existing "easy" tagged recipes. Add editorial intro. |
| Enriched cut pages (add recipes, cooking methods) | 🔴 High | Medium | Content exists separately — needs linking/combining. Sanity CMS supports references. |
| Weeknight Dinners landing page | 🔴 High | Low | Curate from existing "dinner" recipes. Filter for <45 min, <8 ingredients. |
| Slow Cooker landing page | 🟡 Medium | Low | Curate from existing slow cooker tag. Seasonal — prioritise for winter. |
| BBQ landing page | 🟡 Medium | Low | Curate from existing BBQ tag. Seasonal — prioritise for summer. |
| Budget-Friendly landing page | 🟡 Medium | Medium | May need new tagging of existing recipes by cost-per-serve. |
| Sunday Roast landing page | 🟡 Medium | Low | Curate from existing roast recipes. Target Sunday traffic spike. |
| Collections system in CMS | 🟡 Medium | Medium | New content type in Sanity. Enables editorial curation (listicles, seasonal, thematic). |
| Unified search configuration | 🔴 High | Medium | Algolia indexing needs to include Learn/cuts content. Smart suggestions config. |

---

## 7. Proposed Homepage Wireframe

### 7.1 Mobile Homepage (Primary — 80%+ traffic)

```
┌─────────────────────────────────────────────┐
│                                             │
│  recipes.co.nz         [❤️ 3]  [👤]        │  ← Slim header: logo, saved count, account
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  🔍 What are you looking for?               │  ← Search bar (always visible, top)
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │                                     │    │
│  │  [SEASONAL HERO IMAGE]              │    │  ← Rotates seasonally
│  │                                     │    │    Summer: BBQ scene
│  │  "Winter Comfort Food"              │    │    Winter: Slow cooker/stew
│  │   Cosy recipes for cold nights →    │    │    Dec: Lamb roast table
│  │                                     │    │    Easter: Family feast
│  └─────────────────────────────────────┘    │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  What are you in the mood for?              │  ← MOOD PICKER
│                                             │
│  ┌──────────────────┐ ┌──────────────────┐  │
│  │                  │ │                  │  │
│  │    🥩            │ │    ✨            │  │
│  │  I have a cut    │ │  Inspire me      │  │
│  │                  │ │                  │  │
│  └──────────────────┘ └──────────────────┘  │
│  ┌──────────────────┐ ┌──────────────────┐  │
│  │                  │ │                  │  │
│  │    ⏱️            │ │    🎉            │  │
│  │  Quick & easy    │ │ Something special │  │
│  │                  │ │                  │  │
│  └──────────────────┘ └──────────────────┘  │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  This Week's Picks                   See all│  ← Curated weekly (for EDM sync)
│                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ [Photo]  │ │ [Photo]  │ │ [Photo]  │    │  ← Horizontal scroll cards
│  │          │ │          │ │          │    │
│  │ Cheeky   │ │ One-Pan  │ │ Lamb     │    │
│  │ Cheese-  │ │ Beef     │ │ Kofta    │    │
│  │ burger   │ │ Stir-Fry │ │ Bowls    │    │
│  │ Bowl     │ │          │ │          │    │
│  │ ⏱️ 25min │ │ ⏱️ 20min │ │ ⏱️ 35min │    │
│  │ ⭐ Easy  │ │ ⭐ Easy  │ │ ⭐ Med   │    │
│  └──────────┘ └──────────┘ └──────────┘    │
│                                     →→→     │  ← Swipe indicator
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Popular Cuts Right Now              See all│  ← NEW section — surfaces cut content
│                                             │
│  ┌────────┐ ┌────────┐ ┌────────┐          │
│  │ [Cut   │ │ [Cut   │ │ [Cut   │          │  ← Scrollable cut cards
│  │  photo]│ │  photo]│ │  photo]│          │
│  │ Mince  │ │ Gravy  │ │ Lamb   │          │
│  │ 47     │ │ Beef   │ │ Chops  │          │
│  │recipes │ │ 23     │ │ 31     │          │
│  │        │ │recipes │ │recipes │          │
│  └────────┘ └────────┘ └────────┘          │
│                                     →→→     │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Trending Now                        See all│  ← Auto-updated from analytics
│                                             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ [Photo]  │ │ [Photo]  │ │ [Photo]  │    │
│  │ Beef     │ │ Slow-    │ │ Easy     │    │
│  │ Strogan- │ │ Cooked   │ │ Lamb     │    │
│  │ off      │ │ Lamb     │ │ Stir-Fry │    │
│  │          │ │ Shoulder │ │          │    │
│  └──────────┘ └──────────┘ └──────────┘    │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Learn to Cook with Confidence              │  ← NEW section — addresses beginners
│                                             │
│  ┌──────────────────┐ ┌──────────────────┐  │
│  │ 🥩               │ │ 🐑               │  │
│  │ How to Cook the  │ │ How to Roast     │  │
│  │ Perfect Steak    │ │ Lamb             │  │
│  └──────────────────┘ └──────────────────┘  │
│  ┌──────────────────┐ ┌──────────────────┐  │
│  │ 🌡️               │ │ 🍲               │  │
│  │ Cooking          │ │ Slow Cooking     │  │
│  │ Temperatures     │ │ Guide            │  │
│  └──────────────────┘ └──────────────────┘  │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  Featured Chef                              │
│  ┌─────────────────────────────────────┐    │
│  │  [Chef Photo]                       │    │
│  │  Livi Kitson-Clark                  │    │
│  │  Registered dietitian · 23 recipes  │    │
│  │  See her recipes →                  │    │
│  └─────────────────────────────────────┘    │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  📬 Get weekly recipe inspiration           │  ← Newsletter CTA
│  [Email input         ] [Sign up]           │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  FOOTER                                     │
│  About · Contact · People · T&Cs · Policies│
│  [Facebook] [Instagram] [Pinterest]         │
│                                             │
├─────────────────────────────────────────────┤
│  🏠    🥩    🍽️    💡    ❤️                 │  ← Persistent bottom nav
│ Home  Cuts  Recipes Tips  Saved             │
└─────────────────────────────────────────────┘
```

### 7.2 Desktop Homepage

```
┌────────────────────────────────────────────────────────────────────────────────┐
│  [Logo] recipes.co.nz          Cuts & Cooking  Recipes  Tips      🔍  ❤️  👤  │
├────────────────────────────────────────────────────────────────────────────────┤
│                                                                                │
│  ┌──────────────────────────────────────────────────────────────────────────┐  │
│  │                                                                          │  │
│  │                    [SEASONAL HERO — Full width]                          │  │
│  │                                                                          │  │
│  │            🔍 Search recipes, cuts, cooking tips...                      │  │
│  │                                                                          │  │
│  │   "Winter Comfort Food — Cosy recipes for cold nights"                  │  │
│  │                                                                          │  │
│  └──────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │  What are you in the mood for?                                         │   │
│  │                                                                         │   │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │   │
│  │  │  🥩          │ │  ✨          │ │  ⏱️          │ │  🎉          │   │   │
│  │  │ I have a cut │ │  Inspire me  │ │ Quick & easy │ │  Something   │   │   │
│  │  │              │ │              │ │              │ │  special     │   │   │
│  │  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                │
│  This Week's Picks                                              See all →      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │   [Photo]    │ │   [Photo]    │ │   [Photo]    │ │   [Photo]    │          │
│  │ Cheeky       │ │ One-Pan Beef │ │ Lamb Kofta   │ │ Sheet Pan    │          │
│  │ Cheeseburger │ │ Stir-Fry     │ │ Bowls        │ │ Kebabs       │          │
│  │ Bowl         │ │              │ │              │ │              │          │
│  │ ⏱️ 25m ⭐Easy │ │ ⏱️ 20m ⭐Easy │ │ ⏱️ 35m ⭐Med  │ │ ⏱️ 30m ⭐Easy │          │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                                                │
│  ┌───────────────────────────────────┐ ┌──────────────────────────────────┐    │
│  │  Popular Cuts Right Now           │ │  Learn to Cook with Confidence   │    │
│  │                                   │ │                                  │    │
│  │  [Mince] [Gravy Beef] [Steak]    │ │  • How to Cook the Perfect Steak │    │
│  │  [Lamb Chops] [Lamb Leg]         │ │  • How to Roast Lamb             │    │
│  │  [Shanks] [Lamb Shoulder]        │ │  • Cooking Temperatures Guide    │    │
│  │                                   │ │  • Slow Cooking 101              │    │
│  │  Explore all cuts →               │ │                                  │    │
│  └───────────────────────────────────┘ └──────────────────────────────────┘    │
│                                                                                │
│  Trending Now                                                    See all →     │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐          │
│  │   [Photo]    │ │   [Photo]    │ │   [Photo]    │ │   [Photo]    │          │
│  │ Beef         │ │ Slow-Cooked  │ │ Easy Lamb    │ │ Spag Bol     │          │
│  │ Stroganoff   │ │ Lamb Shoulder│ │ Stir-Fry     │ │              │          │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘          │
│                                                                                │
│  ┌──────────────────────────────────────────────────────────────────────────┐  │
│  │  Featured Chef: Livi Kitson-Clark · 23 Recipes · See her recipes →      │  │
│  └──────────────────────────────────────────────────────────────────────────┘  │
│                                                                                │
│  📬 Get weekly recipe inspiration        [Email input        ] [Sign up]       │
│                                                                                │
├────────────────────────────────────────────────────────────────────────────────┤
│  About · Contact · People · Terms · Policies    [FB] [IG] [Pinterest] [X]     │
└────────────────────────────────────────────────────────────────────────────────┘
```

### 7.3 Seasonal Content Rotation Schedule

The homepage hero, mood picker "Inspire me" results, and seasonal sections rotate on this schedule:

| Period | Theme | Hero Image | Seasonal Section | Key Recipes Surfaced |
|---|---|---|---|---|
| **Dec 1–31** | Summer Entertaining | BBQ/outdoor table | "Summer BBQ Favourites" | Lamb roast temps, BBQ steaks, salads, Christmas lamb |
| **Jan–Feb** | Summer Easy | Light salad/BBQ | "Quick Summer Meals" | Salads, stir-fries, easy BBQ, kebabs |
| **Mar** | Autumn Transition | Hearty table setting | "Autumn Comfort" | Easter lamb, slow-cook intro, stews |
| **Apr–May** | Autumn/Easter | Family feast (lamb) | "Easter Entertaining" → "Warming Dinners" | Lamb roast, lamb leg, family meals |
| **Jun–Aug** | Winter Comfort | Slow cooker / soup | "Winter Slow-Cook Favourites" | Slow cooker, soups, casseroles, pies, gravy beef |
| **Sep–Oct** | Spring Fresh | Light/bright cooking | "Spring Refresh" | Lighter meals, lamb chops, fresh sides |
| **Nov** | Pre-Summer | Outdoor/social | "Getting Ready for Summer" | BBQ prep, marinades, entertaining |

**Implementation note:** This can be managed via Sanity CMS "seasonal content" document type with date ranges. Content team sets it up once per season and it auto-rotates.

### 7.4 Homepage Sections: Current → Proposed

| Current Section | Position | Proposed Section | Position | Change |
|---|---|---|---|---|
| Hero with search | 1 | Seasonal hero with search | 1 | Search stays. Hero becomes seasonal with editorial messaging. |
| Quick links (Dinner, Lunch, Breakfast) | 2 | **Mood Picker** (4 options) | 2 | Replaces static category links with goal-based interactive options. |
| Featured Recipes | 3 | **This Week's Picks** | 3 | Renamed. Same update cadence. Now shows time + difficulty. |
| What's for Dinner | 4 | **[Merged into "This Week's Picks"]** | — | Combined. One curated weekly section instead of two. |
| Trending Recipes | 5 | **Popular Cuts Right Now** + **Trending Now** | 4–5 | Split: one section for cuts (new), one for trending recipes. |
| Featured Chef | 6 | Featured Chef | 7 | Maintained but positioned lower. |
| — | — | **🆕 Learn to Cook with Confidence** | 6 | NEW. Surfaces how-to content for less confident cooks. |
| — | — | **🆕 Newsletter CTA** | 8 | Dedicated sign-up section above footer. |

---

## Appendix: Data Informing Decisions

### A.1 User Research Summary

| Data Point | Source | Implication |
|---|---|---|
| Top searches are cuts (gravy beef, mince) not recipe names | Algolia (3-month data) | Cuts content must be first-class, not buried |
| "Easy recipes" appearing in top 10 searches | Algolia + SEO data | Needs a landing page, not just a tag |
| Sunday = highest traffic day | GA4 | Weekly planning behaviour. Homepage should support meal planning on Sundays. |
| 80%+ mobile traffic | GA4 | Mobile-first design is non-negotiable |
| Print/save/share used heavily | GA4 event tracking | Save functionality needs to be more visible (not behind login wall) |
| Winter = slow cooking spike | GA4 seasonal | Seasonal content rotation justified |
| Dec 23–25 = lamb cooking temperatures spike | GA4 | Cooking temperatures page needs prominence (not buried in Learn) |
| Easter = lamb content spike | GA4 | Easter lamb collection needs to be a thing |
| Search shifting from specific recipes to ideas ("easy mince recipes") | Algolia + team observation | Users want inspiration, not just search results |

### A.2 User Segments & Proposed Pathways

| Segment | % of Households | Primary Mode | Confidence | Proposed Pathway |
|---|---|---|---|---|
| **Meat-Loving Families** | 34% | Both "have a cut" and "inspiration" | Higher | Mood picker → Cut explorer / Seasonal content. Already engaged — help them find faster. |
| **Light Consumption Families** | 10% | "Need inspiration" | Lower | Mood picker → "Quick & easy". Easy Recipes landing page. How-to guides. Build confidence. |
| **Special Occasion Planners** | Variable | "Something special" | Variable | Mood picker → "Something special". Seasonal collections (Easter, Christmas). |
| **Cut-Confused Shoppers** | Variable | "I have a cut" | Lower | Mood picker → "I have a cut" → Cut explorer with visual diagrams. How to cook guides per cut. |

### A.3 User Journey Archetypes (Proposed)

#### Journey 1: "I bought gravy beef on special — what do I make?"
```
Homepage → "I have a cut" → Beef → Gravy Beef cut page → 
  See recipes (slow-cook beef stew, Thai beef curry, etc.) → 
  Tap recipe → Cook → ❤️ Save for next time
```

#### Journey 2: "It's Sunday, planning the week's meals"
```
Homepage → Browse "This Week's Picks" → 
  Save a few recipes (❤️) → 
  Tap "Inspire me" → Seasonal suggestions → 
  Save more → Check My Recipes → 
  Plan the week
```

#### Journey 3: "I'm not a confident cook, want something simple"
```
Homepage → "Quick & easy" → Easy Recipes landing page → 
  Filter: Under 30 min → Tap recipe → 
  See ingredients (only 5!) → See linked "How to Cook" guide → 
  Feel confident → Cook → ❤️ Save
```

#### Journey 4: "Christmas Day — need to nail the lamb roast"
```
Google: "lamb roast temperature NZ" → 
  Cooking Temperatures page (now prominent, enriched) → 
  See linked: "How to Roast Lamb" guide → 
  See linked: Lamb leg cut page with recipe suggestions → 
  Choose recipe → Cook → Success
```

#### Journey 5: "Browsing Instagram, see a recipe comment"
```
Instagram → DM link → Recipe page directly → 
  Like it → ❤️ Save (no login required!) → 
  Tap "More like this" → Related recipes by cut/style → 
  Explore further
```

---

## Document History

| Version | Date | Author | Changes |
|---|---|---|---|
| 1.0 | 9 Feb 2026 | Ramage Digital | Initial IA mapping document |

---

*This document should be read alongside the [Research Summary](./RESEARCH-SUMMARY.md) and reviewed against the live site at recipes.co.nz. The proposed IA will be validated through clickable prototypes before implementation recommendations are finalised.*
