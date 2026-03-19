import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Star, ExternalLink, Filter } from 'lucide-react'
import PageTransition from '../components/PageTransition'

const CONTRIBUTORS = [
  {
    id: 1,
    name: 'Sarah Mitchell',
    type: 'chef',
    title: 'Head Chef at The Grange',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    recipes: 23,
    featured: true,
    bio: 'Award-winning chef specializing in modern New Zealand cuisine with a focus on premium beef and lamb.',
  },
  {
    id: 2,
    name: 'Mike Thompson',
    type: 'chef',
    title: 'BBQ Specialist',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    recipes: 18,
    featured: true,
    bio: 'Master of the grill with 15 years experience creating perfect BBQ recipes for Kiwi families.',
  },
  {
    id: 3,
    name: 'Kiwi Mushrooms',
    type: 'brand',
    title: 'Premium Mushroom Producer',
    avatar: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=150&h=150&fit=crop',
    recipes: 12,
    featured: false,
    bio: 'New Zealand\'s leading mushroom grower, providing fresh ingredients and recipe inspiration.',
  },
  {
    id: 4,
    name: 'Emma Clarke',
    type: 'chef',
    title: 'Family Food Expert',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    recipes: 31,
    featured: true,
    bio: 'Mother of three and passionate cook, creating easy family meals that kids actually eat.',
  },
  {
    id: 5,
    name: 'Beef & Lamb NZ',
    type: 'brand',
    title: 'Industry Body',
    avatar: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=150&h=150&fit=crop',
    recipes: 156,
    featured: false,
    bio: 'Representing New Zealand\'s premium beef and lamb producers with authentic recipes and cooking tips.',
  },
  {
    id: 6,
    name: 'David Kim',
    type: 'chef',
    title: 'Asian Fusion Specialist',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    recipes: 15,
    featured: false,
    bio: 'Bringing Asian flavors to New Zealand beef and lamb with innovative fusion techniques.',
  },
]

const FILTERS = [
  { id: 'all', label: 'All Contributors' },
  { id: 'chef', label: 'Featured Chefs' },
  { id: 'brand', label: 'Brand Partners' },
]

function ContributorCard({ contributor }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group"
    >
      <div className="p-6">
        <div className="flex items-start gap-4">
          <div className="relative">
            <img
              src={contributor.avatar}
              alt={contributor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            {contributor.featured && (
              <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                <Star className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-lg group-hover:text-red-800 transition-colors">
              {contributor.name}
            </h3>
            <p className="text-red-600 font-medium text-sm">{contributor.title}</p>
            <p className="text-gray-600 text-sm mt-1">{contributor.recipes} recipes</p>
          </div>
          <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
        </div>
        
        <p className="text-gray-700 text-sm mt-4 leading-relaxed">
          {contributor.bio}
        </p>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button className="w-full bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-800 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
            View Recipes
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Contributors() {
  const [filter, setFilter] = useState('all')

  const filteredContributors = CONTRIBUTORS.filter(contributor => {
    if (filter === 'all') return true
    return contributor.type === filter
  })

  return (
    <PageTransition>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-white border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <User className="w-4 h-4" />
                Contributors
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Meet Our Contributors
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                From award-winning chefs to trusted brand partners, discover the experts behind 
                our delicious recipes and cooking inspiration.
              </p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-start gap-4 mb-8">
            <Filter className="w-5 h-5 text-gray-600 mt-1 flex-shrink-0" />
            <div className="flex overflow-x-auto gap-2 pb-2 md:flex-wrap md:overflow-visible md:pb-0 -mr-4 pr-4 md:mr-0 md:pr-0">
              {FILTERS.map(filterItem => (
                <button
                  key={filterItem.id}
                  onClick={() => setFilter(filterItem.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex-shrink-0 ${
                    filter === filterItem.id
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 hover:bg-red-50 border border-gray-200'
                  }`}
                >
                  {filterItem.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contributors Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredContributors.map(contributor => (
              <ContributorCard key={contributor.id} contributor={contributor} />
            ))}
          </motion.div>

          {/* Call to Action */}
          <div className="mt-16 bg-white rounded-2xl border border-gray-100 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Interested in Contributing?
            </h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Join our community of food experts and share your passion for New Zealand beef and lamb. 
              Get your own hosted page on recipes.co.nz and reach thousands of home cooks.
            </p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition-colors">
              Become a Contributor
            </button>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}