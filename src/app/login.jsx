import { useState } from "react";
import { View, Text, TextInput, Button } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function loginUser() {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setError("Please fill all the fields");
      return;
    }

    try {
      const data = await AsyncStorage.getItem("userData");

      if (!data) {
        setError("No account found. Please signup first.");
        return;
      }

      const user = JSON.parse(data);

      if (cleanEmail === user.email && password === user.password) {
        setError("");
        await AsyncStorage.setItem("isLoggedIn", "true");
        router.replace("/home");
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20, gap: 10 }}>
        <Text>Email Address</Text>
        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={{ borderWidth: 1, padding: 8 }}
        />

        <Text>Password</Text>
        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ borderWidth: 1, padding: 8 }}
        />

        {error ? <Text style={{ color: "red" }}>{error}</Text> : null}

        <Button title="Login" onPress={loginUser} />
        <Button
          title="Don't have an account? Signup"
          onPress={() => router.push("/signup")}
        />
      </View>
    </SafeAreaView>
  );
}
