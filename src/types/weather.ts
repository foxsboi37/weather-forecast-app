
export type TemperatureUnit = 'fahrenheit' | 'celsius'

export interface WeatherLocation {
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
  timezone?: string
}

export interface WeatherData {
  temperature: number
  feelsLike: number
  humidity: number
  precipitation: number
  weatherCode: number
  isDay: boolean
  windSpeed: number
  windDirection: number
  windGusts: number
}

export interface HourlyForecastItem {
  time: string
  temperature: number
  feelsLike: number
  humidity: number
  precipitationProbability: number
  weatherCode: number
  windSpeed: number
}

export interface DailyForecastItem {
  date: string
  weatherCode: number
  high: number
  low: number
  feelsLikeHigh: number
  feelsLikeLow: number
  sunrise: string
  sunset: string
  precipitation: number
  precipitationProbability: number
  windSpeed: number
  windGusts: number
  uvIndex: number
}
