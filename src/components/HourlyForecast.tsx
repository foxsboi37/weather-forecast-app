
import type { WeatherResponse } from '../services/weatherApi'
import { WeatherIcon } from './WeatherIcon'

interface HourlyForecastProps {
  hourly: WeatherResponse['hourly']
  currentTime: string
  unit: 'fahrenheit' | 'celsius'
}

export function HourlyForecast({
  hourly,
  currentTime,
  unit,
}: HourlyForecastProps) {
  const temperatureUnit = unit === 'fahrenheit' ? '°F' : '°C'

  const currentHour = currentTime.slice(0, 13)
  const foundIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) >= currentHour
  )
  const startIndex = foundIndex >= 0 ? foundIndex : 0

  const forecast = hourly.time.slice(startIndex, startIndex + 24)

  return (
    <section className="glass-panel p-6 sm:p-7">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="section-label">Next 24 hours</p>
          <h2 className="mt-2 text-xl font-bold text-white">
            Hourly Forecast
          </h2>
        </div>

        <div className="rounded-xl bg-blue-500/10 px-3 py-2 text-xs font-semibold text-blue-300">
          24 hours
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-3">
        {forecast.map((time, offset) => {
          const index = startIndex + offset

          return (
            <div
              key={time}
              className={`flex min-w-[88px] flex-col items-center gap-4 rounded-2xl border px-4 py-5 transition duration-200 hover:-translate-y-1 ${
                offset === 0
                  ? 'border-blue-400/30 bg-blue-500/10'
                  : 'border-slate-700/60 bg-slate-800/30 hover:border-blue-400/30 hover:bg-blue-500/5'
              }`}
            >
              <p className={`text-sm font-medium ${
                offset === 0 ? 'text-blue-300' : 'text-slate-400'
              }`}>
                {offset === 0
                  ? 'Now'
                  : new Date(time).toLocaleTimeString('en-US', {
                      hour: 'numeric',
                    })}
              </p>

              <WeatherIcon
                code={hourly.weather_code[index]}
                size={30}
                className="text-blue-300"
              />

              <p className="text-lg font-bold text-white">
                {Math.round(hourly.temperature_2m[index])}{temperatureUnit}
              </p>

              <p className="text-xs font-medium text-blue-300">
                {Math.round(hourly.precipitation_probability[index])}% rain
              </p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
