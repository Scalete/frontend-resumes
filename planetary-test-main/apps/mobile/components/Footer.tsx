import { Text, View } from 'react-native';

export default function Footer() {
  return (
    <View className="w-full border-t border-slate-800/80 px-4 py-3">
      <Text className="text-center text-xs text-slate-500">
        Джерело даних: Free Horoscope API (Planetary Positions)
      </Text>
    </View>
  );
}