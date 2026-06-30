import { uploadImage } from "@/src/api";
import { auth } from "@/src/firebase";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { useState } from "react";
import {
  Alert,
  Button,
  Image,
  Text,
  View,
} from "react-native";

export default function UploadScreen() {
  const [selectedUri, setSelectedUri] =
    useState<string | null>(null);

  const [result, setResult] = useState<any>(null);

  async function pickImage() {
    console.log("pickImage started");

    const result =
      await ImagePicker.launchImageLibraryAsync();

    console.log("picker result:", result);

    if (result.canceled) return;

    const uri = result.assets[0].uri;

    setSelectedUri(uri);
    setResult(null);

    try {
      console.log("about to call uploadImage");

      const response = await uploadImage(uri);

      console.log("uploadImage returned:", response);

      setResult(response.result);
    } catch (error) {
      console.log("Upload error:", error);

      Alert.alert(
        "Upload failed",
        "Please try another image."
      );
    }
  }

  async function handleSignOut() {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      console.log("Sign out error:", error);
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f5f7fb",
        padding: 20,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            fontSize: 28,
            fontWeight: "700",
          }}
        >
          Upload
        </Text>

        <Button
          title="Sign Out"
          onPress={handleSignOut}
        />
      </View>

      <Text
        style={{
          fontSize: 14,
          color: "#666",
          marginBottom: 20,
        }}
      >
        Choose an image and get an AI/Real prediction
      </Text>

      <View
        style={{
          backgroundColor: "white",
          borderRadius: 16,
          padding: 20,
          shadowColor: "#000",
          shadowOpacity: 0.08,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          elevation: 4,
        }}
      >
        <Button title="Choose Image" onPress={pickImage} />

        {selectedUri && (
          <Image
            source={{ uri: selectedUri }}
            style={{
              width: "100%",
              height: 260,
              borderRadius: 12,
              marginTop: 20,
            }}
            resizeMode="cover"
          />
        )}

        {result && (
          <View
            style={{
              marginTop: 20,
              padding: 16,
              borderRadius: 12,
              backgroundColor: "#f1f5ff",
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "700",
                marginBottom: 6,
              }}
            >
              Result
            </Text>

            <Text
              style={{
                fontSize: 16,
                marginBottom: 4,
              }}
            >
              Label: {result.label}
            </Text>

            <Text style={{ fontSize: 16 }}>
              Confidence:{" "}
              {(result.confidence * 100).toFixed(1)}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}