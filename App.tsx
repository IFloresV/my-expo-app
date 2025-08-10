import './global.css';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-purple-600">
      <StatusBar barStyle="light-content" backgroundColor="#9333ea" />
      <View className="flex-1 items-center justify-center px-4">
        <Text className="text-center text-3xl font-bold text-white">Movapp</Text>
        <Text className="mt-4 text-center text-lg text-white opacity-90"></Text>
      </View>
    </SafeAreaView>
  );
}
