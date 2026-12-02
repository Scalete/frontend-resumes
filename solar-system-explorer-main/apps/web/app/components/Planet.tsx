import type { CelestialBody } from "@solar-system/core";
import Image from "next/image";
import { getPlanetPosition } from "@solar-system/core";
import { getPlanetScale } from "@solar-system/core";
import type { PointerEvent } from "react";
import cn from "classnames";
import { planetImages } from "../constants/planetImages";

type Props = {
  planet: CelestialBody;
  angle: number;
  onPointerDown: (event: PointerEvent<HTMLImageElement>) => void;
  onDragEnd: (event: PointerEvent<HTMLImageElement>) => void;
  isDragging: boolean;
  scaleFactor: number;
  isHighlighted: boolean;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  orbitFlattening: number;
  isLoading: boolean;
};

export default function Planet({
  planet,
  angle,
  onPointerDown,
  onDragEnd,
  isDragging,
  scaleFactor,
  isHighlighted,
  onPointerEnter,
  onPointerLeave,
  orbitFlattening,
  isLoading,
}: Props) {
  const { x, y } = getPlanetPosition(
    planet.orbitRadius * scaleFactor,
    angle,
    orbitFlattening,
  );
  const scale = getPlanetScale(angle);

  return (
    <Image
      src={planetImages[planet.id]}
      alt={planet.name}
      width={planet.size}
      height={planet.size}
      draggable={false}
      className={cn(
        "absolute -translate-x-1/2 -translate-y-1/2 min-w-7 min-h-7 lg:min-w-0 lg:min-h-0 select-none touch-none transition-[filter] duration-200",
        {
          "cursor-grab": !isDragging && !isLoading,
          "cursor-grabbing": isDragging && !isLoading,
          "cursor-not-allowed": isLoading,
          "filter-[drop-shadow(0_0_4px_#60a5fa)_drop-shadow(0_0_15px_#3b82f6)]":
            isHighlighted,
        },
      )}
      style={{
        width: planet.size * scaleFactor,
        height: planet.size * scaleFactor,
        left: `calc(50% + ${Number(x.toFixed(3))}px)`,
        top: `calc(50% + ${Number(y.toFixed(3))}px)`,
        scale: Number(scale.toFixed(3)),
        zIndex: y > 0 ? 30 : 10,
      }}
      onPointerDown={onPointerDown}
      onPointerUp={onDragEnd}
      onPointerCancel={onDragEnd}
      onLostPointerCapture={onDragEnd}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
    />
  );
}
