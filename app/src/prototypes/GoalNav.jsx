import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Info, TrendingUp } from 'lucide-react'
import Header, { MOODS, MoodIcon, getMoodColor, getMoodBg } from '../components/Header'
import MoodBar from '../components/MoodBar'
import Breadcrumb from '../components/Breadcrumb'
import RecipeCard, { FeaturedRecipeCard } from '../components/RecipeCard'

/* ── Image URLs ── */
const IMAGES = {
  kebabs: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
  kebabsLg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=500&fit=crop',
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  lamb: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
  steak: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
  pulledLamb: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=300&fit=crop',
  pulledLambLg: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=800&h=500&fit=crop',
  lasagne: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
  lasagneLg: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=500&fit=crop',
  pie: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
  stew: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop',
  stirfry: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
  stirfryLg: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=500&fit=crop',
  tacos: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
  chops: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
  salad: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  saladLg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=500&fit=crop',
  roast: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
  roastLg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=500&fit=crop',
  wellington: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop',
  schnitzel: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?w=400&h=300&fit=crop',
}

const MOOD_RECIPES = {
  bbq: [
    { title: 'Sheet Pan Kebabs', prep: '20', cook: '20', image: IMAGES.kebabs, imageLg: IMAGES.kebabsLg },
    { title: 'BBQ Beef Burgers', prep: '15', cook: '15', image: IMAGES.burgers },
    { title: 'Lamb Cutlets with Chimichurri', prep: '15', cook: '10', image: IMAGES.lamb },
    { title: 'Grilled Rump Steak', prep: '10', cook: '12', image: IMAGES.steak },
  ],
  comfort: [
    { title: 'Slow Cooked Pulled Lamb', prep: '20', cook: '330', image: IMAGES.pulledLamb, imageLg: IMAGES.pulledLambLg },
    { title: 'The Best Lasagne', prep: '45', cook: '45', image: IMAGES.lasagne },
    { title: 'Beef & Ale Pie', prep: '30', cook: '120', image: IMAGES.pie },
    { title: 'Classic Beef Stew', prep: '20', cook: '150', image: IMAGES.stew },
  ],
  quick: [
    { title: 'Beef Stir-Fry', prep: '10', cook: '10', image: IMAGES.stirfry, imageLg: IMAGES.stirfryLg },
    { title: 'Quick Beef Tacos', prep: '10', cook: '10', image: IMAGES.tacos },
    { title: 'Pan-Fried Lamb Chops', prep: '5', cook: '10', image: IMAGES.chops },
    { title: 'Beef Chow Mein', prep: '15', cook: '15', image: IMAGES.noodles },
  ],
  popular: [
    { title: 'Ultimate Leg of Lamb', prep: '20', cook: '165', image: IMAGES.roast, imageLg: IMAGES.roastLg, trending: true },
    { title: 'Beef Stir-Fry', prep: '10', cook: '10', image: IMAGES.stirfry, trending: true },
    { title: 'The Best Lasagne', prep: '45', cook: '45', image: IMAGES.lasagne, trending: true },
    { title: 'BBQ Beef Burgers', prep: '15', cook: '15', image: IMAGES.burgers, trending: true },
  ],
  entertaining: [
    { title: 'Ultimate Leg of Lamb', prep: '20', cook: '165', image: IMAGES.roast, imageLg: IMAGES.roastLg },
    { title: 'Beef Wellington', prep: '60', cook: '45', image: IMAGES.wellington },
    { title: 'Rack of Lamb', prep: '15', cook: '25', image: IMAGES.lamb },
    { title: 'Slow Roasted Beef Rib', prep: '20', cook: '240', image: IMAGES.steak },
  ],
}

const WHATS_FOR_DINNER = [
  { title: 'Slow Cooked Pulled Lamb', prep: '20', cook: '330', image: IMAGES.pulledLamb },
  { title: 'Steak and Roast Vegetable Salad', prep: '15', cook: '30', image: IMAGES.salad },
  { title: 'Summer Beef Noodle Salad', prep: '10', cook: '20', image: IMAGES.noodles },
  { title: 'Beef and Vegetable Kebabs', prep: '50', cook: '10', image: IMAGES.kebabs },
]

const TRENDING = [
  { title: 'Ultimate Leg of Lamb', prep: '10', cook: '165', image: IMAGES.roast },
  { title: 'Air Fryer Schnitzels', prep: '20', cook: '20', image: IMAGES.schnitzel },
  { title: 'The Best Lasagne', prep: '45', cook: '45', image: IMAGES.lasagne },
  { title: 'Beef Chow Mein', prep: '15', cook: '15', image: IMAGES.noodles },
]

/* ── Framer Motion variants ── */
const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

export default function GoalNav() {
  const [searchParams] = useSearchParams()
  const initialMood = searchParams.get('mood') || 'bbq'
  const [currentMood, setCurrentMood] = useState(initialMood)

  const recipes = MOOD_RECIPES[currentMood]
  const mood = MOODS.find(m => m.id === currentMood)

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header
        currentMood={currentMood}
        onMoodChange={setCurrentMood}
        showMoodPicker={true}
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Goal-Based Navigation' }]} />

      {/* Mobile mood bar — persistent, outside hamburger */}
      <MoodBar
        currentMood={currentMood}
        onMoodChange={setCurrentMood}
        visible={true}
      />

      {/* Featured recipes — changes based on mood */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            {/* FIX A4: Use MoodIcon component instead of broken mood.icon */}
            <h3 className="section-title flex items-center gap-3 !mb-0">
              <span className={`icon-container icon-container-md ${getMoodBg(currentMood)}`}>
                <MoodIcon moodId={currentMood} className={`w-5 h-5 ${getMoodColor(currentMood)}`} />
              </span>
              <span>{mood.label} recipes</span>
            </h3>
            <button className="brand-link text-sm">
              View all →
            </button>
          </motion.div>

          {/* Animated content swap on mood change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMood}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {/* Featured + grid layout (matching homepage pattern) */}
              <div className="mb-5">
                <FeaturedRecipeCard recipe={recipes[0]} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {recipes.slice(1).map((recipe, i) => (
                  <RecipeCard key={i} recipe={recipe} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* What's for dinner section */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <p className="section-overline mb-2">This week's picks</p>
              <h3 className="section-title mb-8">What's for Dinner</h3>
            </motion.div>
            <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {WHATS_FOR_DINNER.map((recipe, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <RecipeCard recipe={recipe} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trending recipes */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <span className="icon-container icon-container-md bg-rose-50">
                <TrendingUp className="w-5 h-5 text-rose-500" />
              </span>
              <h3 className="section-title !mb-0">Trending Recipes</h3>
            </div>
            <button className="brand-link text-sm">
              View all →
            </button>
          </motion.div>
          <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TRENDING.map((recipe, i) => (
              <motion.div key={i} variants={fadeUp}>
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Concept note */}
      <div className="border-t bg-white" style={{ borderColor: 'var(--cream-400)' }}>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--brand-700)' }} />
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-body)' }}>Prototype concept:</strong> Goal-Based Navigation with "Mood today" dropdown in the nav bar.
              The mood defaults to team-curated content (e.g., BBQ in summer) but users can change it via the dropdown
              to refresh the featured recipes. Navigation leads with user goals rather than content taxonomy.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
