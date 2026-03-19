import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Beef, Lightbulb, Zap, Sun, Sparkles, CookingPot,
  ChevronLeft, ArrowRight, Check, Info
} from 'lucide-react'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'
import RecipeCard from '../components/RecipeCard'

const CUTS = {
  beef: ['Mince', 'Steak', 'Roast', 'Stir-fry strips', 'Gravy beef', 'Sausages', 'Ribs'],
  lamb: ['Chops', 'Leg', 'Shoulder', 'Shanks', 'Mince', 'Rack', 'Cutlets']
}

const IMAGES = {
  burgers: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
  tacos: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=300&fit=crop',
  rice: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
  spagbol: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
  lasagne: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
  korean: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
  capsicum: 'https://images.unsplash.com/photo-1601000938259-9e92002320b2?w=400&h=300&fit=crop',
  chops: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=400&h=300&fit=crop',
  kebabs: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
  stirfry: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',
  wraps: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop',
  noodles: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',
  pulledLamb: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=300&fit=crop',
  roast: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
  wellington: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop',
}

const MOCK_RECIPES = {
  'beef-mince-quick-easy': [
    { title: 'Cheeky Cheeseburger Bowl', prep: '15', cook: '10', difficulty: 'Easy', image: IMAGES.burgers },
    { title: 'Quick Beef Tacos', prep: '10', cook: '10', difficulty: 'Easy', image: IMAGES.tacos },
    { title: 'One-Pan Mince & Rice', prep: '10', cook: '20', difficulty: 'Easy', image: IMAGES.rice },
    { title: 'Simple Spag Bol', prep: '15', cook: '20', difficulty: 'Easy', image: IMAGES.spagbol },
  ],
  'beef-mince-impress': [
    { title: 'The Best Lasagne', prep: '45', cook: '45', difficulty: 'Medium', image: IMAGES.lasagne },
    { title: 'Korean Beef Bowls', prep: '20', cook: '25', difficulty: 'Medium', image: IMAGES.korean },
    { title: 'Stuffed Capsicums', prep: '25', cook: '35', difficulty: 'Medium', image: IMAGES.capsicum },
  ],
  'lamb-chops-quick-easy': [
    { title: 'Kiwi Onion Dip Lamb Chops', prep: '10', cook: '12', difficulty: 'Easy', image: IMAGES.chops },
    { title: 'Pan-Fried Chops with Mint', prep: '5', cook: '10', difficulty: 'Easy', image: IMAGES.chops },
    { title: 'Honey Garlic Lamb Chops', prep: '10', cook: '15', difficulty: 'Easy', image: IMAGES.chops },
  ],
  'inspiration-weeknight': [
    { title: 'Sheet Pan Kebabs', prep: '20', cook: '20', difficulty: 'Easy', image: IMAGES.kebabs },
    { title: 'Beef Stir-Fry', prep: '10', cook: '10', difficulty: 'Easy', image: IMAGES.stirfry },
    { title: 'Lamb Kofta Wraps', prep: '15', cook: '15', difficulty: 'Easy', image: IMAGES.wraps },
    { title: 'Quick Beef Noodles', prep: '10', cook: '15', difficulty: 'Easy', image: IMAGES.noodles },
  ],
  'inspiration-weekend': [
    { title: 'Slow Cooked Pulled Lamb', prep: '20', cook: '330', difficulty: 'Easy', image: IMAGES.pulledLamb },
    { title: 'Ultimate Leg of Lamb', prep: '10', cook: '165', difficulty: 'Medium', image: IMAGES.roast },
    { title: 'Beef Wellington', prep: '60', cook: '60', difficulty: 'Hard', image: IMAGES.wellington },
  ],
}

/* ── Motion variants ── */
const stepVariants = {
  enter: { opacity: 0, y: 24, scale: 0.98 },
  center: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -16, scale: 0.98, transition: { duration: 0.25, ease: 'easeIn' } },
}

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

/* ── Option Card (for decision steps) ── */
function OptionCard({ icon: Icon, title, subtitle, cta, onClick }) {
  return (
    <motion.button
      onClick={onClick}
      className="group p-6 md:p-7 bg-white/10 hover:bg-white/[0.14] rounded-2xl text-left transition-all duration-300 border border-white/10 hover:border-white/25 active:scale-[0.97] h-full flex flex-col"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="icon-container icon-container-lg bg-white/10 mb-4">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="font-bold text-lg mb-1.5 font-display text-white">{title}</div>
      {subtitle && (
        <div className="text-sm text-white/50 leading-relaxed">{subtitle}</div>
      )}
      <div className="flex-grow" />
      {cta && (
        <div className="text-sm font-medium text-white/70 group-hover:text-white/90 mt-4 transition-colors">
          {cta} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </div>
      )}
    </motion.button>
  )
}

/* ── Main Component ── */
export default function DecisionFlow() {
  const [searchParams] = useSearchParams()
  const initialMode = searchParams.get('mode') // 'have-cut' or 'need-inspiration'

  // FIX A1: Skip step 0 when mode param is present
  const [step, setStep] = useState(initialMode ? 1 : 0)
  const [answers, setAnswers] = useState(
    initialMode ? { mode: initialMode } : {}
  )

  const handleAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }))
    setStep(step + 1)
  }

  const reset = () => {
    setStep(initialMode ? 1 : 0)
    setAnswers(initialMode ? { mode: initialMode } : {})
  }

  const goBack = () => {
    if (step > (initialMode ? 1 : 0)) {
      setStep(step - 1)
      const keys = Object.keys(answers)
      if (keys.length > (initialMode ? 1 : 0)) {
        const newAnswers = { ...answers }
        delete newAnswers[keys[keys.length - 1]]
        setAnswers(newAnswers)
      }
    }
  }

  const getRecipeKey = () => {
    if (answers.mode === 'have-cut') {
      const protein = answers.protein || 'beef'
      const cut = answers.cut || 'mince'
      const goal = answers.goal || 'quick-easy'
      return `${protein}-${cut.toLowerCase()}-${goal}`
    } else {
      const time = answers.time || 'weeknight'
      return `inspiration-${time}`
    }
  }

  const recipes = MOCK_RECIPES[getRecipeKey()] || MOCK_RECIPES['inspiration-weeknight']
  const showResults = (step === 2 && answers.mode === 'need-inspiration') || (step === 4 && answers.mode === 'have-cut')

  // FIX D3: Adjusted progress bar when step 0 is skipped
  const rawTotalSteps = answers.mode === 'have-cut' ? 4 : 2
  const adjustedTotal = initialMode ? rawTotalSteps - 1 : rawTotalSteps
  const adjustedStep = initialMode ? step - 1 : step
  // Minimum step for progress (when should we show the back button)
  const minStep = initialMode ? 1 : 0

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header showMoodPicker={false} />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Decision Flow' }]} />

      {/* ── Hero with Decision Flow ── */}
      <div className="hero-gradient text-white relative overflow-hidden" style={{ minHeight: '400px' }}>
        {/* Texture */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='none'/%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23fff'/%3E%3C/svg%3E")`,
        }} />

        <div className="max-w-4xl mx-auto px-4 py-14 md:py-16 relative">
          <AnimatePresence mode="wait">
            {/* Step 0: Initial choice (only shown when no mode param) */}
            {step === 0 && !initialMode && (
              <motion.div
                key="step-0"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <h1 className="font-display text-3xl md:text-5xl font-bold mb-4 text-white leading-tight">
                  What brings you here today?
                </h1>
                <p className="text-white/50 mb-12 text-lg">Let's find the perfect recipe for you</p>

                <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
                  <OptionCard
                    icon={Beef}
                    title="I have meat to cook"
                    subtitle="Figure out what to make with what I have"
                    cta="Find recipes"
                    onClick={() => handleAnswer('mode', 'have-cut')}
                  />
                  <OptionCard
                    icon={Lightbulb}
                    title="I need inspiration"
                    subtitle="Show me ideas before I head to the shops"
                    cta="Browse recipes"
                    onClick={() => handleAnswer('mode', 'need-inspiration')}
                  />
                </div>
              </motion.div>
            )}

            {/* Step 1 — have-cut: protein type */}
            {step === 1 && answers.mode === 'have-cut' && (
              <motion.div
                key="step-1-cut"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <h2 className="font-display text-2xl md:text-4xl font-bold mb-10 text-white">
                  What type of meat do you have?
                </h2>
                <div className="flex justify-center gap-5">
                  <motion.button
                    onClick={() => handleAnswer('protein', 'beef')}
                    className="px-10 py-7 bg-white/10 hover:bg-white/[0.14] rounded-2xl transition-all duration-300 border border-white/10 hover:border-white/25 active:scale-[0.97] min-w-[150px]"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="icon-container icon-container-lg bg-white/10 mx-auto mb-3">
                      <Beef className="w-7 h-7 text-white" />
                    </div>
                    <div className="font-bold text-lg font-display text-white">Beef</div>
                  </motion.button>
                  <motion.button
                    onClick={() => handleAnswer('protein', 'lamb')}
                    className="px-10 py-7 bg-white/10 hover:bg-white/[0.14] rounded-2xl transition-all duration-300 border border-white/10 hover:border-white/25 active:scale-[0.97] min-w-[150px]"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div className="icon-container icon-container-lg bg-white/10 mx-auto mb-3">
                      <Beef className="w-7 h-7 text-white" />
                    </div>
                    <div className="font-bold text-lg font-display text-white">Lamb</div>
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 1 — inspiration: time */}
            {step === 1 && answers.mode === 'need-inspiration' && (
              <motion.div
                key="step-1-inspo"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <h2 className="font-display text-2xl md:text-4xl font-bold mb-10 text-white">
                  How much time do you have?
                </h2>
                <div className="flex justify-center gap-5 flex-wrap">
                  <OptionCard
                    icon={Zap}
                    title="Quick weeknight"
                    subtitle="Under 45 minutes"
                    onClick={() => handleAnswer('time', 'weeknight')}
                  />
                  <OptionCard
                    icon={Sun}
                    title="Weekend project"
                    subtitle="I've got time to spare"
                    onClick={() => handleAnswer('time', 'weekend')}
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2 — have-cut: cut selection */}
            {step === 2 && answers.mode === 'have-cut' && (
              <motion.div
                key="step-2-cut"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <h2 className="font-display text-2xl md:text-4xl font-bold mb-10 text-white">
                  What cut do you have?
                </h2>
                <motion.div
                  variants={stagger}
                  initial="hidden"
                  animate="show"
                  className="flex flex-wrap justify-center gap-3 max-w-xl mx-auto"
                >
                  {CUTS[answers.protein].map(cut => (
                    <motion.button
                      key={cut}
                      variants={fadeUp}
                      onClick={() => handleAnswer('cut', cut)}
                      className="pill bg-white/10 text-white border border-white/10 hover:bg-white/20 hover:border-white/30 active:scale-[0.97]"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                    >
                      {cut}
                    </motion.button>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {/* Step 3 — have-cut: goal */}
            {step === 3 && answers.mode === 'have-cut' && (
              <motion.div
                key="step-3-goal"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <h2 className="font-display text-2xl md:text-4xl font-bold mb-10 text-white">
                  What are you in the mood for?
                </h2>
                <div className="flex justify-center gap-5 flex-wrap">
                  <OptionCard
                    icon={CookingPot}
                    title="Quick & easy"
                    subtitle="Minimal effort tonight"
                    onClick={() => handleAnswer('goal', 'quick-easy')}
                  />
                  <OptionCard
                    icon={Sparkles}
                    title="Something special"
                    subtitle="I want to impress"
                    onClick={() => handleAnswer('goal', 'impress')}
                  />
                </div>
              </motion.div>
            )}

            {/* Results summary */}
            {showResults && (
              <motion.div
                key="results"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full mb-5 text-sm border border-white/10">
                  <Check className="w-4 h-4 text-[var(--brand-300)]" />
                  <span className="text-white/70">
                    {answers.mode === 'have-cut'
                      ? `${answers.protein} · ${answers.cut} · ${answers.goal === 'quick-easy' ? 'Quick & Easy' : 'Something Special'}`
                      : `${answers.time === 'weeknight' ? 'Quick weeknight' : 'Weekend project'}`
                    }
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-3 text-white">
                  {answers.mode === 'have-cut'
                    ? `Perfect recipes for ${answers.cut.toLowerCase()}`
                    : `${answers.time === 'weeknight' ? 'Quick weeknight' : 'Weekend'} inspiration`
                  }
                </h2>
                <div className="flex items-center justify-center gap-4 mt-4">
                  <button
                    onClick={reset}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-200 underline underline-offset-4"
                  >
                    Start over
                  </button>
                  {answers.mode === 'have-cut' && (
                    <Link
                      to={`/cut-explorer?protein=${answers.protein}`}
                      className="text-sm text-[var(--brand-300)] hover:text-white transition-colors duration-200 underline underline-offset-4"
                    >
                      See all {answers.cut?.toLowerCase()} recipes →
                    </Link>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Back & progress — using adjusted values */}
          {step > minStep && !showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 flex flex-col items-center gap-4"
            >
              <button
                onClick={goBack}
                className="text-sm text-white/40 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group min-h-[44px]"
                aria-label="Go back to previous step"
              >
                <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                Back
              </button>
              <div className="flex gap-2" role="progressbar" aria-valuenow={adjustedStep} aria-valuemin={0} aria-valuemax={adjustedTotal}>
                {Array.from({ length: adjustedTotal }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-1.5 rounded-full"
                    animate={{
                      width: i < adjustedStep ? 20 : 8,
                      background: i < adjustedStep ? 'var(--brand-700)' : 'rgba(255,255,255,0.25)',
                    }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* ── Recipe Results ── */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto px-4 py-12"
          >
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 md:grid-cols-4 gap-5"
            >
              {recipes.map((recipe, i) => (
                <motion.div key={i} variants={fadeUp}>
                  <RecipeCard recipe={recipe} />
                </motion.div>
              ))}
            </motion.div>

            <div className="mt-12 text-center">
              <button className="brand-button-primary">
                Show more recipes
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Concept note ── */}
      <div className="border-t mt-auto bg-white" style={{ borderColor: 'var(--cream-400)' }}>
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--brand-700)' }} />
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-body)' }}>Prototype concept:</strong> Decision Flow addresses the two core user modes —
              "I have meat" (the gravy beef searcher) vs "I need inspiration" (the Sunday planner).
              Progressive disclosure reduces decision fatigue while cuts are surfaced immediately rather than buried under Learn.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
