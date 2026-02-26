import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, Text, View } from "react-native";
import { useUniwind } from "uniwind";

export default function App() {
  const { theme } = useUniwind();
  return (
    <View className="flex-1 bg-lime-500 dark:bg-black p-12 justify-around items-start">
      <Text className="text-xl dark:text-white text-gray-700 text-center leading-relaxed ">
        Theme: {theme}
      </Text>
      <Pressable className="bg-blue-500 p-2 px-6 rounded-lg flex-row items-center justify-center gap-6" onPress={() => router.push("/profile")}>
        <Text className="text-xl dark:text-white text-gray-900 font-bold text-center leading-relaxed ">
          Go to Profile
        </Text>
        <Ionicons name="person-outline" size={24} color="white" />
      </Pressable>
      <Pressable className="bg-blue-500 p-2 px-6 rounded-lg flex-row items-center justify-center gap-6" onPress={() => router.push("/products")}>
        <Text className="text-xl dark:text-white text-gray-900 font-bold text-center leading-relaxed ">
          Go to Products
        </Text>
        <Ionicons name="chevron-forward" size={24} color="white" />
      </Pressable>
      <StatusBar style="dark" />
    </View>
  );
}
