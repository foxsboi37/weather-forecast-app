
import { CloudSun, MapPin, Sparkles } from 'lucide-react'

interface HeaderProps {
  onUseLocation: () => void
  locationLoading?: boolean
}

export function Header({
  onUseLocation,
  locationLoading = false,
}: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 shadow-lg shadow-blue-900/30">
          <CloudSun size={32} className="text-white" />
          <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0b1120] bg-emerald-400" />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Weather<span className="gradient-text">Now</span>
            </h1>
            <Sparkles size={16} className="text-violet-400" />
          </div>

          <p className="mt-1 text-sm tracking-wide text-slate-400">
            Your personal weather dashboard
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onUseLocation}
        disabled={locationLoading}
        className="gradient-button flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:cursor-not-allowed"
      >
        <MapPin size={18} />
        {locationLoading ? 'Finding location...' : 'Use My Location'}
      </button>
    </header>
  )
}
