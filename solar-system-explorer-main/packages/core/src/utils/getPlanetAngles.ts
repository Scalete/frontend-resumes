import { celestialBodies } from "../constants/celestialBodies";
import type { PlanetaryPositionsResponse } from "../types/planetaryPositions";

export function getPlanetAngles(
  data: PlanetaryPositionsResponse,
): Record<string, number> {
  const angles: Record<string, number> = {};

  for (const { id } of celestialBodies) {
    if (id === "sun") {
      continue;
    }

    if (id === "earth") {
      const sunLongitude = data.bodies["sun"]?.longitude;

      if (typeof sunLongitude !== "number" || !Number.isFinite(sunLongitude)) {
        throw new Error(`Invalid sun longitude`);
      }

      angles.earth = (sunLongitude + 180) % 360;
      continue;
    }

    const longitude = data.bodies[id]?.longitude;

    if (typeof longitude !== "number" || !Number.isFinite(longitude)) {
      throw new Error(`Invalid ${id} longitude`);
    }

    angles[id] = longitude;
  }

  return angles;
}
