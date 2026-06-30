import { deleteImage, getImages } from "@/src/api";
import {
  router,
  Stack,
  useLocalSearchParams,
} from "expo-router";

import { useEffect, useState } from "react";

import {
  Button,
  Image,
  Text,
  View,
} from "react-native";

export default function ImageDetail() {
  const { id } = useLocalSearchParams();

  const [image, setImage] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const images = await getImages();

      const found = images.find(
        (img: any) => img.id === id
      );

      setImage(found);
    }

    load();
  }, [id]);

  if (!image) return <Text>Loading...</Text>;

  return (
    <>
      <Stack.Screen
        options={{
          title: "",
          headerBackTitle: "Gallery",
        }}
      />

      <View style={{ padding: 20 }}>
        <Image
          source={{ uri: image.image_url }}
          style={{ width: 300, height: 300 }}
        />

        <Text>Label: {image.label}</Text>

        <Text>
          Confidence:{" "}
          {(image.confidence * 100).toFixed(1)}%
        </Text>

        <Text>
          Date: {image.created_at.split("T")[0]}
        </Text>

        <Button
          title="Delete"
          onPress={async () => {
            try {
              await deleteImage(image.id);
              router.back();
            } catch (err) {
              console.log("Delete error:", err);
            }
          }}
        />
      </View>
    </>
  );
}