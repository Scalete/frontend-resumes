import { useEffect, useState, useRef } from "react";
import { View, Image } from "react-native";
import type { LayoutChangeEvent } from "react-native";
import Svg, { Ellipse } from "react-native-svg";
import { celestialBodies, fetchPlanetaryPositions } from "@solar-system/core";
import { planetImages } from "../constants/planetImages";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import Planet from "./Planet";
import {
  MOBILE_SYSTEM_WIDTH,
  ORBIT_FLATTENING,
  SUN_SIZE_MULTIPLIER,
} from "../constants/solarSystem";
import { setDraggedPlanetId } from "@solar-system/core";
import type { GestureResponderEvent } from "react-native";
import type { CelestialBody } from "@solar-system/core";
import {
  getPlanetPosition,
  getAngleFromPosition,
  setPlanetAngle,
} from "@solar-system/core";

type DragSession = {
  planetId: string;
  touchId: GestureResponderEvent["nativeEvent"]["identifier"];
  startPageX: number;
  startPageY: number;
  startX: number;
  startY: number;
};

export default function SolarSystem() {
  const [layout, setLayout] = useState({
    width: 0,
    height: 0,
  });

  const sun = celestialBodies.find((body) => body.id === "sun");
  const planets = celestialBodies.filter((body) => body.id !== "sun");

  const { width, height } = layout;

  const orbitFlattening = ORBIT_FLATTENING;

  const scaleFactor = Math.min(
    width / MOBILE_SYSTEM_WIDTH,
    height / MOBILE_SYSTEM_WIDTH,
    1,
  );

  const centerX = width / 2;
  const centerY = height / 2;

  function handleLayout(event: LayoutChangeEvent) {
    const { width, height } = event.nativeEvent.layout;

    setLayout({ width, height });
  }

  const dispatch = useAppDispatch();
  const angles = useAppSelector((state) => state.planets.angles);

  useEffect(() => {
    dispatch(fetchPlanetaryPositions());
  }, [dispatch]);

  const status = useAppSelector((state) => state.planets.status);
  const draggedPlanetId = useAppSelector(
    (state) => state.planets.draggedPlanetId,
  );

  const isLoading = status === "loading";
  const dragSession = useRef<DragSession | null>(null);

  function handleDragStart(
    planet: CelestialBody,
    event: GestureResponderEvent,
  ) {
    if (isLoading || dragSession.current !== null) {
      return;
    }

    const { x, y } = getPlanetPosition(
      planet.orbitRadius * scaleFactor,
      angles[planet.id],
      orbitFlattening,
    );

    dragSession.current = {
      planetId: planet.id,
      touchId: event.nativeEvent.identifier,
      startPageX: event.nativeEvent.pageX,
      startPageY: event.nativeEvent.pageY,
      startX: x,
      startY: y,
    };

    dispatch(setDraggedPlanetId(planet.id));
  }

  function handleDragMove(event: GestureResponderEvent) {
    const session = dragSession.current;

    if (!session || isLoading) {
      return;
    }

    const touch = event.nativeEvent.changedTouches.find(
      (touch) => touch.identifier === session.touchId,
    );

    if (!touch) {
      return;
    }

    const deltaX = touch.pageX - session.startPageX;
    const deltaY = touch.pageY - session.startPageY;

    const x = session.startX + deltaX;
    const y = session.startY + deltaY;

    if (x === 0 && y === 0) {
      return;
    }

    const angle = getAngleFromPosition(x, y, orbitFlattening);

    dispatch(
      setPlanetAngle({
        id: session.planetId,
        angle,
      }),
    );
  }

  function handleDragEnd() {
    if (dragSession.current === null) {
      return;
    }

    dragSession.current = null;
    dispatch(setDraggedPlanetId(null));
  }

  function handleTouchEnd(event: GestureResponderEvent) {
    const session = dragSession.current;

    if (!session) {
      return;
    }

    const isActiveTouchEnded = event.nativeEvent.changedTouches.some(
      (touch) => touch.identifier === session.touchId,
    );

    if (isActiveTouchEnded) {
      handleDragEnd();
    }
  }

  useEffect(() => {
    return () => {
      if (dragSession.current !== null) {
        dragSession.current = null;
        dispatch(setDraggedPlanetId(null));
      }
    };
  }, [dispatch]);

  if (!sun) {
    return null;
  }

  const sunSize = sun.size * scaleFactor * SUN_SIZE_MULTIPLIER;

  return (
    <View className="relative flex-1" onLayout={handleLayout}>
      {width > 0 && height > 0 && (
        <>
          <Svg width={width} height={height} style={{ position: "absolute" }}>
            {planets.map((planet) => (
              <Ellipse
                key={planet.id}
                cx={centerX}
                cy={centerY}
                rx={planet.orbitRadius * scaleFactor}
                ry={planet.orbitRadius * scaleFactor * orbitFlattening}
                stroke={draggedPlanetId === planet.id ? "#60a5fa" : "#64748b"}
                strokeWidth={draggedPlanetId === planet.id ? 1.5 : 0.7}
                fill="none"
              />
            ))}
          </Svg>

          <Image
            source={planetImages[sun.id]}
            style={{
              position: "absolute",
              width: sunSize,
              height: sunSize,
              left: centerX - sunSize / 2,
              top: centerY - sunSize / 2,
              zIndex: 20,
            }}
            resizeMode="contain"
          />

          {planets.map((planet) => (
            <Planet
              key={planet.id}
              planet={planet}
              angle={angles[planet.id]}
              scaleFactor={scaleFactor}
              orbitFlattening={orbitFlattening}
              centerX={centerX}
              centerY={centerY}
              canDrag={!isLoading && draggedPlanetId === null}
              onDragStart={(event) => handleDragStart(planet, event)}
              onDragMove={handleDragMove}
              onDragEnd={handleDragEnd}
              onTouchEnd={handleTouchEnd}
              isDragging={draggedPlanetId === planet.id}
            />
          ))}
        </>
      )}
    </View>
  );
}
