import { Text, View } from "react-native";
import { Orbit } from "lucide-react-native";

export default function Logo() {
  return (
    <View className="flex-row items-center gap-2">
      <Orbit size={28} color="#60a5fa" />

      <Text className="text-lg font-bold text-white">
        Solar System Explorer
      </Text>
    </View>
  );
}
