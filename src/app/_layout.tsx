import * as Notifications from 'expo-notifications';
import { Stack, router, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { LaundryProvider } from '../context/LaundryContext';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function routeToNotificationScreen(data: Notifications.NotificationResponse['notification']['request']['content']['data']) {
  const target = typeof data?.screen === 'string' ? data.screen : '/';
  // Batasi tujuan routing ke rute internal aplikasi yang dikenal.
  if (target === '/customer' || target === '/' || target === '/explore') {
    router.push(target as '/' | '/customer' | '/explore');
  } else {
    router.push('/');
  }
}

function RootNavigator() {
  const { user, loading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    const received = Notifications.addNotificationReceivedListener((notification) => {
      // Payload tersedia saat aplikasi sedang aktif; tampilan banner diatur oleh handler.
      console.log('Notifikasi diterima:', notification.request.content.data);
    });
    const response = Notifications.addNotificationResponseReceivedListener((response) => {
      routeToNotificationScreen(response.notification.request.content.data);
    });
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) routeToNotificationScreen(response.notification.request.content.data);
    }).catch((error) => console.warn('Gagal membaca respons notifikasi terakhir:', error));
    return () => { received.remove(); response.remove(); };
  }, []);

  useEffect(() => {
    if (loading) return;
    const firstSegment = segments[0] as string;
    const inAuthGroup = firstSegment === '(auth)';
    if (!user && !inAuthGroup) router.replace('/(auth)/login');
    else if (user && inAuthGroup) router.replace('/');
  }, [user, loading, segments]);

  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color="#2563EB" /></View>;

  return <Stack>
    <Stack.Screen name="(auth)" options={{ headerShown: false }} />
    <Stack.Screen name="index" options={{ title: 'LaundryKu' }} />
    <Stack.Screen name="explore" options={{ title: 'Explore' }} />
    <Stack.Screen name="customer" options={{ title: 'Daftar Pelanggan' }} />
    <Stack.Screen name="token-demo" options={{ title: 'Secure Token Manager' }} />
    <Stack.Screen name="location" options={{ title: 'Lokasi Penjemputan' }} />
    <Stack.Screen name="device-info" options={{ title: 'Informasi Perangkat' }} />
    <Stack.Screen name="camera" options={{ title: 'Camera' }} />
    <Stack.Screen name="local" options={{ title: 'Local Notifications' }} />
    <Stack.Screen name="push" options={{ title: 'Push Notifications' }} />
    <Stack.Screen name="laundry/[id]" options={{ title: 'Detail Cucian' }} />
  </Stack>;
}

export default function RootLayout() {
  return <AuthProvider><LaundryProvider><RootNavigator /></LaundryProvider></AuthProvider>;
}
