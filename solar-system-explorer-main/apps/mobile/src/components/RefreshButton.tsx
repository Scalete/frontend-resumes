import { ActivityIndicator, Pressable } from "react-native";
import { RefreshCw } from "lucide-react-native";
import { fetchPlanetaryPositions } from "@solar-system/core";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function RefreshButton() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.planets.status);
  const draggedPlanetId = useAppSelector(
    (state) => state.planets.draggedPlanetId,
  );

  const isLoading = status === "loading";
  const isDragging = draggedPlanetId !== null;
  const isDisabled = isLoading || isDragging;

  return (
    <Pressable
      className="size-12 items-center justify-center rounded-lg bg-blue-900"
      style={({ pressed }) => ({
        opacity: isDisabled || pressed ? 0.5 : 1,
      })}
      disabled={isDisabled}
      onPress={() => dispatch(fetchPlanetaryPositions())}
      accessibilityRole="button"
      accessibilityLabel="Refresh planetary positions"
    >
      {isLoading ? (
        <ActivityIndicator size="small" color="#ffffff" />
      ) : (
        <RefreshCw size={20} color="#ffffff" />
      )}
    </Pressable>
  );
}
