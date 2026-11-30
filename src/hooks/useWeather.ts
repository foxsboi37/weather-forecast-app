
import { useEffect, useState } from 'react'
import { getWeather, type WeatherResponse } from '../services/weatherApi'
import type { TemperatureUnit } from '../types/weather'

export function useWeather(
  latitude: number | null,
  longitude: number | null,
  unit: TemperatureUnit
) {
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (latitude === null || longitude === null) {
      setWeather(null)
      return
    }

    let cancelled = false

    async function fetchWeather() {
      setLoading(true)
      setError(null)

      try {
        const data = await getWeather(latitude!, longitude!, unit)

        if (!cancelled) {
          setWeather(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load weather data.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchWeather()

    return () => {
      cancelled = true
    }
  }, [latitude, longitude, unit])

  return {
    weather,
    loading,
    error,
  }
}
