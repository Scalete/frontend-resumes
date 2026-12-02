import { View, Text, Pressable } from "react-native";
import { AlertCircle, X } from "lucide-react-native";
import { clearError } from "@solar-system/core";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function ErrorMessage() {
  const dispatch = useAppDispatch();
  const error = useAppSelector((state) => state.planets.error);

  if (!error) {
    return null;
  }

  return (
    <View className="absolute top-4 left-4 right-4 z-50 flex-row items-center gap-3 rounded-lg border border-red-500/40 bg-red-950 p-3">
      <AlertCircle size={20} color="#f87171" />

      <Text className="flex-1 text-sm text-red-200">{error}</Text>

      <Pressable
        onPress={() => dispatch(clearError())}
        accessibilityRole="button"
        accessibilityLabel="Dismiss error"
        hitSlop={8}
      >
        <X size={20} color="#f87171" />
      </Pressable>
    </View>
  );
}
