import type { PlanetaryPositionsResponse } from "../types/planetaryPositions";

const REQUEST_TIMEOUT = 10_000;

function isPlanetaryPositionsResponse(
  data: unknown,
): data is PlanetaryPositionsResponse {
  if (typeof data !== "object" || data === null || !("bodies" in data)) {
    return false;
  }

  const bodies = data.bodies;

  if (typeof bodies !== "object" || bodies === null || Array.isArray(bodies)) {
    return false;
  }

  return Object.values(bodies).every(
    (body) =>
      typeof body === "object" &&
      body !== null &&
      !Array.isArray(body) &&
      "longitude" in body &&
      typeof body.longitude === "number" &&
      Number.isFinite(body.longitude),
  );
}

export async function getPlanetaryPositions(): Promise<PlanetaryPositionsResponse> {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(
      "https://freehoroscopeapi.com/api/v1/planetary-positions?zodiac=tropical",
      {
        signal: controller.signal,
      },
    );

    if (!response.ok) {
      throw new Error(
        `Failed to fetch planetary positions: ${response.status}`,
      );
    }

    const data: unknown = await response.json();

    if (!isPlanetaryPositionsResponse(data)) {
      throw new Error("Invalid planetary positions response.");
    }

    return data;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("Planetary positions request timed out.");
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
