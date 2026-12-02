'use client';

import { PlanetData } from '@planetary/api';
import type { PointerEvent } from 'react';

interface PlanetNodeProps {
  planet: PlanetData;
  isDragging: boolean;
  onDragStart: (id: string, e: PointerEvent<HTMLButtonElement>) => void;
  onDragMove: (id: string, e: PointerEvent<HTMLButtonElement>) => void;
  onDragEnd: (e: PointerEvent<HTMLButtonElement>) => void;
}

export default function PlanetNode({
  planet,
  isDragging,
  onDragStart,
  onDragMove,
  onDragEnd,
}: PlanetNodeProps) {
  return (
    <button
      type="button"
      aria-label={`${planet.name} — ${Math.round(planet.angle)}°`}
      onPointerDown={(e) => onDragStart(planet.id, e)}
      onPointerMove={(e) => onDragMove(planet.id, e)}
      onPointerUp={onDragEnd}
      onPointerCancel={onDragEnd}
      style={{
        left: `${planet.xPercent}%`,
        top: `${planet.yPercent}%`,
        width: `${planet.sizePercent}%`,
        height: `${planet.sizePercent}%`,
      }}
      className={`group absolute -translate-x-1/2 -translate-y-1/2 touch-none rounded-full shadow-md transition-transform ${
        planet.color
      } ${
        isDragging
          ? 'z-30 scale-125 cursor-grabbing ring-2 ring-white/80'
          : 'z-20 cursor-grab hover:scale-115'
      }`}
    >
      <span
        className={`pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900/90 px-2 py-0.5 text-[11px] font-medium text-slate-100 shadow transition-opacity ${
          isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        {planet.name} ({Math.round(planet.angle)}°)
      </span>
    </button>
  );
}