import { View } from 'react-native';
import type { PlanetData } from '@planetary/api';

interface PlanetNodeProps {
  planet: PlanetData;
  boardSize: number;
  isDragging: boolean;
}

export default function PlanetNode({
  planet,
  boardSize,
  isDragging,
}: PlanetNodeProps) {
  const diameter = Math.max(12, (planet.sizePercent / 100) * boardSize);
  const left = (planet.xPercent / 100) * boardSize - diameter / 2;
  const top = (planet.yPercent / 100) * boardSize - diameter / 2;

  return (
    <View
      className={planet.color}
      style={{
        position: 'absolute',
        left,
        top,
        width: diameter,
        height: diameter,
        borderRadius: diameter / 2,
        transform: [{ scale: isDragging ? 1.35 : 1 }],
        borderWidth: isDragging ? 2 : 0,
        borderColor: '#ffffff',
        zIndex: isDragging ? 30 : 20,
      }}
    />
  );
}