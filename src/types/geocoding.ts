
export interface GeocodingResult {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  admin1?: string
  timezone?: string
}

export interface GeocodingResponse {
  results?: GeocodingResult[]
}
