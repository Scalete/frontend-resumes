import './global.css';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { makeStore } from '@planetary/store';
import Footer from './components/Footer';
import Header from './components/Header';
import SolarSystem from './components/SolarSystem';

const store = makeStore();

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 bg-slate-950">
          <StatusBar style="light" />
          <Header />
          <SolarSystem />
          <Footer />
        </SafeAreaView>
      </SafeAreaProvider>
    </Provider>
  );
}