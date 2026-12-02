import { Pressable, Text, View } from 'react-native';
import {
  fetchPlanets,
  useAppDispatch,
  useAppSelector,
} from '@planetary/store';

export default function Header() {
  const dispatch = useAppDispatch();
  const { status, lastUpdated } = useAppSelector((state) => state.planets);
  const isLoading = status === 'loading';

  return (
    <View className="w-full flex-row items-center justify-between border-b border-slate-800 px-4 py-3">
      <View>
        <Text className="text-xl font-semibold tracking-tight text-white">
          Solar System
        </Text>
        {lastUpdated && (
          <Text className="text-xs text-slate-400">
            Оновлено: {new Date(lastUpdated).toLocaleTimeString()}
          </Text>
        )}
      </View>

      <Pressable
        onPress={() => dispatch(fetchPlanets())}
        disabled={isLoading}
        className={`rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-2 active:bg-slate-800 ${
          isLoading ? 'opacity-50' : ''
        }`}
      >
        <Text className="text-sm font-medium text-white">
          {isLoading ? 'Оновлення...' : 'Оновити дані'}
        </Text>
      </Pressable>
    </View>
  );
}