import { useState } from "react";
import { View, Text, TextInput, Button, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");

  async function signupUser() {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!cleanName || !cleanEmail || !password || !confirm) {
      setError("Please fill all the fields");
      return;
    }

    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirm) {
      setError("Passwords do not match");
      return;
    }

    try {
      setError("");
      const userData = {
        name: cleanName,
        email: cleanEmail,
        password: password,
      };

      await AsyncStorage.setItem("userData", JSON.stringify(userData));
      await AsyncStorage.removeItem("isLoggedIn");

      Alert.alert("Success", "Signup successful! Please login.");
      router.replace("/login");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ padding: 20, gap: 10 }}>
        <Text>Full Name</Text>
        <TextInput
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
          style={{ borderWidth: 1, padding: 8 }}
        />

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
          placeholder="Enter password (min 6 characters)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{ borderWidth: 1, padding: 8 }}
        />

        <Text>Confirm Password</Text>
        <TextInput
          placeholder="Confirm your password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          style={{ borderWidth: 1, padding: 8 }}
        />

        {error ? <Text style={{ color: "red" }}>{error}</Text> : null}

        <Button title="Signup" onPress={signupUser} />
        <Button
          title="Already have an account? Login"
          onPress={() => router.push("/login")}
        />
      </View>
    </SafeAreaView>
  );
}
