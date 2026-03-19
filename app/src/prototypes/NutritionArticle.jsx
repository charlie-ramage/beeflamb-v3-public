import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, Clock, User, Share2, Bookmark, Heart,
  Shield, Zap, TrendingUp, ChefHat
} from 'lucide-react'
import Header from '../components/Header'
import Breadcrumb from '../components/Breadcrumb'

const EMBEDDED_RECIPES = [
  {
    id: 1,
    title: 'Iron-Rich Beef and Spinach Curry',
    description: 'A warming curry packed with iron from both beef and spinach, perfect for boosting energy levels.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
    time: '35 min',
    serves: '4',
    ironContent: '4.2mg per serve',
    difficulty: 'Easy'
  },
  {
    id: 2,
    title: 'Beef and Lentil Power Bowl',
    description: 'Double the iron power with this hearty bowl combining lean beef and iron-rich lentils.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
    time: '25 min',
    serves: '2',
    ironContent: '5.8mg per serve',
    difficulty: 'Easy'
  },
  {
    id: 3,
    title: 'Classic Lamb and Rosemary Roast',
    description: 'Traditional roast lamb with herbs, providing excellent bioavailable iron for the whole family.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    time: '90 min',
    serves: '6',
    ironContent: '3.5mg per serve',
    difficulty: 'Medium'
  }
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
}

function RecipeCard({ recipe }) {
  return (
    <motion.div 
      variants={fadeUp}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 my-8"
    >
      <div className="md:flex">
        <div className="md:w-2/5">
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-64 md:h-full object-cover"
          />
        </div>
        <div className="md:w-3/5 p-6">
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
              {recipe.title}
            </h3>
            <button className="p-2 rounded-full hover:bg-gray-50 transition-colors">
              <Bookmark className="w-5 h-5" style={{ color: 'var(--text-muted)' }} />
            </button>
          </div>
          
          <p className="text-sm mb-4 leading-relaxed" style={{ color: 'var(--text-body)' }}>
            {recipe.description}
          </p>
          
          <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {recipe.time}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              Serves {recipe.serves}
            </span>
            <span className="flex items-center gap-1">
              <ChefHat className="w-4 h-4" />
              {recipe.difficulty}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600">
                <Shield className="w-3 h-3" />
                {recipe.ironContent} iron
              </span>
            </div>
            <Link 
              to={`/recipe/${recipe.id}`}
              className="brand-button brand-button-primary px-4 py-2 rounded-lg font-medium text-sm"
            >
              View Recipe
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function NutritionArticle() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--cream-200)' }}>
      <Header />
      <Breadcrumb items={[
        { label: 'Home', to: '/' }, 
        { label: 'Learn', to: '/learn' },
        { label: 'Supercharged Iron' }
      ]} />

      {/* Article Header */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <Link to="/learn" className="inline-flex items-center gap-2 text-sm mb-8 hover:text-[var(--brand-700)] transition-colors" style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft className="w-4 h-4" />
            Back to Learn
          </Link>
          
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
              Supercharged Iron: Fun and Flavourful Recipes for Every Day
            </h1>
            
            <p className="text-xl leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
              Discover delicious ways to boost your iron intake with these nutritious beef and lamb recipes that make healthy eating enjoyable for the whole family.
            </p>
            
            <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                8 min read
              </span>
              <span>March 17, 2026</span>
              <button className="flex items-center gap-2 hover:text-[var(--brand-700)] transition-colors">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Article Content */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
        >
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <motion.div variants={fadeUp}>
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Why Iron Matters for Your Health
              </h2>
              
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
                Iron is an essential mineral that plays a crucial role in transporting oxygen throughout your body. Without adequate iron, you might experience fatigue, weakness, and difficulty concentrating. The good news? New Zealand beef and lamb are excellent sources of heme iron – the type of iron your body absorbs most efficiently.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 rounded-lg" style={{ background: 'var(--cream-50)' }}>
                  <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Better Absorption</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Heme iron from meat is absorbed 2-3x more efficiently than plant-based iron
                  </p>
                </div>
                
                <div className="text-center p-4 rounded-lg" style={{ background: 'var(--cream-50)' }}>
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                    <Zap className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>More Energy</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Adequate iron helps prevent fatigue and supports healthy energy levels
                  </p>
                </div>
                
                <div className="text-center p-4 rounded-lg" style={{ background: 'var(--cream-50)' }}>
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
                    <Heart className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Healthy Blood</h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    Iron is essential for healthy red blood cell production
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* First Recipe */}
          <RecipeCard recipe={EMBEDDED_RECIPES[0]} />

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <motion.div variants={fadeUp}>
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                How Much Iron Do You Need?
              </h2>
              
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
                Iron requirements vary by age and gender. Adult men need about 8mg per day, while women of reproductive age need 18mg daily due to monthly iron losses. During pregnancy, requirements increase to 27mg per day to support both mother and baby.
              </p>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <h3 className="font-bold text-orange-800 mb-2">💡 Iron Absorption Tip</h3>
                <p className="text-sm text-orange-700">
                  Pair your iron-rich meals with vitamin C sources like citrus fruits, tomatoes, or bell peppers to enhance absorption. Avoid tea and coffee with meals as they can reduce iron absorption.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Second Recipe */}
          <RecipeCard recipe={EMBEDDED_RECIPES[1]} />

          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <motion.div variants={fadeUp}>
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Making Iron-Rich Meals Family-Friendly
              </h2>
              
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
                Getting kids to eat iron-rich foods doesn't have to be a battle. Try hiding finely chopped beef or lamb in familiar favourites like pasta sauces, burgers, or meatballs. The key is making nutritious food taste amazing – and these recipes do exactly that.
              </p>
              
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand-700)] mt-2 flex-shrink-0"></span>
                  <span style={{ color: 'var(--text-body)' }}>
                    <strong>Start small:</strong> Add small amounts of minced beef or lamb to familiar dishes
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand-700)] mt-2 flex-shrink-0"></span>
                  <span style={{ color: 'var(--text-body)' }}>
                    <strong>Make it fun:</strong> Let kids help with cooking and give dishes exciting names
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-[var(--brand-700)] mt-2 flex-shrink-0"></span>
                  <span style={{ color: 'var(--text-body)' }}>
                    <strong>Focus on flavour:</strong> Use herbs and spices kids enjoy, like mild curry or Italian herbs
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Third Recipe */}
          <RecipeCard recipe={EMBEDDED_RECIPES[2]} />

          {/* Closing Section */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <motion.div variants={fadeUp}>
              <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Your Iron-Rich Journey Starts Here
              </h2>
              
              <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--text-body)' }}>
                Incorporating more iron-rich foods into your diet doesn't mean sacrificing flavour or family appeal. These recipes prove that nutritious eating can be delicious, satisfying, and enjoyable for everyone at the table.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/nutrition" 
                  className="brand-button brand-button-primary px-6 py-3 rounded-lg font-medium text-center"
                >
                  Explore More Nutrition Recipes
                </Link>
                <button className="brand-button px-6 py-3 rounded-lg font-medium">
                  Download Iron Guide PDF
                </button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}