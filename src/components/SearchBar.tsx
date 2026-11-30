
import { useState } from 'react'
import { LoaderCircle, MapPin, Search } from 'lucide-react'
import { searchCities } from '../services/geocodingApi'
import type { GeocodingResult } from '../types/geocoding'

interface SearchBarProps {
  onSelectCity: (city: GeocodingResult) => void
}

export function SearchBar({ onSelectCity }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<GeocodingResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (query.trim().length < 2) {
      setError('Enter at least two characters.')
      setResults([])
      return
    }

    setLoading(true)
    setError(null)
    setResults([])

    try {
      const cities = await searchCities(query)
      setResults(cities)

      if (cities.length === 0) {
        setError('No matching cities found. Try another search.')
      }
    } catch (err) {
      console.error('City search error:', err)

      setError(
        err instanceof Error
          ? `City search failed: ${err.message}`
          : 'Unable to search for cities. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleSelect(city: GeocodingResult) {
    onSelectCity(city)
    setQuery('')
    setResults([])
    setError(null)
  }

  return (
    <section className="relative">
      <form
        onSubmit={handleSearch}
        className="flex gap-2 rounded-2xl border border-slate-700/70 bg-[#111b2e]/90 p-2 shadow-xl shadow-black/10 backdrop-blur-xl transition focus-within:border-blue-500/60 focus-within:shadow-blue-900/10"
      >
        <div className="flex flex-1 items-center gap-3 px-3">
          <Search size={21} className="shrink-0 text-blue-400" />

          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for a city..."
            className="w-full bg-transparent py-3 text-slate-100 outline-none placeholder:text-slate-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="gradient-button flex items-center gap-2 rounded-xl px-5 py-3 font-semibold disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Search size={18} />
          )}
          <span>Search</span>
        </button>
      </form>

      {error && (
        <p className="mt-3 text-sm text-red-400">{error}</p>
      )}

      {results.length > 0 && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-700 bg-[#111b2e] shadow-2xl shadow-black/40">
          <div className="border-b border-slate-700/70 px-4 py-3">
            <p className="section-label">Search results</p>
          </div>

          {results.map((city) => (
            <button
              key={city.id}
              type="button"
              onClick={() => handleSelect(city)}
              className="flex w-full items-center gap-3 border-b border-slate-700/40 px-4 py-4 text-left transition last:border-0 hover:bg-blue-500/10"
            >
              <div className="rounded-xl bg-blue-500/10 p-2.5 text-blue-400">
                <MapPin size={18} />
              </div>

              <span>
                <span className="block font-semibold text-slate-100">
                  {city.name}
                </span>
                <span className="text-sm text-slate-400">
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
