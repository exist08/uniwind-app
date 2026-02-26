import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { useUniwind } from "uniwind";

export default function App() {
  const { theme, hasAdaptiveThemes } = useUniwind();
  return (
    <View className="flex-1 bg-lime-500 dark:bg-black p-12">
      <View className="android:bg-green-500 w-50 h-50" />
      <Text className="text-xl dark:text-white text-gray-700 mb-8 text-center leading-relaxed">
        Theme: {theme} hasAdaptiveThemes: {hasAdaptiveThemes.toString()}
      </Text>

      <StatusBar style="dark" />
    </View>
  );
}
