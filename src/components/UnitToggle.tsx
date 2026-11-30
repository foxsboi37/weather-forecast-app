
interface UnitToggleProps {
  unit: 'fahrenheit' | 'celsius'
  onChange: (unit: 'fahrenheit' | 'celsius') => void
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <div className="flex items-center gap-1 rounded-xl border border-slate-700/70 bg-[#111b2e] p-1.5 shadow-lg">
      <button
        type="button"
        onClick={() => onChange('fahrenheit')}
        aria-pressed={unit === 'fahrenheit'}
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 ${
          unit === 'fahrenheit'
            ? 'gradient-button'
            : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
        }`}
      >
        °F
      </button>

      <button
        type="button"
        onClick={() => onChange('celsius')}
        aria-pressed={unit === 'celsius'}
        className={`rounded-lg px-4 py-2 text-sm font-semibold transition duration-200 ${
          unit === 'celsius'
            ? 'gradient-button'
            : 'text-slate-400 hover:bg-slate-700/50 hover:text-white'
        }`}
      >
        °C
      </button>
    </div>
  )
}
