type PlanetaryBody = {
  longitude: number;
};

export type PlanetaryPositionsResponse = {
  bodies: Record<string, PlanetaryBody>;
};
