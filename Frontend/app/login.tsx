import { auth } from "@/src/firebase";
import { router } from "expo-router";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import {
  Alert,
  Button,
  Text,
  TextInput,
  View,
} from "react-native";




export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  async function handleAuth() {
    try {
      let userCredential;

      if (isSignup) {
  userCredential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
        } else {
          userCredential =
          await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
}

router.replace("/(tabs)");
    } catch (error) {
      console.log("Auth error:", error);

      Alert.alert(
        isSignup ? "Signup failed" : "Login failed",
        isSignup
          ? "Could not create account."
          : "Check your email and password."
      );
    }
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#f5f7fb",
      }}
    >
      <View
        style={{
          backgroundColor: "white",
          padding: 24,
          borderRadius: 16,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
            marginBottom: 8,
            textAlign: "center",
          }}
        >
          {isSignup ? "Sign Up" : "Login"}
        </Text>

        <Text
          style={{
            fontSize: 14,
            color: "#666",
            textAlign: "center",
            marginBottom: 24,
          }}
        >
          {isSignup
            ? "Create an account to use the app"
            : "Sign in to view and upload your images"}
        </Text>

        <TextInput
          placeholder="Email"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 14,
            marginBottom: 12,
            backgroundColor: "#fafafa",
          }}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 14,
            marginBottom: 20,
            backgroundColor: "#fafafa",
          }}
        />

        <Button
          title={isSignup ? "Sign Up" : "Login"}
          onPress={handleAuth}
        />

        <View style={{ marginTop: 12 }}>
          <Button
            title={
              isSignup
                ? "Already have an account? Login"
                : "Need an account? Sign Up"
            }
            onPress={() => setIsSignup(!isSignup)}
          />
        </View>
      </View>
    </View>
  );
}