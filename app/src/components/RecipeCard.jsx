import { useState } from 'react'
import { Clock } from 'lucide-react'

/**
 * Normalise time display — handles both string ("5 hrs 30") and numeric ("330") formats.
 */
function formatTime(value) {
  if (value == null) return ''
  // If already a human-readable string (contains "hr", "min", "hrs")
  if (typeof value === 'string' && /[a-z]/i.test(value)) return value
  const m = parseInt(value, 10)
  if (isNaN(m)) return String(value)
  if (m >= 60) {
    const hrs = Math.floor(m / 60)
    const remaining = m % 60
    return remaining > 0
      ? `${hrs} hr${hrs > 1 ? 's' : ''} ${remaining} mins`
      : `${hrs} hr${hrs > 1 ? 's' : ''}`
  }
  return `${m} mins`
}

/**
 * Shared RecipeCard — used across Homepage, DecisionFlow, GoalNav, CutExplorer.
 *
 * Props:
 *   recipe.title       — Recipe name
 *   recipe.image       — Image URL
 *   recipe.prep        — Prep time (string or minutes number)
 *   recipe.cook        — Cook time (string or minutes number)
 *   recipe.time        — Total time (alternative to prep/cook)
 *   recipe.difficulty   — "Easy" | "Medium" | "Hard" (optional)
 */
export default function RecipeCard({ recipe }) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const timeDisplay = recipe.prep && recipe.cook
    ? `Prep: ${formatTime(recipe.prep)} | Cook: ${formatTime(recipe.cook)}`
    : recipe.time
      ? `Total: ${formatTime(recipe.time)}`
      : ''

  return (
    <div className="recipe-card group" role="article" aria-label={recipe.title}>
      <div className="aspect-[4/3] overflow-hidden relative">
        {!imageLoaded && <div className="skeleton absolute inset-0" />}
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
      <div className="p-4">
        {timeDisplay && (
          <div
            className="flex items-center gap-1.5 text-xs mb-2 font-medium tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {timeDisplay}
          </div>
        )}
        <h4
          className="font-semibold leading-tight group-hover:text-[var(--brand-700)] transition-colors duration-200"
          style={{ color: 'var(--text-primary)' }}
        >
          {recipe.title}
        </h4>
        {recipe.difficulty && (
          <span
            className={`mt-3 inline-block ${
              recipe.difficulty === 'Easy'
                ? 'badge-easy'
                : recipe.difficulty === 'Medium'
                  ? 'badge-medium'
                  : recipe.difficulty === 'Hard'
                    ? 'badge-hard'
                    : ''
            }`}
          >
            {recipe.difficulty}
          </span>
        )}
      </div>
    </div>
  )
}

/**
 * FeaturedRecipeCard — large hero-style card with image overlay text.
 */
export function FeaturedRecipeCard({ recipe }) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div className="featured-card group" role="article" aria-label={recipe.title}>
      <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden">
        {!imageLoaded && <div className="skeleton absolute inset-0" />}
        <img
          src={recipe.imageLg || recipe.image}
          alt={recipe.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 image-overlay-bottom" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex items-center gap-2 text-white/70 text-sm font-medium mb-2">
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>
              {recipe.prep && recipe.cook
                ? `Prep: ${formatTime(recipe.prep)} | Cook: ${formatTime(recipe.cook)}`
                : recipe.time
                  ? formatTime(recipe.time)
                  : ''}
            </span>
          </div>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
            {recipe.title}
          </h3>
        </div>
      </div>
    </div>
  )
}
