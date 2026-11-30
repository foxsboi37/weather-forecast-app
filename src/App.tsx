
import { useEffect, useState } from 'react'
import { Cloud, LoaderCircle } from 'lucide-react'

import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { CurrentWeather } from './components/CurrentWeather'
import { HourlyForecast } from './components/HourlyForecast'
import { DailyForecast } from './components/DailyForecast'
import { WeatherDetails } from './components/WeatherDetails'
import { UnitToggle } from './components/UnitToggle'

import { useWeather } from './hooks/useWeather'
import { useGeolocation } from './hooks/useGeolocation'

import type {
  TemperatureUnit,
  WeatherLocation,
} from './types/weather'

import type { GeocodingResult } from './types/geocoding'

function App() {
  const [location, setLocation] = useState<WeatherLocation | null>(null)
  const [unit, setUnit] = useState<TemperatureUnit>('fahrenheit')

  const {
    coordinates,
    loading: locationLoading,
    error: locationError,
    getCurrentLocation,
  } = useGeolocation()

  useEffect(() => {
    if (coordinates) {
      setLocation({
        name: 'Your Location',
        country: 'Local Forecast',
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      })
    }
  }, [coordinates])

  const {
    weather,
    loading: weatherLoading,
    error: weatherError,
  } = useWeather(
    location?.latitude ?? null,
    location?.longitude ?? null,
    unit
  )

  function handleSelectCity(city: GeocodingResult) {
    setLocation({
      name: city.name,
      country: city.country,
      admin1: city.admin1,
      latitude: city.latitude,
      longitude: city.longitude,
      timezone: city.timezone,
    })
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl space-y-9">
        <Header
          onUseLocation={getCurrentLocation}
          locationLoading={locationLoading}
        />

        <SearchBar onSelectCity={handleSelectCity} />

        {locationError && (
          <p className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-300">
            Location error: {locationError}
          </p>
        )}

        {weatherError && (
          <p className="rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-300">
            Weather error: {weatherError}
          </p>
        )}

        {weatherLoading && (
          <div className="flex items-center justify-center gap-3 py-16 text-blue-400">
            <LoaderCircle size={28} className="animate-spin" />
            <p className="font-medium">Loading weather forecast...</p>
          </div>
        )}

        {!location && !weatherLoading && (
          <section className="glass-panel soft-glow px-6 py-20 text-center">
            <Cloud size={56} className="mx-auto text-blue-400" />
            <h2 className="gradient-text mt-5 text-3xl font-bold">
              Welcome to WeatherNow
            </h2>
            <p className="mx-auto mt-3 max-w-md leading-7 text-slate-400">
              Search for a city or use your current location to see
              current weather conditions and a seven-day forecast.
            </p>
          </section>
        )}

        {weather && location && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="section-label">
                Weather forecast
              </p>
              <UnitToggle unit={unit} onChange={setUnit} />
            </div>

            <CurrentWeather
              weather={weather.current}
              location={location}
              unit={unit}
            />

            <HourlyForecast
              hourly={weather.hourly}
              currentTime={weather.current.time}
              unit={unit}
            />

            <DailyForecast
              daily={weather.daily}
              unit={unit}
            />

            <WeatherDetails
              current={weather.current}
              daily={weather.daily}
            />
          </>
        )}

        <footer className="border-t border-slate-700/50 pt-7 text-center text-xs text-slate-500">
          Weather data provided by{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-blue-400 transition hover:text-violet-300 hover:underline"
          >
            Open-Meteo
          </a>
        </footer>
      </div>
    </main>
  )
}

export default App
