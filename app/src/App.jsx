import { useState, useRef, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Beef, Lightbulb, ArrowRight, TrendingUp,
  Compass, Target, LayoutGrid, Info, X
} from 'lucide-react'
import DecisionFlow from './prototypes/DecisionFlow'
import GoalNav from './prototypes/GoalNav'
import CutExplorer from './prototypes/CutExplorer'
import Learn from './prototypes/Learn'
import Nutrition from './prototypes/Nutrition'
import NutritionArticle from './prototypes/NutritionArticle'
import Contributors from './prototypes/Contributors'
import Header, { MOODS, MoodIcon, getMoodColor, getMoodBg } from './components/Header'
import MoodBar from './components/MoodBar'
import RecipeCard, { FeaturedRecipeCard } from './components/RecipeCard'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'

/* ── Image URLs ── */
const IMAGES = {
  kebabs: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
  kebabsLg: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=500&fit=crop',
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  burgersLg: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=500&fit=crop',
  lamb: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
  lambLg: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&h=500&fit=crop',
  steak: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
  steakLg: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&h=500&fit=crop',
  pulledLamb: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=300&fit=crop',
  pulledLambLg: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=800&h=500&fit=crop',
  lasagne: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
  lasagneLg: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&h=500&fit=crop',
  stirfry: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
  stirfryLg: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=500&fit=crop',
  tacos: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
  roast: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
  roastLg: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=500&fit=crop',
  schnitzel: 'https://images.unsplash.com/photo-1599921841143-819065a55cc6?w=400&h=300&fit=crop',
  pie: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
  stew: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=400&h=300&fit=crop',
  chops: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
  salad: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop',
  saladLg: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=500&fit=crop',
  wellington: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop',
  wellingtonLg: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=800&h=500&fit=crop',
}

const MOOD_RECIPES = {
  bbq: [
    { title: 'Sheet Pan Kebabs', prep: '20 mins', cook: '20 mins', image: IMAGES.kebabs, imageLg: IMAGES.kebabsLg },
    { title: 'BBQ Beef Burgers', prep: '15 mins', cook: '15 mins', image: IMAGES.burgers },
    { title: 'Lamb Cutlets with Chimichurri', prep: '15 mins', cook: '10 mins', image: IMAGES.lamb },
    { title: 'Grilled Rump Steak', prep: '10 mins', cook: '12 mins', image: IMAGES.steak },
  ],
  comfort: [
    { title: 'Slow Cooked Pulled Lamb', prep: '20 mins', cook: '5 hrs 30', image: IMAGES.pulledLamb, imageLg: IMAGES.pulledLambLg },
    { title: 'The Best Lasagne', prep: '45 mins', cook: '45 mins', image: IMAGES.lasagne },
    { title: 'Beef & Ale Pie', prep: '30 mins', cook: '2 hrs', image: IMAGES.pie },
    { title: 'Classic Beef Stew', prep: '20 mins', cook: '2 hrs 30', image: IMAGES.stew },
  ],
  quick: [
    { title: 'Beef Stir-Fry', prep: '10 mins', cook: '10 mins', image: IMAGES.stirfry, imageLg: IMAGES.stirfryLg },
    { title: 'Quick Beef Tacos', prep: '10 mins', cook: '10 mins', image: IMAGES.tacos },
    { title: 'Pan-Fried Lamb Chops', prep: '5 mins', cook: '10 mins', image: IMAGES.chops },
    { title: 'Beef Chow Mein', prep: '15 mins', cook: '15 mins', image: IMAGES.noodles },
  ],
  popular: [
    { title: 'Ultimate Leg of Lamb', prep: '20 mins', cook: '2 hrs 45', image: IMAGES.roast, imageLg: IMAGES.roastLg, trending: true },
    { title: 'Beef Stir-Fry', prep: '10 mins', cook: '10 mins', image: IMAGES.stirfry, trending: true },
    { title: 'The Best Lasagne', prep: '45 mins', cook: '45 mins', image: IMAGES.lasagne, trending: true },
    { title: 'BBQ Beef Burgers', prep: '15 mins', cook: '15 mins', image: IMAGES.burgers, trending: true },
  ],
  entertaining: [
    { title: 'Ultimate Leg of Lamb', prep: '20 mins', cook: '2 hrs 45', image: IMAGES.roast, imageLg: IMAGES.roastLg },
    { title: 'Beef Wellington', prep: '60 mins', cook: '45 mins', image: IMAGES.wellington },
    { title: 'Rack of Lamb', prep: '15 mins', cook: '25 mins', image: IMAGES.lamb },
    { title: 'Slow Roasted Beef Rib', prep: '20 mins', cook: '4 hrs', image: IMAGES.steak },
  ],
}

const TRENDING_RECIPES = [
  { title: 'Slow Cooked Pulled Lamb', time: '5 hrs 30', image: IMAGES.pulledLamb },
  { title: 'The Best Lasagne', time: '90 mins', image: IMAGES.lasagne },
  { title: 'Beef Stir-Fry', time: '20 mins', image: IMAGES.stirfry },
  { title: 'Quick Beef Tacos', time: '20 mins', image: IMAGES.tacos },
]

const POPULAR_CUTS = [
  { name: 'Beef Mince', recipes: 187, image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=200&h=200&fit=crop' },
  { name: 'Lamb Chops', recipes: 76, image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=200&h=200&fit=crop' },
  { name: 'Gravy Beef', recipes: 34, image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=200&h=200&fit=crop' },
  { name: 'Lamb Leg', recipes: 45, image: 'https://images.unsplash.com/photo-1514516345957-556ca7d90a29?w=200&h=200&fit=crop' },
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

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6 } },
}

/* ── Homepage ── */
function Home() {
  const [currentMood, setCurrentMood] = useState('bbq')
  const recipeSectionRef = useRef(null)
  
  // Newsletter slide-in state (simplified)
  const [showNewsletter, setShowNewsletter] = useState(false)
  const [showNewsletterForm, setShowNewsletterForm] = useState(false)
  
  // Show slide-in after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNewsletter(true)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  const mood = MOODS.find(m => m.id === currentMood)
  const moodRecipes = MOOD_RECIPES[currentMood]

  const handleMoodChange = (moodId) => {
    setCurrentMood(moodId)
    // On mobile, scroll to the recipes section when mood changes
    if (window.innerWidth < 768) {
      setTimeout(() => {
        recipeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header
        currentMood={currentMood}
        onMoodChange={handleMoodChange}
        showMoodPicker={true}
      />

      {/* Mobile mood bar — persistent, outside hamburger */}
      <MoodBar
        currentMood={currentMood}
        onMoodChange={handleMoodChange}
        visible={true}
      />

      {/* ── Hero — recipes.co.nz style ── */}
      <section className="bg-white relative">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 lg:py-24">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center"
          >
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 leading-[1.1]"
            >
              Delicious beef and lamb recipes that
              <br className="hidden sm:block" />
              Kiwi families love
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Get great recipes, easy meal ideas and expert tips and tricks delivered to your 
              kitchen. Healthy, family-friendly dishes made simple and delicious!
            </motion.p>

            {/* Search Section */}
            <motion.div
              variants={fadeUp}
              className="max-w-2xl mx-auto mb-12"
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search for recipes, ingredients, or meal ideas..."
                  className="w-full pl-12 pr-4 py-4 text-lg border-2 border-gray-200 rounded-xl focus:border-red-500 focus:ring-0 bg-white shadow-sm"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3">
                Try searching for "quick beef", "lamb chops", or "family dinner"
              </p>
            </motion.div>

            {/* Decision Tree Options */}
            <motion.div
              variants={stagger}
              className="max-w-4xl mx-auto"
            >
              <motion.p
                variants={fadeUp}
                className="text-lg font-semibold text-gray-800 mb-6"
              >
                Or let us help you decide:
              </motion.p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <motion.div variants={fadeUp}>
                  <Link
                    to="/decision-flow?mode=have-cut"
                    className="group block bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-xl p-4 sm:p-6 transition-all duration-300 text-left"
                  >
                    <div className="icon-container icon-container-md bg-red-100 mb-3 sm:mb-4">
                      <Beef className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-gray-900">I have meat to cook</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Figure out what to make with what you have
                    </p>
                  </Link>
                </motion.div>

                <motion.div variants={fadeUp}>
                  <Link
                    to="/goal-nav"
                    className="group block bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-xl p-4 sm:p-6 transition-all duration-300 text-left"
                  >
                    <div className="icon-container icon-container-md bg-red-100 mb-3 sm:mb-4">
                      <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-gray-900">I need inspiration</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Browse ideas before you head to the shops
                    </p>
                  </Link>
                </motion.div>

                <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-1">
                  <button
                    className="group block w-full bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 rounded-xl p-4 sm:p-6 transition-all duration-300 text-left"
                  >
                    <div className="icon-container icon-container-md bg-red-100 mb-3 sm:mb-4">
                      <Search className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 text-gray-900">I want to search</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Use the search bar above to find specific recipes
                    </p>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Recipes — Mood-based (editorial layout) ── */}
      <section ref={recipeSectionRef} className="max-w-6xl mx-auto px-4 py-14">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="flex items-center justify-between mb-3">
            <div>
              <p className="section-overline mb-2">In the mood for…</p>
            </div>
            <Link to="/goal-nav" className="brand-link text-sm">
              View all →
            </Link>
          </motion.div>
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-8">
            <span className={`icon-container icon-container-md ${getMoodBg(currentMood)}`}>
              <MoodIcon moodId={currentMood} className={`w-5 h-5 ${getMoodColor(currentMood)}`} />
            </span>
            <h2 className="section-title !mb-0">{mood.label} recipes</h2>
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
              {/* Featured card + grid */}
              <div className="mb-5">
                <FeaturedRecipeCard recipe={moodRecipes[0]} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {moodRecipes.slice(1).map((recipe, i) => (
                  <RecipeCard key={i} recipe={recipe} />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── Browse by Cut ── */}
      <section className="relative" style={{ background: 'var(--cream-50)' }}>
        {/* Warm top border accent */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--cream-400)' }} />

        <div className="max-w-6xl mx-auto px-4 py-14">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
              <div>
                <p className="section-overline mb-2">Know what you've got?</p>
                <h2 className="section-title !mb-1">Browse by cut</h2>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Find the perfect recipe for your cut of meat.
                </p>
              </div>
              <Link to="/cut-explorer" className="brand-link text-sm">
                See all cuts →
              </Link>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {POPULAR_CUTS.map((cut, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Link
                    to="/cut-explorer"
                    className="group block rounded-2xl p-4 transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
                    style={{ background: 'white' }}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={cut.image}
                        alt={cut.name}
                        loading="lazy"
                        className="w-16 h-16 rounded-xl object-cover ring-2 ring-white shadow-md"
                      />
                      <div>
                        <h3 className="font-semibold group-hover:text-[var(--brand-700)] transition-colors duration-200" style={{ color: 'var(--text-primary)' }}>
                          {cut.name}
                        </h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{cut.recipes} recipes</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Trending ── */}
      <section className="max-w-6xl mx-auto px-4 py-14">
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
              <div>
                <p className="section-overline mb-1">What others are cooking</p>
                <h2 className="section-title !mb-0">Trending this week</h2>
              </div>
            </div>
            <button className="brand-link text-sm">View all →</button>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {TRENDING_RECIPES.map((recipe, i) => (
              <motion.div key={i} variants={fadeUp}>
                <RecipeCard recipe={recipe} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Learn from the Experts ── */}
      <section className="relative" style={{ background: 'var(--cream-50)' }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--cream-400)' }} />
        
        <div className="max-w-6xl mx-auto px-4 py-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-8">
              <p className="section-overline mb-2">Master your cooking</p>
              <h2 className="section-title mb-3">Learn from the experts</h2>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
                From perfecting your technique to understanding cuts, build confidence in the kitchen
              </p>
            </motion.div>
            
            {/* Featured Article with Image */}
            <motion.div variants={fadeUp} className="grid lg:grid-cols-2 gap-8 mb-8 items-stretch">
              {/* Featured Article */}
              <Link to="/learn" className="group">
                <div className="bg-white rounded-xl border overflow-hidden hover:shadow-lg transition-all duration-300" style={{ borderColor: 'var(--cream-400)' }}>
                  <div className="aspect-[3/2] overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&h=400&fit=crop"
                      alt="Perfect steak searing technique" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="icon-container icon-container-sm bg-amber-50">
                        <Lightbulb className="w-4 h-4 text-amber-500" />
                      </span>
                      <span className="text-xs font-medium px-2 py-1 rounded-full" style={{ background: 'var(--cream-200)', color: 'var(--text-muted)' }}>
                        Featured Guide
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--brand-700)] transition-colors" style={{ color: 'var(--text-primary)' }}>
                      How to Get the Perfect Sear on Your Steak Every Time
                    </h3>
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-body)' }}>
                      Master the art of achieving a beautiful golden-brown crust while keeping the inside tender and juicy. Our step-by-step guide reveals professional techniques.
                    </p>
                    <span className="brand-link text-sm font-medium">Read full guide →</span>
                  </div>
                </div>
              </Link>

              {/* Quick Tips Grid - Height matched to featured article */}
              <div className="flex flex-col h-full">
                <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Popular Topics</h3>
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {[
                    { 
                      label: 'Tips & Techniques', 
                      count: '156 guides', 
                      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
                      bg: 'bg-orange-50' 
                    },
                    { 
                      label: 'Cut Knowledge', 
                      count: '89 articles', 
                      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=200&fit=crop',
                      bg: 'bg-red-50' 
                    },
                    { 
                      label: 'Cooking Methods', 
                      count: '67 guides', 
                      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop',
                      bg: 'bg-blue-50' 
                    },
                    { 
                      label: 'Seasonal Tips', 
                      count: '43 articles', 
                      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=200&fit=crop',
                      bg: 'bg-green-50' 
                    },
                  ].map((category, index) => (
                    <Link
                      key={index}
                      to="/learn"
                      className={`group flex flex-col p-4 rounded-xl border transition-all hover:shadow-md hover:border-[var(--brand-700)] ${category.bg}`}
                      style={{ borderColor: 'var(--cream-400)' }}
                    >
                      <div className="aspect-[4/3] mb-3 overflow-hidden rounded-lg">
                        <img 
                          src={category.image}
                          alt={category.label}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="mt-auto">
                        <h4 className="font-medium text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                          {category.label}
                        </h4>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {category.count}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Nutrition Education Intro ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="section-overline mb-2">Eat well, feel great</p>
            <h2 className="section-title mb-4">Nutrition that fuels your life</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Discover the nutritional powerhouse that is New Zealand beef and lamb, with expert guidance on eating for energy, performance, and wellbeing
            </p>
          </motion.div>

          <motion.div variants={stagger} className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Visual Content */}
            <motion.div variants={fadeUp}>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=500&fit=crop"
                  alt="Nutritious beef and lamb meal"
                  className="w-full h-80 object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-4 shadow-xl border" style={{ borderColor: 'var(--cream-400)' }}>
                  <div className="text-center">
                    <span className="text-2xl font-bold block" style={{ color: 'var(--brand-700)' }}>20+</span>
                    <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>Nutrition articles</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div variants={fadeUp}>
              <h3 className="text-2xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                Essential nutrients your body needs
              </h3>
              
              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: '🔋',
                    title: 'High-Quality Protein',
                    description: 'Complete amino acid profile for muscle repair and energy'
                  },
                  {
                    icon: '🩸',
                    title: 'Easily Absorbed Iron',
                    description: 'Heme iron that combats fatigue and supports healthy blood'
                  },
                  {
                    icon: '💪',
                    title: 'Essential B Vitamins',
                    description: 'B12, B6, and niacin for nervous system and energy metabolism'
                  },
                  {
                    icon: '🛡️',
                    title: 'Immune-Supporting Zinc',
                    description: 'High bioavailability zinc for immune function and wound healing'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-white shadow-sm border flex items-center justify-center text-lg flex-shrink-0" 
                         style={{ borderColor: 'var(--cream-400)' }}>
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-medium mb-1" style={{ color: 'var(--text-primary)' }}>
                        {item.title}
                      </h4>
                      <p className="text-sm" style={{ color: 'var(--text-body)' }}>
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/nutrition" 
                  className="brand-button brand-button-primary px-6 py-3 rounded-lg font-medium"
                >
                  Explore Nutrition Library
                </Link>
                <Link 
                  to="/learn" 
                  className="brand-button px-6 py-3 rounded-lg font-medium"
                >
                  Learn About Nutrients
                </Link>
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Nutrition Categories Preview */}
          <motion.div variants={fadeUp} className="mt-16">
            <h3 className="text-xl font-bold text-center mb-8" style={{ color: 'var(--text-primary)' }}>
              Nutrition guidance for every lifestyle
            </h3>
            
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: 'Essential Nutrients',
                  description: 'Iron, protein, B12, zinc',
                  image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop',
                  count: '6 articles',
                  color: 'bg-red-50 border-red-200'
                },
                {
                  title: 'Healthy Eating',
                  description: 'Balanced meals & fibre',
                  image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=300&h=200&fit=crop',
                  count: '5 articles',
                  color: 'bg-green-50 border-green-200'
                },
                {
                  title: 'Active Lifestyle',
                  description: 'Fuel your fitness',
                  image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
                  count: '4 articles',
                  color: 'bg-blue-50 border-blue-200'
                },
                {
                  title: 'Family & Everyday',
                  description: 'Family-friendly nutrition',
                  image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=200&fit=crop',
                  count: '5 articles',
                  color: 'bg-orange-50 border-orange-200'
                }
              ].map((category, index) => (
                <Link 
                  key={index}
                  to="/nutrition"
                  className={`group block rounded-xl border-2 overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 ${category.color}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                      {category.title}
                    </h4>
                    <p className="text-xs mb-2" style={{ color: 'var(--text-body)' }}>
                      {category.description}
                    </p>
                    <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                      {category.count}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Prototype Navigation ── */}
      <section className="relative" style={{ background: 'white' }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--cream-400)' }} />

        <div className="max-w-6xl mx-auto px-4 py-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="text-center mb-12"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs" style={{ background: 'var(--cream-300)', color: 'var(--text-muted)' }}>
              Prototype review only
            </motion.div>
            <motion.span variants={fadeUp} className="block section-overline px-4 py-1.5 mb-4">
              UX Prototypes
            </motion.span>
            <motion.h2 variants={fadeUp} className="section-title text-center !mb-3">
              Explore the concepts
            </motion.h2>
            <motion.p variants={fadeUp} className="max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Three interactive prototypes demonstrating improved user journeys for recipes.co.nz
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                to: '/decision-flow',
                icon: Compass,
                label: 'Decision Flow',
                description: 'Interactive journey guiding users based on "I have meat" vs "I need inspiration"',
                gradient: 'from-[var(--brand-700)]/15 via-[var(--brand-700)]/5 to-transparent',
              },
              {
                to: '/goal-nav',
                icon: Target,
                label: 'Goal-Based Nav',
                description: 'Navigation restructured around user goals with "Mood today" content curation',
                gradient: 'from-[var(--brand-700)]/12 via-[var(--brand-700)]/5 to-transparent',
              },
              {
                to: '/cut-explorer',
                icon: LayoutGrid,
                label: 'Browse by Cut',
                description: 'Visual cut browser surfacing content buried under Learn > Ingredients',
                gradient: 'from-[var(--brand-700)]/10 via-[var(--brand-700)]/5 to-transparent',
              },
            ].map(({ to, icon: Icon, label, description, gradient }, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Link
                  to={to}
                  className="block rounded-2xl overflow-hidden transition-all duration-300 group active:scale-[0.98] hover:shadow-lg hover:-translate-y-1"
                  style={{
                    background: 'var(--cream-200)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div className={`h-40 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                    <div className="icon-container icon-container-xl bg-white/80 shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" style={{ color: 'var(--brand-700)' }} />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-[var(--brand-700)] transition-colors font-display" style={{ color: 'var(--text-primary)' }}>
                      {label}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* Research insights */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeIn}
            className="mt-14 p-7 rounded-2xl border"
            style={{
              background: 'linear-gradient(135deg, var(--cream-200), var(--cream-50))',
              borderColor: 'var(--cream-400)',
            }}
          >
            <h3 className="font-bold mb-6 font-display text-lg flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Info className="w-5 h-5" style={{ color: 'var(--brand-700)' }} />
              Key Research Insights
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              {[
                { n: '1', text: <><strong>Two user modes:</strong> "Have a cut" vs "Need inspiration" — validated by search data</> },
                { n: '2', text: <><strong>Decision fatigue:</strong> Current navigation overwhelms with unclear pathways</> },
                { n: '3', text: <><strong>Buried content:</strong> Cuts info hidden, "easy recipes" not surfaced</> },
                { n: '4', text: <><strong>Seasonal patterns:</strong> Sunday spikes, winter slow-cook, Christmas lamb</> },
              ].map(({ n, text }) => (
                <div key={n} className="flex gap-3 p-4 bg-white rounded-xl" style={{ boxShadow: 'var(--shadow-xs)' }}>
                  <span className="font-bold text-lg font-display" style={{ color: 'var(--brand-700)' }}>{n}.</span>
                  <span style={{ color: 'var(--text-body)' }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ background: 'var(--charcoal-900)' }} className="text-white">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-display text-2xl font-bold tracking-tight" style={{ color: 'var(--brand-400)' }}>
                recipes
              </span>
              <span className="text-xs tracking-wide ml-1" style={{ color: 'var(--charcoal-400)' }}>
                .co.nz
              </span>
            </div>
            <p className="text-sm" style={{ color: 'var(--charcoal-400)' }}>
              UX Prototype — Beef + Lamb NZ
            </p>
          </div>
        </div>
      </footer>
      
      {/* Simple Newsletter Slide-in */}
      {showNewsletter && (
        <div className="fixed right-4 bottom-4 z-50 max-w-sm">
          <div className="bg-white rounded-2xl p-6 shadow-2xl relative border border-gray-200">
            <button
              onClick={() => setShowNewsletter(false)}
              className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: 'var(--charcoal-500)' }}
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="pr-8">
              <h3 className="text-lg font-bold mb-3 leading-tight" style={{ color: 'var(--charcoal-900)' }}>
                Sign up for weekly recipe inspiration straight to your inbox
              </h3>
              <button 
                onClick={() => setShowNewsletterForm(true)}
                className="inline-block px-4 py-2 rounded-lg text-sm font-bold hover:opacity-90 transition-opacity" 
                style={{ backgroundColor: 'var(--brand-700)', color: 'white' }}
              >
                Sign up
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter Form Modal */}
      {showNewsletterForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowNewsletterForm(false)}>
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowNewsletterForm(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" style={{ color: 'var(--charcoal-500)' }} />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" 
                   style={{ backgroundColor: 'var(--brand-700)' }}>
                <span className="text-2xl">📬</span>
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--charcoal-900)' }}>
                Weekly Recipe Inspiration
              </h2>
              <p className="text-sm" style={{ color: 'var(--charcoal-600)' }}>
                Get 3 new recipes + 1 cooking tip every Tuesday
              </p>
            </div>
            
            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Your first name"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-colors"
                  style={{ 
                    borderColor: 'var(--cream-400)', 
                    '--tw-ring-color': 'var(--brand-700)' 
                  }}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 transition-colors"
                  style={{ 
                    borderColor: 'var(--cream-400)', 
                    '--tw-ring-color': 'var(--brand-700)' 
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-lg font-medium text-white transition-all hover:opacity-90"
                style={{ backgroundColor: 'var(--brand-700)' }}
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-xs text-center mt-4" style={{ color: 'var(--charcoal-500)' }}>
              Join 12,000+ home cooks. Unsubscribe anytime.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

/* ── Animated Routes wrapper ── */
function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/decision-flow" element={<PageTransition><DecisionFlow /></PageTransition>} />
        <Route path="/goal-nav" element={<PageTransition><GoalNav /></PageTransition>} />
        <Route path="/cut-explorer" element={<PageTransition><CutExplorer /></PageTransition>} />
        <Route path="/learn" element={<PageTransition><Learn /></PageTransition>} />
        <Route path="/nutrition" element={<PageTransition><Nutrition /></PageTransition>} />
        <Route path="/contributors" element={<PageTransition><Contributors /></PageTransition>} />
        <Route path="/learn/supercharged-iron" element={<PageTransition><NutritionArticle /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatedRoutes />
    </BrowserRouter>
  )
}
