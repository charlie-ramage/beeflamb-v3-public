import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Info } from 'lucide-react'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'

const BEEF_CUTS = [
  { id: 'mince', name: 'Mince',
    cooking: ['Pan-fry', 'Slow cook', 'Grill'],
    description: 'Ground beef, perfect for quick weeknight meals. Versatile and budget-friendly.',
    recipes: 187, popular: true,
    image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=400&h=300&fit=crop' },
  { id: 'ribeye', name: 'Ribeye',
    cooking: ['Pan-fry', 'Grill', 'BBQ'],
    description: 'Well-marbled, tender and full of flavour. A steakhouse favourite.',
    recipes: 34,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop' },
  { id: 'sirloin', name: 'Sirloin',
    cooking: ['Pan-fry', 'Grill', 'Roast'],
    description: 'Lean and tender, great all-rounder steak for any occasion.',
    recipes: 45,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop' },
  { id: 'rump', name: 'Rump',
    cooking: ['Pan-fry', 'Grill', 'Roast'],
    description: 'Flavourful and economical steak cut. Best cooked medium-rare.',
    recipes: 38,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop' },
  { id: 'brisket', name: 'Brisket',
    cooking: ['Slow cook', 'Smoke', 'Braise'],
    description: 'Perfect for low and slow cooking. Melts in your mouth when done right.',
    recipes: 23,
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=400&h=300&fit=crop' },
  { id: 'chuck', name: 'Chuck',
    cooking: ['Slow cook', 'Braise', 'Stew'],
    description: 'Hard-working muscle, incredible when braised low and slow.',
    recipes: 56,
    image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop' },
  { id: 'gravy-beef', name: 'Gravy Beef',
    cooking: ['Slow cook', 'Stew', 'Casserole'],
    description: 'Pre-diced beef for hearty stews and casseroles. Winter favourite.',
    recipes: 34, popular: true,
    image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop' },
  { id: 'fillet', name: 'Eye Fillet',
    cooking: ['Pan-fry', 'Grill', 'Roast'],
    description: 'The most tender cut of beef. Perfect for special occasions.',
    recipes: 28,
    image: 'https://images.unsplash.com/photo-1558030137-a56c1b004fa3?w=400&h=300&fit=crop' },
]

const LAMB_CUTS = [
  { id: 'chops', name: 'Chops',
    cooking: ['Pan-fry', 'Grill', 'BBQ'],
    description: 'Quick-cooking favourite for weeknights. Ready in under 15 minutes.',
    recipes: 76, popular: true,
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop' },
  { id: 'leg', name: 'Leg',
    cooking: ['Roast', 'BBQ', 'Slow cook'],
    description: 'Classic Sunday roast cut. Feeds the whole family.',
    recipes: 45,
    image: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=400&h=300&fit=crop' },
  { id: 'shoulder', name: 'Shoulder',
    cooking: ['Slow cook', 'Roast', 'Braise'],
    description: 'Rich flavour, perfect slow-roasted until it falls off the bone.',
    recipes: 38,
    image: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=300&fit=crop' },
  { id: 'shanks', name: 'Shanks',
    cooking: ['Braise', 'Slow cook'],
    description: 'Meltingly tender when braised. Ultimate comfort food.',
    recipes: 24,
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop' },
  { id: 'rack', name: 'Rack',
    cooking: ['Roast', 'Grill'],
    description: 'Impressive presentation for entertaining. Elegant and delicious.',
    recipes: 18,
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop' },
  { id: 'cutlets', name: 'Cutlets',
    cooking: ['Pan-fry', 'Grill', 'BBQ'],
    description: 'Elegant single-serve portions. Great for dinner parties.',
    recipes: 32,
    image: 'https://images.unsplash.com/photo-1598515213692-fe3ffdf0cba3?w=400&h=300&fit=crop' },
  { id: 'lamb-mince', name: 'Mince',
    cooking: ['Pan-fry', 'Grill', 'Bake'],
    description: 'Great for kofta, burgers, moussaka and more.',
    recipes: 42,
    image: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=400&h=300&fit=crop' },
]

const MOCK_RECIPES = {
  mince: [
    { title: 'Cheeky Cheeseburger Bowl', time: '25 min', difficulty: 'Easy' },
    { title: 'Simple Spag Bol', time: '35 min', difficulty: 'Easy' },
    { title: 'Beef Tacos', time: '20 min', difficulty: 'Easy' },
    { title: 'The Best Lasagne', time: '90 min', difficulty: 'Medium' },
  ],
  chops: [
    { title: 'Kiwi Onion Dip Lamb Chops', time: '22 min', difficulty: 'Easy' },
    { title: 'Pan-Fried with Mint', time: '15 min', difficulty: 'Easy' },
    { title: 'Honey Garlic Chops', time: '25 min', difficulty: 'Easy' },
  ],
  'gravy-beef': [
    { title: 'Classic Beef Stew', time: '2.5 hrs', difficulty: 'Easy' },
    { title: 'Slow Cooker Beef Bourguignon', time: '8 hrs', difficulty: 'Easy' },
    { title: 'Beef & Ale Pie', time: '3 hrs', difficulty: 'Medium' },
  ],
  leg: [
    { title: 'Ultimate Roast Leg of Lamb', time: '2 hrs 45 min', difficulty: 'Medium' },
    { title: 'Greek-Style Lamb Leg', time: '3 hrs', difficulty: 'Medium' },
    { title: 'BBQ Butterflied Lamb Leg', time: '1 hr 30 min', difficulty: 'Easy' },
  ],
  shoulder: [
    { title: 'Slow Cooked Pulled Lamb', time: '6 hrs', difficulty: 'Easy' },
    { title: 'Moroccan Lamb Shoulder', time: '4 hrs', difficulty: 'Medium' },
  ],
}

/* ── Framer Motion ── */
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
}

function CutCard({ cut, isSelected, onSelect }) {
  return (
    <button
      onClick={() => onSelect(cut.id === isSelected ? null : cut.id)}
      aria-pressed={cut.id === isSelected}
      className={`group text-left bg-white rounded-xl overflow-hidden border-2 transition-all duration-200 hover:shadow-lg active:scale-[0.98] ${
        cut.id === isSelected
          ? 'border-[var(--brand-700)] shadow-lg ring-2 ring-[var(--brand-700)]/20'
          : 'border-transparent hover:border-[var(--brand-700)]/30'
      }`}
    >
      <div className="aspect-[4/3] overflow-hidden relative">
        <img
          src={cut.image}
          alt={cut.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {cut.popular && (
          <span
            className="absolute top-3 right-3 px-2.5 py-1 text-white text-xs font-medium rounded-full shadow-sm"
            style={{ background: 'var(--brand-700)' }}
          >
            Popular
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3
            className="font-semibold group-hover:text-[var(--brand-700)] transition-colors duration-150"
            style={{ color: 'var(--text-primary)' }}
          >
            {cut.name}
          </h3>
          <span className="text-sm font-medium" style={{ color: 'var(--brand-700)' }}>
            {cut.recipes} recipes
          </span>
        </div>
        <p className="text-sm line-clamp-2 mb-3 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {cut.description}
        </p>
        <div className="flex gap-1.5 flex-wrap">
          {cut.cooking.slice(0, 3).map((method, i) => (
            <span
              key={i}
              className="px-2.5 py-1 text-xs rounded-full font-medium"
              style={{ background: 'var(--cream-200)', color: 'var(--text-muted)' }}
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

function CutDetail({ cut, recipes, onClose }) {
  if (!cut) return null

  return (
    <div className="fixed inset-0 z-50 md:relative md:inset-auto">
      {/* Backdrop for mobile */}
      <div className="absolute inset-0 bg-black/50 md:hidden" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto bg-white rounded-t-2xl md:rounded-xl md:relative md:max-h-none shadow-xl"
        role="dialog"
        aria-label={`${cut.name} details`}
      >
        {/* Drag handle for mobile */}
        <div className="md:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full" style={{ background: 'var(--cream-400)' }} />
        </div>

        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between md:hidden" style={{ borderColor: 'var(--cream-400)' }}>
          <h3 className="font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{cut.name}</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--cream-200)] rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          <div className="hidden md:block mb-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold font-display" style={{ color: 'var(--text-primary)' }}>{cut.name}</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium" style={{ color: 'var(--brand-700)' }}>{cut.recipes} recipes</span>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-[var(--cream-200)] rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                  style={{ color: 'var(--text-muted)' }}
                  aria-label="Close details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <img
            src={cut.image}
            alt={cut.name}
            className="w-full aspect-video object-cover rounded-xl mb-5 shadow-sm"
          />

          <p className="mb-6 leading-relaxed" style={{ color: 'var(--text-body)' }}>{cut.description}</p>

          <div className="mb-6">
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Best cooking methods</h4>
            <div className="flex flex-wrap gap-2">
              {cut.cooking.map((method, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{ background: 'var(--cream-200)', color: 'var(--text-body)' }}
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {recipes && (
            <div>
              <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Popular recipes</h4>
              <div className="space-y-2">
                {recipes.map((recipe, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-4 rounded-xl transition-colors duration-150 group text-left active:bg-[var(--cream-300)] min-h-[44px]"
                    style={{ background: 'var(--cream-200)' }}
                  >
                    <span className="font-medium group-hover:text-[var(--brand-700)] transition-colors" style={{ color: 'var(--text-primary)' }}>
                      {recipe.title}
                    </span>
                    <span className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-muted)' }}>
                      <span className="font-medium">{recipe.time}</span>
                      <span className={`
                        ${recipe.difficulty === 'Easy' ? 'badge-easy' : ''}
                        ${recipe.difficulty === 'Medium' ? 'badge-medium' : ''}
                      `}>
                        {recipe.difficulty}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <button className="block mt-5 w-full text-center text-sm brand-link">
                View all {cut.recipes} {cut.name.toLowerCase()} recipes →
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}

export default function CutExplorer() {
  const [searchParams] = useSearchParams()
  const initialProtein = searchParams.get('protein') || 'beef'
  const initialCut = searchParams.get('cut') || null

  const [protein, setProtein] = useState(initialProtein)
  const [selectedCut, setSelectedCut] = useState(initialCut)

  const cuts = protein === 'beef' ? BEEF_CUTS : LAMB_CUTS
  const activeCut = cuts.find(c => c.id === selectedCut)
  const recipes = selectedCut ? MOCK_RECIPES[selectedCut] : null

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header showMoodPicker={false} />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Browse by Cut' }]} />

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Page header */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          className="mb-8"
        >
          <motion.div variants={fadeUp}>
            <p className="section-overline mb-2">Know what you've got?</p>
            <h1 className="section-title text-3xl mb-2">Browse by cut</h1>
            <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Already know what you've got? Find the perfect recipe for your cut of meat.
            </p>
          </motion.div>
        </motion.div>

        {/* Protein toggle */}
        <div className="flex gap-3 mb-8" role="radiogroup" aria-label="Protein type">
          <button
            onClick={() => { setProtein('beef'); setSelectedCut(null); }}
            role="radio"
            aria-checked={protein === 'beef'}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 active:scale-[0.98] ${
              protein === 'beef'
                ? 'text-white shadow-md'
                : 'bg-white hover:bg-[var(--cream-300)] border'
            }`}
            style={{
              minHeight: '48px',
              ...(protein === 'beef'
                ? { background: 'var(--charcoal-900)' }
                : { borderColor: 'var(--cream-400)', color: 'var(--text-body)' }
              ),
            }}
          >
            <span className="text-lg">🥩</span> Beef
          </button>
          <button
            onClick={() => { setProtein('lamb'); setSelectedCut(null); }}
            role="radio"
            aria-checked={protein === 'lamb'}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 flex items-center gap-2 active:scale-[0.98] ${
              protein === 'lamb'
                ? 'text-white shadow-md'
                : 'bg-white hover:bg-[var(--cream-300)] border'
            }`}
            style={{
              minHeight: '48px',
              ...(protein === 'lamb'
                ? { background: 'var(--charcoal-900)' }
                : { borderColor: 'var(--cream-400)', color: 'var(--text-body)' }
              ),
            }}
          >
            <span className="text-lg">🍖</span> Lamb
          </button>
        </div>

        {/* Main content */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Cuts grid */}
          <div className="md:col-span-2">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              key={protein}
              className="grid grid-cols-2 gap-4"
            >
              {cuts.map(cut => (
                <motion.div key={cut.id} variants={fadeUp}>
                  <CutCard
                    cut={cut}
                    isSelected={selectedCut}
                    onSelect={setSelectedCut}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Cut detail panel — desktop */}
          <div className="hidden md:block">
            <AnimatePresence mode="wait">
              {activeCut ? (
                <div className="sticky top-[120px]" key={activeCut.id}>
                  <CutDetail cut={activeCut} recipes={recipes} onClose={() => setSelectedCut(null)} />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white rounded-xl border p-8 text-center sticky top-[120px] shadow-sm"
                  style={{ borderColor: 'var(--cream-400)' }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'var(--cream-200)' }}
                  >
                    <span className="text-3xl">👆</span>
                  </div>
                  <h3 className="font-semibold mb-2 font-display" style={{ color: 'var(--text-primary)' }}>Select a cut</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Click on any cut to see cooking tips and recipe ideas
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile cut detail */}
      <AnimatePresence>
        {activeCut && (
          <div className="md:hidden">
            <CutDetail cut={activeCut} recipes={recipes} onClose={() => setSelectedCut(null)} />
          </div>
        )}
      </AnimatePresence>

      {/* Concept note */}
      <div className="border-t bg-white" style={{ borderColor: 'var(--cream-400)' }}>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--brand-700)' }} />
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-body)' }}>Prototype concept:</strong> Browse by Cut surfaces the excellent cuts content
              currently buried under Learn {">"} Ingredients. Clean card grid with appetising photos,
              popular markers highlight trending searches, and users go directly from cut selection to filtered recipes.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
