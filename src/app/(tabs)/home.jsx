import { useState, useEffect } from "react";
import { View, Text, Button } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkLogin();
  }, []);

  async function checkLogin() {
    try {
      const login = await AsyncStorage.getItem("isLoggedIn");
      const data = await AsyncStorage.getItem("userData");

      if (login !== "true" || !data) {
        router.replace("/login");
        return;
      }

      setUser(JSON.parse(data));
    } catch (err) {
      router.replace("/login");
    }
  }

  async function logout() {
    await AsyncStorage.removeItem("isLoggedIn");
    router.replace("/login");
  }

  if (!user) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20, gap: 10 }}>
      <Text>Welcome, {user.name}!</Text>
      <Text>Email: {user.email}</Text>
      <Button title="Logout" onPress={logout} />
    </View>
  );
}
