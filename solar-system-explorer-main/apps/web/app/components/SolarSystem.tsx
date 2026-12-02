"use client";

import Image from "next/image";
import { celestialBodies } from "@solar-system/core";
import Orbit from "./Orbit";
import Planet from "./Planet";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { useEffect, useRef } from "react";
import {
  clearError,
  fetchPlanetaryPositions,
  setDraggedPlanetId,
  setPlanetAngle,
} from "@solar-system/core";
import ErrorMessage from "./ErrorMessage";
import type { PointerEvent } from "react";
import { getAngleFromPosition } from "@solar-system/core";
import cn from "classnames";
import { useSystemLayout } from "../hooks/useSystemLayout";
import { planetImages } from "../constants/planetImages";

type Props = {
  hoveredPlanetId: string | null;
  onHoverChange: (id: string | null) => void;
};

export default function SolarSystem({ hoveredPlanetId, onHoverChange }: Props) {
  const sun = celestialBodies.find((body) => body.id === "sun");
  const angles = useAppSelector((state) => state.planets.angles);
  const planets = celestialBodies.filter((body) => body.id !== "sun");
  const error = useAppSelector((state) => state.planets.error);
  const isError = error !== null;

  const draggedPlanetId = useAppSelector(
    (state) => state.planets.draggedPlanetId,
  );
  const dispatch = useAppDispatch();
  const { containerRef, systemLayout } = useSystemLayout();

  const status = useAppSelector((state) => state.planets.status);
  const isLoading = status === "loading";

  const activePointerId = useRef<number | null>(null);

  function handlePointerDown(
    planetId: string,
    event: PointerEvent<HTMLImageElement>,
  ) {
    if (isLoading || activePointerId.current !== null || event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture(event.pointerId);
    activePointerId.current = event.pointerId;
    dispatch(setDraggedPlanetId(planetId));
  }

  function handleDragEnd(event: PointerEvent<HTMLImageElement>) {
    if (activePointerId.current !== event.pointerId) {
      return;
    }

    activePointerId.current = null;
    dispatch(setDraggedPlanetId(null));
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (
      draggedPlanetId === null ||
      systemLayout === null ||
      isLoading ||
      activePointerId.current !== event.pointerId
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const x = event.clientX - centerX;
    const y = event.clientY - centerY;

    if (x === 0 && y === 0) {
      return;
    }

    const angle = getAngleFromPosition(x, y, systemLayout.orbitFlattening);

    dispatch(setPlanetAngle({ id: draggedPlanetId, angle }));
  }

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  useEffect(() => {
    return () => {
      if (activePointerId.current !== null) {
        activePointerId.current = null;
        dispatch(setDraggedPlanetId(null));
      }
    };
  }, [dispatch]);

  if (!sun) {
    console.error("Sun was not found in celestial bodies.");
    return null;
  }

  return (
    <section
      ref={containerRef}
      className="flex-1 relative isolate min-w-0 min-h-70 sm:min-h-100 lg:min-h-135"
      onPointerMove={handlePointerMove}
    >
      {systemLayout !== null && (
        <>
          <Image
            src={planetImages[sun.id]}
            alt={sun.name}
            width={sun.size}
            height={sun.size}
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[1.2] lg:scale-100 z-20 transition-[filter] duration-300",
              {
                "filter-[drop-shadow(0_0_5px_transparent)_drop-shadow(0_0_30px_rgba(249,115,22,0.8))]":
                  hoveredPlanetId !== sun.id,

                "filter-[drop-shadow(0_0_15px_rgba(255,80,30,0.7))_drop-shadow(0_0_35px_rgba(239,68,68,0.9))]":
                  hoveredPlanetId === sun.id,
              },
            )}
            style={{
              width: sun.size * systemLayout.scaleFactor,
              height: sun.size * systemLayout.scaleFactor,
            }}
            onPointerEnter={() => onHoverChange(sun.id)}
            onPointerLeave={() => onHoverChange(null)}
          />

          {planets.map((planet) => (
            <Orbit
              key={planet.id}
              radius={planet.orbitRadius * systemLayout.scaleFactor}
              orbitFlattening={systemLayout.orbitFlattening}
              isHighlighted={draggedPlanetId === planet.id}
            />
          ))}

          {planets.map((planet) => (
            <Planet
              key={planet.id}
              planet={planet}
              angle={angles[planet.id]}
              onPointerDown={(event) => handlePointerDown(planet.id, event)}
              onDragEnd={handleDragEnd}
              isDragging={draggedPlanetId === planet.id}
              scaleFactor={systemLayout.scaleFactor}
              isHighlighted={hoveredPlanetId === planet.id}
              onPointerEnter={() => onHoverChange(planet.id)}
              onPointerLeave={() => onHoverChange(null)}
              orbitFlattening={systemLayout.orbitFlattening}
              isLoading={isLoading}
            />
          ))}
        </>
      )}

      {isError && (
        <ErrorMessage
          message="Unable to load planetary positions. Showing existing positions. Please try again."
          onClose={() => dispatch(clearError())}
        />
      )}
    </section>
  );
}
