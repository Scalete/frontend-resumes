export function getPlanetPosition(
  radius: number,
  angle: number,
  orbitFlattening: number,
) {
  const radians = angle * (Math.PI / 180);

  const x = radius * Math.cos(radians);
  const y = radius * Math.sin(radians) * orbitFlattening;

  return { x, y };
}
