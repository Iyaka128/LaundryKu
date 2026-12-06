
import { useEffect } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";
import { Stack, router, useSegments } from "expo-router";

import { LaundryProvider } from "../context/LaundryContext";
import { AuthProvider, useAuth } from "../context/AuthContext";

function RootNavigator() {
  const { user, loading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (loading) return;

    const firstSegment = segments[0] as string;
    const inAuthGroup = firstSegment === "(auth)";

    if (!user && !inAuthGroup) { // Protection Guard
      router.replace("./(auth)/login");
    } else if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, loading, segments]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <Stack>
      <Stack.Screen
        name="(auth)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="index"
        options={{ title: "LaundryKu" }}
      />

      <Stack.Screen
        name="explore"
        options={{ title: "Explore" }}
      />

      <Stack.Screen
        name="customers"
        options={{ title: "Daftar Pelanggan" }}
      />

      <Stack.Screen
  name="token-demo"
  options={{ title: "Secure Token Manager" }}
/>

      <Stack.Screen
        name="laundry/[id]"
        options={{ title: "Detail Cucian" }}
      />
    </Stack>

  
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <LaundryProvider>
        <RootNavigator />
      </LaundryProvider>
    </AuthProvider>
  );
}
