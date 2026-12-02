"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import SolarSystem from "./SolarSystem";

export default function SolarSystemExplorer() {
  const [hoveredPlanetId, setHoveredPlanetId] = useState<string | null>(null);

  return (
    <main className="flex flex-col lg:flex-row flex-1 bg-[url('/images/space-background.webp')] bg-cover bg-center bg-no-repeat">
      <Sidebar
        hoveredPlanetId={hoveredPlanetId}
        onHoverChange={setHoveredPlanetId}
      />
      <SolarSystem
        hoveredPlanetId={hoveredPlanetId}
        onHoverChange={setHoveredPlanetId}
      />
    </main>
  );
}
