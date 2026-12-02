import { View } from "react-native";
import Logo from "./Logo";
import RefreshButton from "./RefreshButton";

export default function Header() {
  return (
    <View className="h-16 flex-row items-center justify-between px-4">
      <Logo />
      <RefreshButton />
    </View>
  );
}
