import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Heart, Shield, Zap, Users, Target, TrendingUp,
  Clock, Filter, Search
} from 'lucide-react'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'

const NUTRITION_CATEGORIES = [
  { 
    id: 'all', 
    label: 'All Articles',
    count: 20
  },
  { 
    id: 'essential-nutrients', 
    label: 'Essential Nutrients',
    count: 6,
    subCategories: [
      { id: 'iron', label: 'Iron Rich', count: 15 },
      { id: 'protein', label: 'High Protein', count: 23 },
      { id: 'b12', label: 'Vitamin B12', count: 8 },
      { id: 'zinc', label: 'Zinc Sources', count: 12 },
    ],
    description: 'Iron, protein, B12, zinc and more',
    detailedContent: {
      title: 'Essential Nutrients: The Foundation of Good Health',
      intro: 'New Zealand beef and lamb are powerhouses of essential nutrients that your body needs to thrive. These nutrients work together to support energy, immunity, muscle health, and overall wellbeing.',
      keyNutrients: [
        {
          name: 'Iron',
          benefit: 'Carries oxygen to muscles and prevents fatigue',
          amount: 'Up to 3.5mg per 100g serving',
          why: 'Heme iron from red meat is 2-3x more absorbable than plant iron'
        },
        {
          name: 'Protein',
          benefit: 'Complete protein with all 9 essential amino acids',
          amount: '25-30g per 100g serving',
          why: 'Perfect for muscle repair, immune function, and satiety'
        },
        {
          name: 'Vitamin B12',
          benefit: 'Essential for nervous system and red blood cell formation',
          amount: '100% of daily needs in a 100g serving',
          why: 'Only found naturally in animal products'
        },
        {
          name: 'Zinc',
          benefit: 'Supports immune function and wound healing',
          amount: '4-8mg per 100g serving',
          why: 'More bioavailable from meat than plant sources'
        }
      ],
      tip: 'Combine beef or lamb with vitamin C-rich foods like capsicum or citrus to boost iron absorption even further.'
    }
  },
  { 
    id: 'healthy-eating', 
    label: 'Healthy Eating Patterns',
    count: 5,
    description: 'Balanced meals, fibre, lower salt cooking',
    detailedContent: {
      title: 'Healthy Eating Patterns: Building Better Meals',
      intro: 'Creating nutritious, balanced meals doesn\'t have to be complicated. Learn how to build satisfying plates that include quality protein alongside plenty of vegetables, wholegrains, and smart cooking techniques.',
      keyPrinciples: [
        {
          principle: 'Balance Your Plate',
          details: '¼ protein (like beef or lamb), ¼ wholegrains, ½ colourful vegetables',
          benefit: 'Ensures you get a variety of nutrients in every meal'
        },
        {
          principle: 'Maximise Fibre',
          details: 'Pair meat with beans, lentils, wholegrains, and plenty of vegetables',
          benefit: 'Keeps you fuller longer and supports digestive health'
        },
        {
          principle: 'Flavour Without Salt',
          details: 'Use herbs, spices, citrus, and natural umami flavours',
          benefit: 'Reduces sodium while maximising taste and nutrition'
        }
      ],
      tip: 'Start with quality protein like NZ beef or lamb, then build around it with colourful, fibre-rich plant foods for the perfect balanced meal.'
    }
  },
  { 
    id: 'active-lifestyle', 
    label: 'Active Lifestyle',
    count: 4,
    description: 'Fuel your fitness and recovery',
    detailedContent: {
      title: 'Active Lifestyle Nutrition: Fuel Your Performance',
      intro: 'Whether you\'re training for a marathon or simply staying active, proper nutrition is key to performance and recovery. Beef and lamb provide the high-quality nutrients active bodies need.',
      performanceSupport: [
        {
          timing: 'Pre-Workout',
          focus: 'Sustained Energy',
          howBeefLambHelps: 'B vitamins support energy metabolism, iron ensures oxygen delivery to muscles'
        },
        {
          timing: 'Post-Workout',
          focus: 'Recovery & Repair',
          howBeefLambHelps: 'Complete protein provides all amino acids needed for muscle repair and growth'
        },
        {
          timing: 'Daily Nutrition',
          focus: 'Overall Performance',
          howBeefLambHelps: 'Zinc supports immune function, preventing illness that can derail training'
        }
      ],
      keyBenefits: [
        'High-quality protein for muscle building and repair',
        'Iron for oxygen transport and endurance',
        'Creatine for explosive power and strength',
        'CoQ10 for cellular energy production'
      ],
      tip: 'Aim for 20-30g of protein within 2 hours post-workout to optimise recovery. A palm-sized serving of beef or lamb fits perfectly.'
    }
  },
  { 
    id: 'family-everyday', 
    label: 'Family & Everyday',
    count: 5,
    description: 'Family-friendly nutrition solutions',
    detailedContent: {
      title: 'Family & Everyday Nutrition: Feeding Everyone Well',
      intro: 'Busy family life doesn\'t mean compromising on nutrition. Discover practical strategies for creating nutritious, delicious meals that please everyone from toddlers to grandparents.',
      familyBenefits: [
        {
          ageGroup: 'Growing Children',
          needs: 'Iron for development, protein for growth',
          solution: 'Beef and lamb provide easily absorbed iron and complete protein'
        },
        {
          ageGroup: 'Teenagers',
          needs: 'High energy and nutrient needs during growth spurts',
          solution: 'Dense nutrition in meals they actually want to eat'
        },
        {
          ageGroup: 'Adults',
          needs: 'Balanced nutrition to maintain energy and health',
          solution: 'Satisfying meals that keep hunger at bay between meals'
        },
        {
          ageGroup: 'Seniors',
          needs: 'High-quality protein to maintain muscle mass',
          solution: 'Tender cuts that are easy to chew and digest'
        }
      ],
      practicalTips: [
        'Batch cook mince dishes and freeze portions for busy weeknights',
        'Hide extra vegetables in familiar favourites like bolognese or meatballs',
        'Use slow cooking methods to make tougher cuts tender and budget-friendly',
        'Prep ingredients ahead so healthy meals come together quickly'
      ],
      tip: 'Make double batches of family favourites and freeze half - you\'ll thank yourself on busy nights!'
    }
  }
]

const NUTRITION_ARTICLES = [
  // Essential Nutrients
  {
    id: 'supercharged-iron',
    title: 'Supercharged Iron: Fun and Flavourful Recipes for Every Day',
    excerpt: 'Picture juicy rump steak tossed with crisp broccoli, tender lamb shanks bathed in satay sauce, or a vibrant crispy rice salad. Each dish is designed to give your body the iron it needs to keep energy levels high.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    subCategory: 'iron',
    readTime: '8 min',
    trending: true,
    link: '/learn/supercharged-iron'
  },
  {
    id: 'high-protein-meals',
    title: 'Hearty High Protein Meals for Cooler Nights',
    excerpt: 'These autumn-ready meals hero New Zealand beef and lamb, pairing them with fibre-rich veg and hearty wholegrains for dishes that are warming, satisfying and full of flavour.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    subCategory: 'protein',
    readTime: '6 min'
  },
  {
    id: 'b12-loaded-meals',
    title: 'B12 Faves: Seven B12 Loaded Meals Everyone Will Love',
    excerpt: 'Get ready to fall in love with autumn all over again with these seven B12-packed recipes featuring New Zealand beef and lamb. From speedy weeknight dinners to show-stopping roasts.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    subCategory: 'b12',
    readTime: '7 min'
  },
  {
    id: 'zinc-packed-meals',
    title: 'Six Zinc-Packed Meals to Power Through Winter',
    excerpt: 'Feeling the chill and craving something hearty? These six zinc-rich recipes featuring New Zealand beef and lamb are here to help. Packed with goodness for your immune system.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    subCategory: 'zinc',
    readTime: '5 min'
  },
  {
    id: 'power-of-protein',
    title: 'The Power of Protein: Why NZ Beef and Lamb Are Top Sources',
    excerpt: 'When it comes to eating well, protein is one of the most important nutrients on your plate. It plays a vital role in building and repairing muscle, supporting immune function.',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    readTime: '9 min'
  },
  {
    id: 'iron-mighty-mineral',
    title: 'Iron: The Mighty Mineral for Movement',
    excerpt: 'Iron is important for movement as it carries oxygen to your working muscles. Check out these top tips to optimise your iron intake.',
    image: 'https://images.unsplash.com/photo-1504973960431-1c467e159aa4?w=400&h=250&fit=crop',
    category: 'essential-nutrients',
    readTime: '4 min'
  },

  // Healthy Eating Patterns
  {
    id: 'balanced-meal-steps',
    title: 'Four Simple Steps to a Balanced Meal',
    excerpt: 'When it comes to eating well, nothing beats a balanced meal, especially one featuring nutrient-packed New Zealand beef and lamb. We\'ve broken it down into four easy steps.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop',
    category: 'healthy-eating',
    readTime: '5 min'
  },
  {
    id: 'fibre-maxing',
    title: 'What is Fibre-Maxing?',
    excerpt: 'Fibre-maxing is trending for good reason. It supports digestion, heart health, steady energy, and lasting fullness. With a few simple tweaks, you can easily boost fibre.',
    image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&h=250&fit=crop',
    category: 'healthy-eating',
    readTime: '6 min',
    trending: true
  },
  {
    id: 'fibre-rich-meals',
    title: 'Eight Fibre-Rich Meals to Keep You Fuller for Longer',
    excerpt: 'New Zealand beef and lamb bring the flavour to the plate, and when you pair them with fibre-packed veggies and grains, you get a delicious meal that keeps you full.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop',
    category: 'healthy-eating',
    readTime: '7 min'
  },
  {
    id: 'high-fibre-meals',
    title: '12 High Fibre Meals with New Zealand Beef and Lamb',
    excerpt: 'Looking to balance out your favourite New Zealand beef and lamb dishes? Just add fibre! Whether it\'s colourful veggies or hearty whole grains, adding fibre-rich ingredients boosts nutrition.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=250&fit=crop',
    category: 'healthy-eating',
    readTime: '8 min'
  },
  {
    id: 'lower-salt-cooking',
    title: 'Flavour, Not Salt: Creative Ways to Cook Lower Salt Beef and Lamb Dishes',
    excerpt: 'This guide shares inventive ways to enhance flavour using herbs, spices, and smart swaps for salty sauces. Learn which store-bought products to choose.',
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=250&fit=crop',
    category: 'healthy-eating',
    readTime: '6 min'
  },

  // Active Lifestyle
  {
    id: 'power-up-fitness',
    title: 'Power Up with Beef and Lamb',
    excerpt: 'Fueling your body with the right nutrients is just as important as your training. Whether you\'re casually active or pushing toward a fitness goal, nutrient-dense foods can support performance.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop',
    category: 'active-lifestyle',
    readTime: '7 min'
  },
  {
    id: 'high-protein-salads',
    title: 'Ten High Protein Salads',
    excerpt: 'With warmer days on the way, we\'re craving lighter, fresher meals that showcase the flavour of New Zealand beef and lamb. These ten high protein salads are packed with goodness.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop',
    category: 'active-lifestyle',
    readTime: '6 min'
  },
  {
    id: 'power-up-pulses',
    title: 'Power Up with Pulses This Winter',
    excerpt: 'Winter is the perfect time to power up your meals with pulses. Packed with plant-based protein, fibre, and essential nutrients, lentils, chickpeas, beans pair beautifully with NZ beef and lamb.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop',
    category: 'active-lifestyle',
    readTime: '5 min'
  },
  {
    id: 'easy-prep-meals',
    title: 'Eight Easy Prep Meals',
    excerpt: 'Craving quick, tasty meals with New Zealand beef or lamb? These eight easy recipes deliver big flavour with minimal effort.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=250&fit=crop',
    category: 'active-lifestyle',
    readTime: '4 min'
  },

  // Family & Everyday
  {
    id: 'iron-rich-family-meals',
    title: 'Seven Iron-Rich Meals to Fuel Your Family',
    excerpt: 'New Zealand beef and lamb are not only delicious but also rich in easily absorbed haem iron, helping keep your family energised. From Mongolian beef to Mexican fajitas.',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=250&fit=crop',
    category: 'family-everyday',
    readTime: '6 min'
  },
  {
    id: 'zinc-rich-meals',
    title: 'Six Seriously Delicious Zinc-Rich Meals',
    excerpt: 'Give your weeknight dinners a boost with these six zinc-rich recipes starring tender New Zealand beef and lamb. From spicy, saucy dishes to comforting bowls.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=250&fit=crop',
    category: 'family-everyday',
    readTime: '5 min'
  },
  {
    id: 'revive-leftovers',
    title: 'Revive Your Leftovers: Quick, Nutritious Meals with Beef and Lamb',
    excerpt: 'Whether it\'s roast lamb, grilled steak, or leftover beef mince, turning last night\'s dinner into a fresh, flavoursome meal is easier than you think.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=250&fit=crop',
    category: 'family-everyday',
    readTime: '4 min'
  },
  {
    id: 'nutrition-curry',
    title: 'Putting More Nutrition into Your Curry',
    excerpt: 'Here\'s how to get the most out of every bite while showcasing the naturally rich taste and nutrition of New Zealand beef and lamb.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=250&fit=crop',
    category: 'family-everyday',
    readTime: '5 min'
  },
  {
    id: 'winter-soups',
    title: 'Winter Soups for the Soul',
    excerpt: 'There\'s nothing quite like a hearty bowl of soup to warm you up during winter. Building a nourishing, high-protein soup is simple with tender cuts of New Zealand beef or lamb.',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=250&fit=crop',
    category: 'family-everyday',
    readTime: '7 min'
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

export default function Nutrition() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedSubCategory, setSelectedSubCategory] = useState(null)
  
  let filteredArticles = selectedCategory === 'all' 
    ? NUTRITION_ARTICLES 
    : NUTRITION_ARTICLES.filter(article => article.category === selectedCategory)
  
  // Apply subcategory filter if selected
  if (selectedSubCategory) {
    filteredArticles = filteredArticles.filter(article => article.subCategory === selectedSubCategory)
  }

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Nutrition' }]} />

      {/* Hero Section */}
      <section className="hero-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='none'/%3E%3Ccircle cx='30' cy='30' r='1.5' fill='%23fff'/%3E%3C/svg%3E")`,
        }} />
        
        <div className="max-w-6xl mx-auto px-4 py-20 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Comprehensive Nutrition<br />Education Library
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              From essential nutrients to family-friendly meals, discover expert insights and practical guidance for eating well with quality beef and lamb
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-start gap-4 mb-8">
          <Filter className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
          <div className="flex overflow-x-auto gap-2 pb-2 md:flex-wrap md:overflow-visible md:pb-0 -mr-4 pr-4 md:mr-0 md:pr-0">
            {NUTRITION_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id)
                  setSelectedSubCategory(null) // Reset subcategory when main category changes
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 flex-shrink-0 ${
                  selectedCategory === category.id 
                    ? 'bg-[var(--brand-700)] text-white shadow-md' 
                    : 'bg-white border border-[var(--cream-400)] hover:border-[var(--brand-700)] hover:text-[var(--brand-700)]'
                }`}
                style={{ color: selectedCategory === category.id ? 'white' : 'var(--text-primary)' }}
              >
                {category.label}
                <span className="ml-2 opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Subcategory filters for Essential Nutrients */}
        {selectedCategory === 'essential-nutrients' && (
          <div className="flex items-start gap-2 mb-8 md:pl-9">
            <div className="text-sm font-medium mr-3 mt-1 flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
              Narrow by:
            </div>
            <div className="flex overflow-x-auto gap-2 pb-2 md:flex-wrap md:overflow-visible md:pb-0 -mr-4 pr-4 md:mr-0 md:pr-0">
              {NUTRITION_CATEGORIES.find(cat => cat.id === 'essential-nutrients')?.subCategories?.map((subCat) => (
                <button
                  key={subCat.id}
                  onClick={() => setSelectedSubCategory(selectedSubCategory === subCat.id ? null : subCat.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 flex-shrink-0 ${
                    selectedSubCategory === subCat.id
                      ? 'bg-red-600 text-white' 
                      : 'bg-red-50 text-red-700 hover:bg-red-100'
                  }`}
                >
                  {subCat.label}
                  <span className="ml-1 opacity-70">({subCat.count})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedCategory !== 'all' && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-xl border shadow-sm p-6 mb-8" 
            style={{ borderColor: 'var(--cream-400)' }}
          >
            {(() => {
              const categoryData = NUTRITION_CATEGORIES.find(cat => cat.id === selectedCategory)?.detailedContent;
              if (!categoryData) return null;
              
              return (
                <div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                    {categoryData.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
                    {categoryData.intro}
                  </p>
                  
                  {/* Essential Nutrients specific content */}
                  {selectedCategory === 'essential-nutrients' && (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      {categoryData.keyNutrients.map((nutrient, index) => (
                        <div key={index} className="border rounded-lg p-4" style={{ borderColor: 'var(--cream-300)' }}>
                          <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--brand-700)' }}>
                            {nutrient.name}
                          </h4>
                          <p className="text-xs mb-2" style={{ color: 'var(--text-body)' }}>
                            {nutrient.benefit}
                          </p>
                          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            <div className="font-medium mb-1">{nutrient.amount}</div>
                            <div>{nutrient.why}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Healthy Eating specific content */}
                  {selectedCategory === 'healthy-eating' && (
                    <div className="space-y-4 mb-6">
                      {categoryData.keyPrinciples.map((principle, index) => (
                        <div key={index} className="border-l-4 pl-4" style={{ borderColor: 'var(--brand-700)' }}>
                          <h4 className="font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>
                            {principle.principle}
                          </h4>
                          <p className="text-xs mb-1" style={{ color: 'var(--text-body)' }}>
                            {principle.details}
                          </p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            {principle.benefit}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {/* Active Lifestyle specific content */}
                  {selectedCategory === 'active-lifestyle' && (
                    <div>
                      <div className="grid md:grid-cols-3 gap-4 mb-6">
                        {categoryData.performanceSupport.map((support, index) => (
                          <div key={index} className="text-center p-4 rounded-lg" style={{ background: 'var(--cream-100)' }}>
                            <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--brand-700)' }}>
                              {support.timing}
                            </h4>
                            <p className="text-xs font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                              {support.focus}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-body)' }}>
                              {support.howBeefLambHelps}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                        {categoryData.keyBenefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs">
                            <div className="w-1.5 h-1.5 rounded-full bg-[var(--brand-700)] flex-shrink-0"></div>
                            <span style={{ color: 'var(--text-body)' }}>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {/* Family & Everyday specific content */}
                  {selectedCategory === 'family-everyday' && (
                    <div>
                      <div className="grid md:grid-cols-2 gap-4 mb-6">
                        {categoryData.familyBenefits.map((group, index) => (
                          <div key={index} className="border rounded-lg p-4" style={{ borderColor: 'var(--cream-300)' }}>
                            <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--brand-700)' }}>
                              {group.ageGroup}
                            </h4>
                            <p className="text-xs mb-2" style={{ color: 'var(--text-body)' }}>
                              <strong>Needs:</strong> {group.needs}
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                              <strong>Solution:</strong> {group.solution}
                            </p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm mb-3" style={{ color: 'var(--text-primary)' }}>
                          Practical Tips:
                        </h4>
                        <div className="grid md:grid-cols-2 gap-2">
                          {categoryData.practicalTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-2 text-xs">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0 mt-1.5"></div>
                              <span style={{ color: 'var(--text-body)' }}>{tip}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Tip section for all categories */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <div className="icon-container icon-container-sm bg-blue-100 flex-shrink-0">
                        <Target className="w-3 h-3 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm mb-1 text-blue-900">Pro Tip</h4>
                        <p className="text-xs text-blue-800">{categoryData.tip}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}
      </section>

      {/* Articles Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={stagger}
          key={selectedCategory}
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, index) => (
              <motion.article
                key={article.id}
                variants={fadeUp}
                className="bg-white rounded-xl shadow-sm border hover:shadow-lg transition-all duration-300 cursor-pointer group overflow-hidden"
                style={{ borderColor: 'var(--cream-400)' }}
              >
                <Link to={article.link || '/learn'}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium px-2 py-1 rounded-full" 
                            style={{ 
                              background: 'var(--cream-200)', 
                              color: 'var(--text-muted)' 
                            }}>
                        {NUTRITION_CATEGORIES.find(cat => cat.id === article.category)?.label || 'Nutrition'}
                      </span>
                      <span className="text-xs flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                        <Clock className="w-3 h-3" />
                        {article.readTime}
                      </span>
                      {article.trending && (
                        <span className="text-xs font-medium px-2 py-1 rounded-full bg-orange-50 text-orange-600 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          Trending
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-lg font-bold leading-tight mb-3 group-hover:text-[var(--brand-700)] transition-colors" 
                        style={{ color: 'var(--text-primary)' }}>
                      {article.title}
                    </h3>
                    
                    <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-body)' }}>
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="brand-link text-sm font-medium">Read article</span>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-sm" style={{ color: 'var(--brand-700)' }}>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </motion.div>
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
                Want personalised nutrition advice?
              </h2>
              <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
                Discover more educational content about the nutritional benefits of New Zealand beef and lamb
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/learn" className="brand-button brand-button-primary px-8 py-3 rounded-lg font-medium">
                Explore Learn Section
              </Link>
              <button className="brand-button px-8 py-3 rounded-lg font-medium">
                Download Nutrition Guide
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}