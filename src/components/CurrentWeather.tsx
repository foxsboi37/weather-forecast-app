
import type { WeatherResponse } from '../services/weatherApi'
import type { WeatherLocation } from '../types/weather'
import { WeatherIcon } from './WeatherIcon'

interface CurrentWeatherProps {
  weather: WeatherResponse['current']
  location: WeatherLocation
  unit: 'fahrenheit' | 'celsius'
}

export function CurrentWeather({
  weather,
  location,
  unit,
}: CurrentWeatherProps) {
  const temperatureUnit = unit === 'fahrenheit' ? '°F' : '°C'

  return (
    <section className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#172d50] via-[#15213d] to-[#251b46] p-7 shadow-2xl shadow-blue-950/20 sm:p-10">
      <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-violet-500/15 blur-[90px]" />

      <div className="relative">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <p className="section-label text-blue-200/70">
              Current weather
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {location.name}
            </h2>

            <p className="mt-2 text-sm text-blue-100/70">
              {[location.admin1, location.country].filter(Boolean).join(', ')}
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-inner backdrop-blur-md">
            <WeatherIcon
              code={weather.weather_code}
              isDay={weather.is_day === 1}
              size={76}
              className="text-amber-300 drop-shadow-[0_0_18px_rgba(253,224,71,0.35)]"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-8 sm:gap-12">
          <div>
            <p className="text-7xl font-light tracking-tighter text-white sm:text-8xl">
              {Math.round(weather.temperature_2m)}
              <span className="text-5xl text-blue-200/80 sm:text-6xl">
                {temperatureUnit}
              </span>
            </p>

            <p className="mt-3 text-sm text-blue-100/70">
              Feels like {Math.round(weather.apparent_temperature)}{temperatureUnit}
            </p>
          </div>

          <div className="border-l border-white/15 pl-7">
            <p className="text-xl font-semibold text-white sm:text-2xl">
              {getWeatherDescription(weather.weather_code)}
            </p>

            <p className="mt-2 text-sm text-blue-100/70">
              {weather.is_day === 1 ? 'Daytime' : 'Nighttime'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function getWeatherDescription(code: number): string {
  if (code === 0) return 'Clear sky'
  if ([1, 2].includes(code)) return 'Partly cloudy'
  if (code === 3) return 'Overcast'
  if ([45, 48].includes(code)) return 'Fog'
  if ([51, 53, 55].includes(code)) return 'Drizzle'
  if ([56, 57].includes(code)) return 'Freezing drizzle'
  if ([61, 63, 65].includes(code)) return 'Rain'
  if ([66, 67].includes(code)) return 'Freezing rain'
  if ([71, 73, 75, 77].includes(code)) return 'Snow'
  if ([80, 81, 82].includes(code)) return 'Rain showers'
  if ([85, 86].includes(code)) return 'Snow showers'
  if ([95, 96, 99].includes(code)) return 'Thunderstorm'
  return 'Unknown conditions'
}
