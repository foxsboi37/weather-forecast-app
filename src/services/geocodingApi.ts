
const BASE_URL = '/geocoding-api/v1/search'

export interface GeocodingResult {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  admin1?: string
  timezone?: string
}

interface GeocodingResponse {
  results?: GeocodingResult[]
  error?: boolean
  reason?: string
}

export async function searchCities(
  searchTerm: string
): Promise<GeocodingResult[]> {
  const trimmedSearch = searchTerm.trim()

  if (trimmedSearch.length < 2) {
    return []
  }

  const params = new URLSearchParams({
    name: trimmedSearch,
    count: '8',
    language: 'en',
    format: 'json',
    countryCode: 'US',
  })

  const response = await fetch(`${BASE_URL}?${params}`)

  const data = (await response.json()) as GeocodingResponse

  if (!response.ok || data.error) {
    throw new Error(
      data.reason || `Location search failed (${response.status}).`
    )
  }

  return data.results ?? []
}
