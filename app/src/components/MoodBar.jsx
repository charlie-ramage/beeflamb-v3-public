import { MOODS, MoodIcon, getMoodColor, getMoodBg } from './Header'

/**
 * MoodBar — persistent horizontal scrollable pill strip for mobile.
 * Renders below the header on pages that use mood filtering.
 *
 * Props:
 *   currentMood   — active mood id
 *   onMoodChange  — callback(moodId)
 *   visible       — whether to render at all
 */
export default function MoodBar({ currentMood, onMoodChange, visible = true }) {
  if (!visible || !onMoodChange) return null

  return (
    <div
      className="sticky top-[57px] z-40 bg-white border-b md:hidden"
      style={{ borderColor: 'var(--cream-400)' }}
      role="toolbar"
      aria-label="Mood filter"
    >
      <div className="px-4 py-3">
        <p
          className="text-xs font-medium mb-2"
          style={{ color: 'var(--text-muted)' }}
          id="mood-bar-label"
        >
          What are you in the mood for?
        </p>
        <div
          className="flex gap-2 overflow-x-auto hide-scrollbar"
          role="radiogroup"
          aria-labelledby="mood-bar-label"
        >
          {MOODS.map(m => {
            const isActive = m.id === currentMood
            return (
              <button
                key={m.id}
                onClick={() => onMoodChange(m.id)}
                role="radio"
                aria-checked={isActive}
                className={`pill flex items-center gap-2 ${
                  isActive ? 'pill-active' : 'pill-default'
                }`}
              >
                <MoodIcon moodId={m.id} className="w-4 h-4" />
                <span>{m.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
