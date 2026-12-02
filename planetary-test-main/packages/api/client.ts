import { parsePlanetsFromApi } from './solarMath';
import type { PlanetData, PlanetaryApiResponse } from './types';

export const EXTERNAL_PLANETS_API_URL =
  'https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical';

export async function fetchPlanetaryPositions(
  endpoint: string = EXTERNAL_PLANETS_API_URL
): Promise<PlanetData[]> {
  const res = await fetch(endpoint, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Помилка сервера: ${res.status}`);
  }

  const data: PlanetaryApiResponse = await res.json();
  return parsePlanetsFromApi(data);
}