import { getImages } from "@/src/api";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from "react-native";

export default function GalleryScreen() {
  const [images, setImages] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      async function loadImages() {
        try {
          const data = await getImages();
          setImages(data);
        } catch (err) {
          console.log("Error loading images:", err);
        }
      }

      loadImages();
    }, [])
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f5f7fb",
        padding: 16,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "700",
          marginBottom: 8,
        }}
      >
        Gallery
      </Text>

      <Text
        style={{
          fontSize: 14,
          color: "#666",
          marginBottom: 16,
        }}
      >
        Your uploaded images
      </Text>

      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/image/[id]",
                params: { id: item.id },
              })
            }
            style={{
              width: "48%",
              backgroundColor: "white",
              borderRadius: 16,
              padding: 10,
              marginBottom: 16,
              shadowColor: "#000",
              shadowOpacity: 0.08,
              shadowRadius: 8,
              shadowOffset: {
                width: 0,
                height: 4,
              },
              elevation: 4,
            }}
          >
            <Image
              source={{ uri: item.image_url }}
              style={{
                width: "100%",
                height: 140,
                borderRadius: 12,
                marginBottom: 10,
              }}
              resizeMode="cover"
            />

            <Text
              numberOfLines={1}
              style={{
                fontWeight: "700",
                marginBottom: 4,
              }}
            >
              {item.label}
            </Text>

            <Text
              style={{
                color: "#666",
                fontSize: 13,
              }}
            >
              {(item.confidence * 100).toFixed(1)}%
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}