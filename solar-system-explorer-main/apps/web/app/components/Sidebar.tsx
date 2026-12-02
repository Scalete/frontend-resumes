import { celestialBodies } from "@solar-system/core";
import Image from "next/image";
import cn from "classnames";
import { planetImages } from "../constants/planetImages";

type Props = {
  hoveredPlanetId: string | null;
  onHoverChange: (id: string | null) => void;
};

export default function Sidebar({ hoveredPlanetId, onHoverChange }: Props) {
  return (
    <aside className="hidden lg:block w-auto lg:w-60 shrink-0 bg-slate-950/90 p-3 lg:p-4 rounded-xl self-stretch lg:self-start mt-4 lg:mt-20 mb-4 mx-2 sm:mx-4 lg:mx-8 border border-slate-700">
      <h2 className="text-xl font-bold mb-2">Celestial Bodies</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 lg:divide-y divide-slate-700">
        {celestialBodies.map((planet) => (
          <li key={planet.id} className="py-2">
            <div
              className={cn(
                "flex items-center px-2 py-1 gap-2 lg:gap-4 rounded-md transition-colors duration-200",
                {
                  "bg-blue-500/20 text-blue-300": hoveredPlanetId === planet.id,
                },
              )}
              onPointerEnter={() => onHoverChange(planet.id)}
              onPointerLeave={() => onHoverChange(null)}
            >
              <Image
                src={planetImages[planet.id]}
                alt=""
                width={40}
                height={40}
                className="object-contain size-8 lg:size-10 shrink-0"
              />
              <p className="text-xs lg:text-base font-medium">{planet.name}</p>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
