import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  PanResponder,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { cartesianToAngle, type PlanetData } from '@planetary/api';
import {
  fetchPlanets,
  updatePlanetAngle,
  useAppDispatch,
  useAppSelector,
} from '@planetary/store';
import PlanetNode from './PlanetNode';

const TOUCH_HIT_RADIUS = 32;

export default function SolarSystem() {
  const dispatch = useAppDispatch();
  const { items: planets, status, error } = useAppSelector(
    (state) => state.planets
  );

  const { width, height } = useWindowDimensions();
  const boardSize = Math.max(240, Math.min(width - 24, height - 230));

  const [draggingId, setDraggingId] = useState<string | null>(null);

  const planetsRef = useRef<PlanetData[]>(planets);
  const boardSizeRef = useRef<number>(boardSize);
  const activePlanetIdRef = useRef<string | null>(null);
  const boardCenterRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    planetsRef.current = planets;
  }, [planets]);

  useEffect(() => {
    boardSizeRef.current = boardSize;
  }, [boardSize]);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPlanets());
    }
  }, [status, dispatch]);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,

      onPanResponderGrant: (evt) => {
        const { locationX, locationY, pageX, pageY } = evt.nativeEvent;
        const size = boardSizeRef.current;

        boardCenterRef.current = {
          x: pageX - locationX + size / 2,
          y: pageY - locationY + size / 2,
        };

        let closestId: string | null = null;
        let minDist = TOUCH_HIT_RADIUS;

        for (const planet of planetsRef.current) {
          const px = (planet.xPercent / 100) * size;
          const py = (planet.yPercent / 100) * size;
          const dist = Math.hypot(locationX - px, locationY - py);

          if (dist < minDist) {
            minDist = dist;
            closestId = planet.id;
          }
        }

        if (closestId) {
          activePlanetIdRef.current = closestId;
          setDraggingId(closestId);

          const angle = cartesianToAngle(
            pageX - boardCenterRef.current.x,
            pageY - boardCenterRef.current.y
          );
          dispatch(updatePlanetAngle({ id: closestId, angle }));
        }
      },

      onPanResponderMove: (evt) => {
        const id = activePlanetIdRef.current;
        if (!id) return;

        const { pageX, pageY } = evt.nativeEvent;
        const angle = cartesianToAngle(
          pageX - boardCenterRef.current.x,
          pageY - boardCenterRef.current.y
        );
        dispatch(updatePlanetAngle({ id, angle }));
      },

      onPanResponderRelease: () => {
        activePlanetIdRef.current = null;
        setDraggingId(null);
      },

      onPanResponderTerminate: () => {
        activePlanetIdRef.current = null;
        setDraggingId(null);
      },
    })
  ).current;

  const isLoading = status === 'loading';
  const activePlanet = planets.find((p) => p.id === draggingId) ?? null;
  const sunSize = boardSize * 0.09;

  return (
    <View className="flex-1 items-center justify-center gap-3 px-3">
      {status === 'failed' && error && (
        <View className="rounded-lg border border-red-500/40 bg-red-950/60 px-4 py-2">
          <Text className="text-center text-sm text-red-200">{error}</Text>
        </View>
      )}

      <View className="h-7 items-center justify-center">
        {activePlanet ? (
          <Text className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200">
            {activePlanet.name} · {activePlanet.sign} ·{' '}
            {Math.round(activePlanet.angle)}°
          </Text>
        ) : (
          <Text className="text-xs text-slate-400">
            Торкніться планети та перетягніть її по орбіті
          </Text>
        )}
      </View>

      <View
        {...panResponder.panHandlers}
        style={{ width: boardSize, height: boardSize }}
        className="relative rounded-full bg-slate-900/40"
      >
        <View pointerEvents="none" className="h-full w-full">
          <View
            style={{
              position: 'absolute',
              width: sunSize,
              height: sunSize,
              borderRadius: sunSize / 2,
              left: (boardSize - sunSize) / 2,
              top: (boardSize - sunSize) / 2,
              zIndex: 10,
            }}
            className="bg-amber-400"
          />

          {planets.map((planet) => {
            const orbitDiameter = ((planet.orbitPercent * 2) / 100) * boardSize;
            return (
              <View
                key={`orbit-${planet.id}`}
                style={{
                  position: 'absolute',
                  width: orbitDiameter,
                  height: orbitDiameter,
                  borderRadius: orbitDiameter / 2,
                  left: (boardSize - orbitDiameter) / 2,
                  top: (boardSize - orbitDiameter) / 2,
                }}
                className="border border-white/15"
              />
            );
          })}

          {planets.map((planet) => (
            <PlanetNode
              key={planet.id}
              planet={planet}
              boardSize={boardSize}
              isDragging={draggingId === planet.id}
            />
          ))}

          {isLoading && planets.length === 0 && (
            <View className="absolute inset-0 z-40 items-center justify-center gap-2">
              <ActivityIndicator size="small" color="#fbbf24" />
              <Text className="rounded-md bg-slate-900/90 px-3 py-1.5 text-sm text-slate-300">
                Завантаження позицій планет...
              </Text>
            </View>
          )}
        </View>
      </View>
    </View>
  );
}