import "./global.css";

import { StatusBar } from "expo-status-bar";
import { View, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import StoreProvider from "./src/store/StoreProvider";
import Header from "./src/components/Header";
import Footer from "./src/components/Footer";
import SolarSystem from "./src/components/SolarSystem";
import ErrorMessage from "./src/components/ErrorMessage";

function AppContent() {
  return (
    <SafeAreaView className="flex-1 bg-gray-900">
      <Header />

      <View className="relative flex-1">
        <Image
          source={require("./assets/space-background.webp")}
          resizeMode="cover"
          className="absolute inset-0 size-full"
          accessible={false}
        />

        <SolarSystem />
        <ErrorMessage />
      </View>

      <Footer />

      <StatusBar style="light" />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
