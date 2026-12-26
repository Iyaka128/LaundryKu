import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { registerForPushNotifications } from '../services/notificationService';

export default function PushScreen() {
  const [token, setToken] = useState('');
  const [loading, setLoading] = useState(false);
  const getToken = async () => {
    try { setLoading(true); const value = await registerForPushNotifications(); setToken(value); }
    catch (e) { Alert.alert('Gagal mengambil Push Token', e instanceof Error ? e.message : String(e)); }
    finally { setLoading(false); }
  };
  const copyToken = async () => {
    if (!token) return;
    Alert.alert('Expo Push Token', 'Tekan dan tahan token untuk menyalin teks yang dapat dipilih.');
  };
  const btn = { backgroundColor: '#2563EB', padding: 15, borderRadius: 10, alignItems: 'center' as const, marginTop: 14 };
  return <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FB' }} contentContainerStyle={{ padding: 20 }}>
    <Text style={{ fontSize: 25, fontWeight: 'bold', color: '#17324D' }}>Remote Push Notification</Text>
    <Text style={{ color: '#64748B', marginTop: 8 }}>Daftarkan perangkat dan ambil Expo Push Token untuk pengujian melalui Expo Push Service.</Text>
    <Pressable disabled={loading} style={btn} onPress={getToken}><Text style={{ color: 'white', fontWeight: 'bold' }}>{loading ? 'Memproses...' : 'Minta Izin & Ambil Push Token'}</Text></Pressable>
    <View style={{ backgroundColor: 'white', padding: 15, borderRadius: 12, marginTop: 20 }}>
      <Text style={{ fontWeight: 'bold', color: '#17324D' }}>Expo Push Token</Text>
      <Text selectable style={{ color: '#334155', marginTop: 10, fontSize: 12 }}>{token || 'Token belum diambil.'}</Text>
      <Pressable disabled={!token} style={[btn, { backgroundColor: '#0F766E' }]} onPress={copyToken}><Text style={{ color: 'white', fontWeight: 'bold' }}>Salin Token</Text></Pressable>
    </View>
    <View style={{ backgroundColor: '#E0F2FE', padding: 15, borderRadius: 12, marginTop: 18 }}>
      <Text style={{ fontWeight: 'bold', color: '#075985' }}>Cara menguji Remote Push</Text>
      <Text style={{ color: '#0C4A6E', marginTop: 8 }}>1. Jalankan aplikasi pada perangkat fisik melalui development/production build.
2. Ambil dan salin token di atas.
3. Buka https://expo.dev/notifications.
4. Tempel token, isi judul dan isi pesan, lalu kirim.
5. Uji saat aplikasi foreground, background, dan setelah ditutup.</Text>
    </View>
  </ScrollView>;
}
