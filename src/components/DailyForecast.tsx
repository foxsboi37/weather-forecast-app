
import type { WeatherResponse } from '../services/weatherApi'
import { WeatherIcon } from './WeatherIcon'

interface DailyForecastProps {
  daily: WeatherResponse['daily']
  unit: 'fahrenheit' | 'celsius'
}

export function DailyForecast({ daily, unit }: DailyForecastProps) {
  const temperatureUnit = unit === 'fahrenheit' ? '°F' : '°C'

  return (
    <section className="glass-panel p-6 sm:p-7">
      <div className="mb-6">
        <p className="section-label">Plan ahead</p>
        <h2 className="mt-2 text-xl font-bold text-white">
          7-Day Forecast
        </h2>
      </div>

      <div className="divide-y divide-slate-700/50">
        {daily.time.map((date, index) => (
          <div
            key={date}
            className="flex items-center justify-between gap-3 rounded-xl px-3 py-4 transition hover:bg-white/[0.025] sm:px-4"
          >
            <p className="w-20 font-semibold text-slate-200">
              {index === 0
                ? 'Today'
                : new Date(`${date}T12:00:00`).toLocaleDateString(
                    'en-US',
                    { weekday: 'short' }
                  )}
            </p>

            <div className="flex flex-1 items-center gap-3">
              <WeatherIcon
                code={daily.weather_code[index]}
                size={28}
                className="shrink-0 text-blue-300"
              />

              <span className="hidden text-sm text-slate-400 sm:inline">
                {Math.round(daily.precipitation_probability_max[index])}% rain
              </span>
            </div>

            <div className="flex w-28 items-center justify-end gap-4 text-sm">
              <span className="font-bold text-white">
                {Math.round(daily.temperature_2m_max[index])}{temperatureUnit}
              </span>

              <span className="text-slate-500">
                {Math.round(daily.temperature_2m_min[index])}{temperatureUnit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
