import { Image, View } from "react-native";
import { getPlanetPosition, getPlanetScale } from "@solar-system/core";
import type { CelestialBody } from "@solar-system/core";
import { planetImages } from "../constants/planetImages";
import {
  MIN_PLANET_SIZE,
  PLANET_SIZE_MULTIPLIER,
} from "../constants/solarSystem";
import type { GestureResponderEvent } from "react-native";

type Props = {
  planet: CelestialBody;
  angle: number;
  scaleFactor: number;
  orbitFlattening: number;
  centerX: number;
  centerY: number;
  canDrag: boolean;
  onDragStart: (event: GestureResponderEvent) => void;
  onDragMove: (event: GestureResponderEvent) => void;
  onDragEnd: () => void;
  onTouchEnd: (event: GestureResponderEvent) => void;
  isDragging: boolean;
};

export default function Planet({
  planet,
  angle,
  scaleFactor,
  orbitFlattening,
  centerX,
  centerY,
  canDrag,
  onDragStart,
  onDragMove,
  onDragEnd,
  onTouchEnd,
  isDragging,
}: Props) {
  const { x, y } = getPlanetPosition(
    planet.orbitRadius * scaleFactor,
    angle,
    orbitFlattening,
  );

  const scale = getPlanetScale(angle);
  const size = Math.max(
    planet.size * scaleFactor * PLANET_SIZE_MULTIPLIER,
    MIN_PLANET_SIZE,
  );

  return (
    <View
      style={{
        position: "absolute",
        width: size,
        height: size,
        left: centerX + x - size / 2,
        top: centerY + y - size / 2,
        transform: [{ scale }],
        zIndex: isDragging ? 40 : y > 0 ? 30 : 10,
      }}
      onStartShouldSetResponder={() => canDrag}
      onResponderGrant={onDragStart}
      onResponderMove={onDragMove}
      onResponderEnd={onTouchEnd}
      onResponderRelease={onDragEnd}
      onResponderTerminate={onDragEnd}
      hitSlop={6}
    >
      <Image
        source={planetImages[planet.id]}
        resizeMode="contain"
        accessibilityLabel={planet.name}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
      {isDragging && (
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: -3,
            bottom: -3,
            left: -3,
            right: -3,
            borderRadius: (size + 6) / 2,
            borderWidth: 1.5,
            borderColor: "#60a5fa",
          }}
        />
      )}
    </View>
  );
}
