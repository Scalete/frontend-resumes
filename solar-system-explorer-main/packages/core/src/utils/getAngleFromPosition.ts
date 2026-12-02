export function getAngleFromPosition(
  x: number,
  y: number,
  orbitFlattening: number,
): number {
  const correctedY = y / orbitFlattening;

  const radians = Math.atan2(correctedY, x);
  const degrees = radians * (180 / Math.PI);
  const angle = (degrees + 360) % 360;

  return angle;
}
