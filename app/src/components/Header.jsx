import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, User, Menu, X, ChevronDown, Check,
  Flame, Home, Zap, Heart, Sparkles, TrendingUp,
  Utensils, Beef, ChefHat, Wine, Globe, BookOpen
} from 'lucide-react'

/* ── Mood definitions ── */
const MOOD_ICON_MAP = {
  bbq: Flame,
  comfort: Home,
  quick: Zap,
  popular: TrendingUp,
  entertaining: Sparkles,
}

const MOOD_COLOR_MAP = {
  bbq: 'text-orange-500',
  comfort: 'text-amber-600',
  quick: 'text-yellow-500',
  popular: 'text-blue-500',
  entertaining: 'text-purple-500',
}

const MOOD_BG_MAP = {
  bbq: 'bg-orange-50',
  comfort: 'bg-amber-50',
  quick: 'bg-yellow-50',
  popular: 'bg-blue-50',
  entertaining: 'bg-purple-50',
}

const MOODS = [
  { id: 'bbq', label: 'BBQ' },
  { id: 'comfort', label: 'Comfort' },
  { id: 'quick', label: 'Quick & Easy' },
  { id: 'popular', label: 'Popular Now' },
  { id: 'entertaining', label: 'Entertaining' },
]

/** Render the Lucide icon for a mood */
export function MoodIcon({ moodId, className = 'w-5 h-5' }) {
  const Icon = MOOD_ICON_MAP[moodId]
  return Icon ? <Icon className={className} /> : null
}

export function getMoodColor(moodId) {
  return MOOD_COLOR_MAP[moodId] || 'text-gray-500'
}

export function getMoodBg(moodId) {
  return MOOD_BG_MAP[moodId] || 'bg-gray-50'
}

/* ── Nav icon map ── */
const NAV_ICONS = {
  tonight: Utensils,
  'by-cut': Beef,
  learn: BookOpen,
  nutrition: Heart,
  contributors: User,
}

const GOAL_BASED_NAV = [
  {
    id: 'tonight',
    label: "What's for dinner?",
    description: 'Quick weeknight meals',
    link: '/goal-nav',
    items: [
      { label: 'Under 30 mins', count: 156 },
      { label: 'Under 45 mins', count: 243 },
      { label: '5 ingredients or less', count: 67 },
      { label: 'One-pan meals', count: 89 },
      { label: 'Special occasions', count: 78 },
    ]
  },
  {
    id: 'by-cut',
    label: 'Browse by cut',
    description: 'Find recipes for what you bought',
    link: '/cut-explorer',
    items: [
      { label: 'Beef Mince', count: 187, popular: true },
      { label: 'Beef Steak', count: 124 },
      { label: 'Lamb Chops', count: 76 },
      { label: 'Lamb Leg', count: 45 },
      { label: 'Gravy Beef', count: 34, popular: true },
      { label: 'View all cuts', isLink: true },
    ]
  },
  {
    id: 'learn',
    label: 'Learn',
    description: 'Cooking skills & techniques',
    link: '/learn',
    items: [
      { label: 'Tips & Techniques', count: 156 },
      { label: 'Cut Knowledge', count: 89 },
      { label: 'Cooking Guides', count: 67 },
      { label: 'Recipe Collections', count: 43 },
    ]
  },
  {
    id: 'nutrition',
    label: 'Nutrition',
    description: 'Health & nutrition guidance',
    link: '/nutrition',
    items: [
      { label: 'Essential Nutrients', count: 45 },
      { label: 'Healthy Eating', count: 38 },
      { label: 'Active Lifestyle', count: 29 },
      { label: 'Family & Everyday', count: 34 },
    ]
  },
  {
    id: 'contributors',
    label: 'Contributors',
    description: 'Our authors & partners',
    link: '/contributors',
    items: [
      { label: 'Featured Chefs', count: 12 },
      { label: 'Brand Partners', count: 8 },
      { label: 'All Contributors', count: 45 },
    ]
  },
]

/* ── Framer Motion helpers ── */
const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -4,
    scale: 0.97,
    transition: { duration: 0.12, ease: 'easeIn' },
  },
}

export default function Header({
  currentMood = 'bbq',
  onMoodChange,
  showMoodPicker = true
}) {
  const [activeNav, setActiveNav] = useState(null)
  const [moodOpen, setMoodOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const moodRef = useRef(null)
  
  // Handle scroll for shrinking header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const mood = MOODS.find(m => m.id === currentMood)

  const isNavActive = (navItem) => {
    return navItem.link && location.pathname === navItem.link
  }

  // Close mood dropdown on outside click (touch-screen laptop support)
  useEffect(() => {
    if (!moodOpen) return
    const handleClickOutside = (e) => {
      if (moodRef.current && !moodRef.current.contains(e.target)) {
        setMoodOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [moodOpen])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
    setActiveNav(null)
  }, [location.pathname])

  return (
    <>
      {/* Thin brand accent strip */}
      <div className="brand-strip" />

      <header 
        className={`bg-white/95 backdrop-blur-md border-b sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? 'shadow-sm' : ''
        }`} 
        style={{ borderColor: 'var(--cream-400)' }}
      >
        <div className="max-w-6xl mx-auto px-4">
          {/* Top bar */}
          <div className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'py-2' : 'py-4'
          }`}>
            <Link to="/" className="group flex items-baseline gap-1">
              <span 
                className={`font-display font-bold tracking-tight transition-all duration-300 ${
                  isScrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'
                }`} 
                style={{ color: 'var(--brand-700)' }}
              >
                recipes
              </span>
              <span className="text-xs font-medium tracking-wide" style={{ color: 'var(--charcoal-400)' }}>
                .co.nz
              </span>
            </Link>

            <div className="flex items-center gap-1">
              <button
                className="p-3 rounded-xl transition-all duration-150 hover:bg-[var(--cream-300)] min-w-[48px] min-h-[48px] flex items-center justify-center"
                style={{ color: 'var(--charcoal-500)' }}
                aria-label="Search recipes"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="p-3 rounded-xl transition-all duration-150 hover:bg-[var(--cream-300)] min-w-[48px] min-h-[48px] flex items-center justify-center"
                style={{ color: 'var(--charcoal-500)' }}
                aria-label="My account"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-3 rounded-xl transition-all duration-150 hover:bg-[var(--cream-300)] md:hidden min-w-[48px] min-h-[48px] flex items-center justify-center"
                style={{ color: 'var(--charcoal-500)' }}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Desktop navigation */}
          <nav 
            className={`hidden md:flex items-center -mx-2 transition-all duration-300 ${
              isScrolled ? 'pb-2' : 'pb-3'
            }`} 
            aria-label="Main navigation"
          >
            <div className="flex items-center gap-0.5">
              {GOAL_BASED_NAV.map(item => {
                const NavIcon = NAV_ICONS[item.id]
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => {
                      // Only set active nav if item has dropdown items
                      if (item.items && item.items.length > 0) {
                        setActiveNav(item.id)
                      }
                    }}
                    onMouseLeave={() => setActiveNav(null)}
                  >
                    {item.link ? (
                      <Link
                        to={item.link}
                        className={`nav-link gap-2 ${
                          activeNav === item.id || isNavActive(item) ? 'nav-link-active' : ''
                        }`}
                        aria-expanded={activeNav === item.id}
                        aria-haspopup="true"
                      >
                        {NavIcon && <NavIcon className="w-4 h-4 opacity-60" />}
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        className={`nav-link gap-2 ${
                          activeNav === item.id ? 'nav-link-active' : ''
                        }`}
                        aria-expanded={activeNav === item.id}
                        aria-haspopup="true"
                        onClick={() => setActiveNav(activeNav === item.id ? null : item.id)}
                      >
                        {NavIcon && <NavIcon className="w-4 h-4 opacity-60" />}
                        {item.label}
                      </button>
                    )}

                    {/* Dropdown */}
                    <AnimatePresence>
                      {activeNav === item.id && item.items && item.items.length > 0 && (
                        <div className="absolute top-full left-0 pt-1 z-50">
                          <motion.div
                            variants={dropdownVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="w-72 bg-white rounded-xl border p-4"
                            style={{
                              borderColor: 'var(--cream-400)',
                              boxShadow: 'var(--shadow-xl)',
                            }}
                            role="menu"
                          >
                            <p className="text-xs font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                              {item.description}
                            </p>
                            <div className="space-y-0.5">
                              {item.items.map((subItem, i) => (
                                <button
                                  key={i}
                                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors duration-150 text-left min-h-[44px] active:bg-[var(--cream-300)] hover:bg-[var(--cream-200)] ${
                                    subItem.isLink ? 'font-semibold' : ''
                                  }`}
                                  style={{
                                    color: subItem.isLink ? 'var(--brand-700)' : 'var(--text-body)',
                                  }}
                                  role="menuitem"
                                >
                                  <span className="flex items-center gap-2">
                                    {subItem.label}
                                    {subItem.popular && (
                                      <span className="px-2 py-0.5 text-white text-xs font-semibold rounded-full" style={{ background: 'var(--brand-700)' }}>
                                        Popular
                                      </span>
                                    )}
                                  </span>
                                  {subItem.count && (
                                    <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>
                                      {subItem.count}
                                    </span>
                                  )}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>

            {/* Desktop mood picker — right aligned, with click toggle */}
            {showMoodPicker && onMoodChange && (
              <div
                ref={moodRef}
                className="relative ml-auto"
                onMouseEnter={() => setMoodOpen(true)}
                onMouseLeave={() => setMoodOpen(false)}
              >
                <button
                  onClick={() => setMoodOpen(prev => !prev)}
                  aria-expanded={moodOpen}
                  aria-haspopup="listbox"
                  aria-label={`Mood: ${mood?.label}. Click to change`}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-150"
                  style={{
                    minHeight: '44px',
                    background: moodOpen ? 'var(--brand-50)' : 'transparent',
                    color: moodOpen ? 'var(--brand-700)' : 'var(--text-body)',
                  }}
                  onMouseEnter={e => {
                    if (!moodOpen) e.currentTarget.style.background = 'var(--cream-300)'
                  }}
                  onMouseLeave={e => {
                    if (!moodOpen) e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>Mood today:</span>
                  <span className="flex items-center gap-1.5">
                    <span className={`icon-container icon-container-sm ${getMoodBg(currentMood)}`}>
                      <MoodIcon moodId={currentMood} className={`w-4 h-4 ${getMoodColor(currentMood)}`} />
                    </span>
                    <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {mood?.label}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${moodOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--text-muted)' }}
                  />
                </button>

                <AnimatePresence>
                  {moodOpen && (
                    <div className="absolute top-full right-0 pt-1 z-50">
                      <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="w-64 bg-white rounded-xl border p-3"
                        style={{
                          borderColor: 'var(--cream-400)',
                          boxShadow: 'var(--shadow-xl)',
                        }}
                        role="listbox"
                        aria-label="Choose your mood"
                      >
                        <p className="text-xs font-medium mb-2 px-2" style={{ color: 'var(--text-muted)' }}>
                          What are you in the mood for?
                        </p>
                        <div className="space-y-0.5">
                          {MOODS.map(m => {
                            const isActive = m.id === currentMood
                            return (
                              <button
                                key={m.id}
                                onClick={() => {
                                  onMoodChange(m.id)
                                  setMoodOpen(false)
                                }}
                                role="option"
                                aria-selected={isActive}
                                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 min-h-[44px] active:bg-[var(--cream-300)]"
                                style={{
                                  background: isActive ? 'var(--brand-50)' : 'transparent',
                                  color: isActive ? 'var(--brand-700)' : 'var(--text-body)',
                                }}
                                onMouseEnter={e => {
                                  if (!isActive) e.currentTarget.style.background = 'var(--cream-200)'
                                }}
                                onMouseLeave={e => {
                                  if (!isActive) e.currentTarget.style.background = isActive ? 'var(--brand-50)' : 'transparent'
                                }}
                              >
                                <span className={`icon-container icon-container-sm ${getMoodBg(m.id)}`}>
                                  <MoodIcon moodId={m.id} className={`w-4 h-4 ${getMoodColor(m.id)}`} />
                                </span>
                                <span className="font-medium">{m.label}</span>
                                {isActive && (
                                  <Check className="w-4 h-4 ml-auto" aria-hidden="true" />
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </nav>

          {/* Mobile menu — mood picker REMOVED from here (now in MoodBar component) */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="md:hidden overflow-hidden"
              >
                <div className="border-t pb-4" style={{ borderColor: 'var(--cream-400)' }}>
                  {/* Nav items — no more mood picker inside */}
                  <div className="space-y-1 pt-4">
                    {GOAL_BASED_NAV.map(item => {
                      const NavIcon = NAV_ICONS[item.id]
                      return (
                        <div key={item.id} className="border-b last:border-0" style={{ borderColor: 'var(--cream-300)' }}>
                          <button
                            onClick={() => setActiveNav(activeNav === item.id ? null : item.id)}
                            className="w-full flex items-center justify-between px-3 py-3 text-left rounded-lg transition-colors min-h-[44px] active:bg-[var(--cream-200)]"
                            aria-expanded={activeNav === item.id}
                          >
                            <span className="flex items-center gap-2 font-medium" style={{ color: 'var(--text-primary)' }}>
                              {NavIcon && <NavIcon className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />}
                              {item.label}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${activeNav === item.id ? 'rotate-180' : ''}`}
                              style={{ color: 'var(--text-muted)' }}
                            />
                          </button>
                          <AnimatePresence>
                            {activeNav === item.id && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="px-3 pb-3 space-y-1">
                                  <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                                    {item.description}
                                  </p>
                                  {item.items.map((subItem, i) => (
                                    <button
                                      key={i}
                                      className="w-full flex items-center justify-between px-3 py-3 rounded-lg transition-colors text-left min-h-[44px] active:bg-[var(--cream-300)]"
                                      style={{
                                        background: 'var(--cream-200)',
                                        color: subItem.isLink ? 'var(--brand-700)' : 'var(--text-body)',
                                        fontWeight: subItem.isLink ? 600 : 400,
                                      }}
                                    >
                                      <span className="flex items-center gap-2">
                                        {subItem.label}
                                        {subItem.popular && (
                                          <span className="px-2 py-0.5 text-white text-xs font-semibold rounded-full" style={{ background: 'var(--brand-700)' }}>
                                            Popular
                                          </span>
                                        )}
                                      </span>
                                      {subItem.count && (
                                        <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>
                                          {subItem.count}
                                        </span>
                                      )}
                                    </button>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  )
}

export { MOODS }
