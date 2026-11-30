
import {
  Droplets,
  Sunrise,
  Sunset,
  Wind,
  Gauge,
  CloudRain,
  Sun,
} from 'lucide-react'
import type { WeatherResponse } from '../services/weatherApi'

interface WeatherDetailsProps {
  current: WeatherResponse['current']
  daily: WeatherResponse['daily']
}

export function WeatherDetails({
  current,
  daily,
}: WeatherDetailsProps) {
  const today = 0

  const details = [
    {
      label: 'Humidity',
      value: `${current.relative_humidity_2m}%`,
      icon: Droplets,
    },
    {
      label: 'Wind Speed',
      value: `${Math.round(current.wind_speed_10m)} mph`,
      icon: Wind,
    },
    {
      label: 'Wind Gusts',
      value: `${Math.round(current.wind_gusts_10m)} mph`,
      icon: Gauge,
    },
    {
      label: 'Wind Direction',
      value: `${Math.round(current.wind_direction_10m)}°`,
      icon: Wind,
    },
    {
      label: 'Precipitation',
      value: `${current.precipitation} in`,
      icon: CloudRain,
    },
    {
      label: 'Rain Chance',
      value: `${Math.round(daily.precipitation_probability_max[today])}%`,
      icon: Droplets,
    },
    {
      label: 'UV Index',
      value: `${Math.round(daily.uv_index_max[today])}`,
      icon: Sun,
    },
    {
      label: 'Sunrise',
      value: new Date(daily.sunrise[today]).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
      icon: Sunrise,
    },
    {
      label: 'Sunset',
      value: new Date(daily.sunset[today]).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
      icon: Sunset,
    },
  ]

  return (
    <section className="glass-panel p-6 sm:p-7">
      <div className="mb-7">
        <p className="section-label">Weather information</p>
        <h2 className="mt-2 text-xl font-bold text-white">
          Weather Details
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {details.map((detail) => {
          const Icon = detail.icon

          return (
            <div
              key={detail.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-700/50 bg-slate-800/30 p-4 transition duration-200 hover:border-blue-400/30 hover:bg-blue-500/5"
            >
              <div className="rounded-xl border border-blue-400/10 bg-blue-500/10 p-3 text-blue-300">
                <Icon size={22} />
              </div>

              <div>
                <p className="text-xs font-medium text-slate-400">
                  {detail.label}
                </p>

                <p className="mt-1 text-lg font-bold text-white">
                  {detail.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
