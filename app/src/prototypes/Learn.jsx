import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  BookOpen, Target, Beef, Heart, Clock, Users, 
  ChefHat, Thermometer, Lightbulb, TrendingUp
} from 'lucide-react'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'

const LEARN_CATEGORIES = [
  {
    id: 'tips',
    title: 'Tips & Techniques',
    description: 'Master the fundamentals of cooking beef and lamb',
    icon: ChefHat,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    count: 156,
    articles: [
      { 
        title: 'How to get the perfect sear on your steak', 
        readTime: '4 min', 
        trending: true,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Resting your meat: Why it matters', 
        readTime: '3 min',
        image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Understanding meat temperatures', 
        readTime: '6 min',
        image: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Marinating techniques for tender results', 
        readTime: '5 min',
        image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=300&h=200&fit=crop&crop=center'
      },
    ]
  },
  {
    id: 'cuts',
    title: 'Cut Knowledge',
    description: 'Everything you need to know about different cuts',
    icon: Beef,
    color: 'text-red-600',
    bg: 'bg-red-50',
    count: 89,
    articles: [
      { 
        title: 'Beef cuts explained: From chuck to sirloin', 
        readTime: '8 min', 
        trending: true,
        image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Lamb cuts and cooking methods', 
        readTime: '7 min',
        image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Which cut for which cooking method?', 
        readTime: '5 min',
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Supercharged Iron: Fun and Flavourful Recipes', 
        readTime: '8 min',
        image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop&crop=center'
      },
    ]
  },
  {
    id: 'guides',
    title: 'Cooking Guides',
    description: 'Step-by-step guides for perfect results',
    icon: Target,
    color: 'text-green-600',
    bg: 'bg-green-50',
    count: 67,
    articles: [
      { 
        title: 'The ultimate guide to roasting lamb', 
        readTime: '10 min',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Slow cooking: Low and slow perfection', 
        readTime: '8 min', 
        trending: true,
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'BBQ basics: Grilling like a pro', 
        readTime: '9 min',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Pan-frying steaks: A complete guide', 
        readTime: '6 min',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=200&fit=crop&crop=center'
      },
    ]
  },
  {
    id: 'collections',
    title: 'Recipe Collections',
    description: 'Curated recipe collections for every occasion',
    icon: TrendingUp,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    count: 43,
    articles: [
      { 
        title: '12 Family-Friendly Mince Recipes', 
        readTime: '8 min',
        trending: true,
        image: 'https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Best Sunday Roast Recipes', 
        readTime: '12 min',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: '15 Quick Weeknight Dinners', 
        readTime: '6 min',
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Ultimate BBQ Collection', 
        readTime: '10 min',
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=300&h=200&fit=crop&crop=center'
      },
    ]
  },
  {
    id: 'seasonal',
    title: 'Seasonal Tips',
    description: 'Make the most of each season',
    icon: Lightbulb,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    count: 43,
    articles: [
      { 
        title: 'Winter comfort: Best cuts for slow cooking', 
        readTime: '5 min',
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Summer BBQ: Quick cooking cuts', 
        readTime: '4 min',
        image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Easter lamb: Traditional preparation', 
        readTime: '7 min', 
        trending: true,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=300&h=200&fit=crop&crop=center'
      },
      { 
        title: 'Christmas roasts: Planning and timing', 
        readTime: '9 min',
        image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=300&h=200&fit=crop&crop=center'
      },
    ]
  }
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

export default function Learn() {
  const [selectedCategory, setSelectedCategory] = useState('tips')
  
  const currentCategory = LEARN_CATEGORIES.find(cat => cat.id === selectedCategory)

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Learn' }]} />

      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='none'/%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23fff'/%3E%3C/svg%3E")`,
        }} />
        
        <div className="max-w-6xl mx-auto px-4 py-20 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Master the Art of<br />Cooking Beef & Lamb
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Expert tips, techniques, and knowledge to help you cook with confidence
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
        >
          <motion.div variants={fadeUp} className="text-center mb-12">
            <p className="section-overline mb-2">Build your knowledge</p>
            <h2 className="section-title">Choose your learning path</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {LEARN_CATEGORIES.map((category) => (
              <motion.button
                key={category.id}
                variants={fadeUp}
                onClick={() => setSelectedCategory(category.id)}
                className={`text-left p-4 sm:p-6 rounded-xl border-2 transition-all duration-200 ${
                  selectedCategory === category.id 
                    ? 'border-[var(--brand-700)] bg-white shadow-lg' 
                    : 'border-transparent bg-white hover:shadow-md hover:border-[var(--cream-400)]'
                }`}
              >
                <div className={`icon-container icon-container-md ${category.bg} mb-4`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
                  {category.title}
                </h3>
                <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                  {category.description}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2 py-1 rounded" style={{ 
                    background: 'var(--cream-200)', 
                    color: 'var(--text-muted)' 
                  }}>
                    {category.count} articles
                  </span>
                  {category.id === selectedCategory && (
                    <span className="text-xs font-medium px-2 py-1 rounded bg-[var(--brand-700)] text-white">
                      Selected
                    </span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Selected Category Articles */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white rounded-xl border" style={{ borderColor: 'var(--cream-400)' }}>
              <div className="p-6 border-b" style={{ borderColor: 'var(--cream-400)' }}>
                <div className="flex items-center gap-4">
                  <div className={`icon-container icon-container-md ${currentCategory.bg}`}>
                    <currentCategory.icon className={`w-5 h-5 ${currentCategory.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {currentCategory.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      {currentCategory.count} articles
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {currentCategory.articles.map((article, index) => (
                    <Link
                      key={index}
                      to={article.title === 'Supercharged Iron: Fun and Flavourful Recipes' && currentCategory.id === 'cuts' ? '/learn/supercharged-iron' : '#'}
                      className="bg-white rounded-lg border hover:shadow-md transition-all cursor-pointer group overflow-hidden block"
                      style={{ borderColor: 'var(--cream-400)' }}
                    >
                      <div className="aspect-[3/2] overflow-hidden">
                        <img 
                          src={article.image} 
                          alt={article.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-medium group-hover:text-[var(--brand-700)] transition-colors line-clamp-2 leading-snug" 
                              style={{ color: 'var(--text-primary)' }}>
                            {article.title}
                          </h4>
                          {article.trending && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded bg-orange-50 text-orange-600 flex-shrink-0">
                              <TrendingUp className="w-3 h-3" />
                              Trending
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                            <Clock className="w-3 h-3" />
                            {article.readTime} read
                          </p>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="brand-link text-sm">Read →</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* CTA Section */}
      <section className="relative" style={{ background: 'var(--cream-50)' }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'var(--cream-400)' }} />
        
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="mb-8">
              <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                Ready to start cooking?
              </h2>
              <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
                Find the perfect recipe to practice your new skills
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/" className="brand-button brand-button-primary px-8 py-3 rounded-lg font-medium">
                Browse Recipes
              </Link>
              <Link to="/cut-explorer" className="brand-button px-8 py-3 rounded-lg font-medium">
                Explore Cuts
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}