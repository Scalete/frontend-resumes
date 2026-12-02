'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';

import { cartesianToAngle } from '@planetary/api';
import {
  fetchPlanets,
  updatePlanetAngle,
  useAppDispatch,
  useAppSelector,
} from '@planetary/store';

import PlanetNode from './PlanetNode';

export default function SolarSystem() {
  const dispatch = useAppDispatch();
  const { items: planets, status, error } = useAppSelector(
    (state) => state.planets
  );

  const containerRef = useRef<HTMLElement | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  useEffect(() => {
  if (status === 'idle') {
    dispatch(fetchPlanets('/api/planets'));
  }
}, [status, dispatch]);

  const updateAngleFromPointer = (id: string, clientX: number, clientY: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const angle = cartesianToAngle(clientX - centerX, clientY - centerY);
    dispatch(updatePlanetAngle({ id, angle }));
  };

  const handleDragStart = (id: string, e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(id);
    updateAngleFromPointer(id, e.clientX, e.clientY);
  };

  const handleDragMove = (id: string, e: PointerEvent<HTMLButtonElement>) => {
    if (draggingId !== id) return;
    updateAngleFromPointer(id, e.clientX, e.clientY);
  };

  const handleDragEnd = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDraggingId(null);
  };

  const isLoading = status === 'loading';

  return (
    <section
      aria-label="Інтерактивна карта Сонячної системи"
      className="flex w-full flex-col items-center justify-center gap-4"
    >
      {status === 'failed' && error && (
        <p
          role="alert"
          className="rounded-lg border border-red-500/40 bg-red-950/50 px-4 py-2 text-sm text-red-200"
        >
          {error}
        </p>
      )}

      <figure
        ref={containerRef}
        className="relative aspect-square w-[min(92vw,74vh)] select-none rounded-full bg-[radial-gradient(circle_at_center,rgba(30,41,59,0.5)_0%,rgba(2,6,23,0)_72%)]"
      >
        <figcaption className="sr-only">
          Орбіти та поточне розташування планет Сонячної системи
        </figcaption>
        
        <span
          role="img"
          aria-label="Sun"
          className="absolute left-1/2 top-1/2 z-10 h-[9%] w-[9%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 shadow-[0_0_35px_rgba(251,191,36,0.85)]"
        />

        {planets.map((planet) => (
          <span
            key={`orbit-${planet.id}`}
            aria-hidden="true"
            style={{
              width: `${planet.orbitPercent * 2}%`,
              height: `${planet.orbitPercent * 2}%`,
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
          />
        ))}

        {planets.map((planet) => (
          <PlanetNode
            key={planet.id}
            planet={planet}
            isDragging={draggingId === planet.id}
            onDragStart={handleDragStart}
            onDragMove={handleDragMove}
            onDragEnd={handleDragEnd}
          />
        ))}

        {isLoading && planets.length === 0 && 
            <p className="absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-md bg-slate-900/80 px-3 py-1.5 text-sm text-slate-300">
              Завантаження позицій планет...
            </p>
        }
      </figure>
    </section>
  );
}