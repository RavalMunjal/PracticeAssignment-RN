import { useEffect } from "react";
import { View, Text } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  useEffect(() => {
    checkLogin();
  }, []);

  async function checkLogin() {
    const isLoggedIn = await AsyncStorage.getItem("isLoggedIn");
    const userData = await AsyncStorage.getItem("userData");

    if (isLoggedIn === "true" && userData) {
      router.replace("/home");
    } else {
      router.replace("/signup");
    }
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Loading...</Text>
    </View>
  );
}
