import { useAuth } from "@/hooks/useAuth";
import { Redirect, Tabs } from "expo-router";

export default function TabLayout() {
  const { user, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return <Redirect href="/login"/>;
  }

  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{ title: "Upload" }}
      />
      <Tabs.Screen
        name="explore"
        options={{ title: "Gallery" }}
      />
    </Tabs>
  );
}