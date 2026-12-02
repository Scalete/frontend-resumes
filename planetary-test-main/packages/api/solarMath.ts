import { PlanetaryApiResponse, PlanetData } from "./types";
import {ZODIAC_SIGNS, PLANET_CONFIG} from './constants'
export function polarToPercent(
  orbitPercent: number,
  angleDeg: number
): { xPercent: number; yPercent: number } {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    xPercent: 50 + Math.cos(rad) * orbitPercent,
    yPercent: 50 + Math.sin(rad) * orbitPercent,
  };
}

export function cartesianToAngle(dx: number, dy: number): number {
  const rad = Math.atan2(dy, dx);
  const deg = (rad * 180) / Math.PI;
  return (deg + 360) % 360;
}

export function parsePlanetsFromApi(apiData: PlanetaryApiResponse): PlanetData[] {
  const bodies = apiData.bodies ?? {};

  return Object.entries(PLANET_CONFIG).map(([id, config]) => {
    const body = bodies[id];

    const signIndex = body
      ? Math.max(
          0,
          ZODIAC_SIGNS.findIndex(
            (s) => s.toLowerCase() === body.sign?.toLowerCase()
          )
        )
      : 0;

    const degreesInSign = body?.degrees_in_sign ?? 0;
    const angle = signIndex * 30 + degreesInSign;
    const { xPercent, yPercent } = polarToPercent(config.orbitPercent, angle);

    return {
      id,
      name: config.name,
      sign: body?.sign ?? 'Aries',
      degreesInSign,
      angle,
      orbitPercent: config.orbitPercent,
      sizePercent: config.sizePercent,
      color: config.color,
      xPercent,
      yPercent,
    };
  });
}