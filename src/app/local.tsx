import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { configureAndroidNotificationChannel } from '../services/notificationService';
import {
  requestNotificationPermission,
  scheduleDailyLaundryReminder,
  scheduleFiveSecondReminder,
} from '../services/notificationService';

const button = { backgroundColor: '#2563EB', padding: 15, borderRadius: 10, marginTop: 12, alignItems: 'center' as const };
const label = { color: '#FFFFFF', fontWeight: 'bold' as const };

export default function LocalNotificationScreen() {
  const [lastId, setLastId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (
  task: () => Promise<unknown>,
  success: string
) => {
  try {
    setBusy(true);
    await task();
    Alert.alert('Berhasil', success);
  } catch (e) {
    Alert.alert(
      'Gagal',
      e instanceof Error ? e.message : String(e)
    );
  } finally {
    setBusy(false);
  }
};

  const sendNow = () => run(async () => {
    await requestNotificationPermission();
    await Notifications.scheduleNotificationAsync({ content: { title: 'LaundryKu', body: 'Ini adalah tes Local Notification.', sound: 'default', data: { screen: '/customer', source: 'instant-test' } }, trigger: null });
  }, 'Notifikasi langsung telah dikirim.');

  const scheduleFive = () => run(async () => setLastId(await scheduleFiveSecondReminder()), 'Notifikasi dijadwalkan 5 detik lagi.');
  const scheduleDaily = () => run(async () => setLastId(await scheduleDailyLaundryReminder()), 'Pengingat harian dijadwalkan pukul 12.00.');
  const cancelOne = () => run(async () => {
    if (!lastId) throw new Error('Belum ada ID notifikasi yang tersimpan pada sesi ini.');
    await Notifications.cancelScheduledNotificationAsync(lastId);
    setLastId(null);
  }, 'Notifikasi terpilih berhasil dibatalkan.');
  const cancelAll = () => run(async () => {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.dismissAllNotificationsAsync();
    setLastId(null);
  }, 'Semua notifikasi terjadwal dibatalkan dan notifikasi aktif dibersihkan.');

  return <ScrollView style={{ flex: 1, backgroundColor: '#F4F7FB' }} contentContainerStyle={{ padding: 20 }}>
    <Text style={{ fontSize: 25, fontWeight: 'bold', color: '#17324D' }}>Local Notifications</Text>
    <Text style={{ color: '#64748B', marginTop: 8 }}>Pengujian notifikasi lokal LaundryKu (Codelab 1 dan 2).</Text>
    <Pressable disabled={busy} style={button} onPress={sendNow}><Text style={label}>Tes Notifikasi Sekarang</Text></Pressable>
    <Pressable disabled={busy} style={button} onPress={scheduleFive}><Text style={label}>Jadwalkan Notifikasi 5 Detik</Text></Pressable>
    <Pressable disabled={busy} style={button} onPress={scheduleDaily}><Text style={label}>Aktifkan Pengingat Harian 12.00</Text></Pressable>
    <Pressable disabled={busy} style={[button, { backgroundColor: '#0F766E' }]} onPress={cancelOne}><Text style={label}>Batalkan Notifikasi Terpilih</Text></Pressable>
    <Pressable disabled={busy} style={[button, { backgroundColor: '#B91C1C' }]} onPress={cancelAll}><Text style={label}>Hentikan Semua Notifikasi Terjadwal</Text></Pressable>
    <Text selectable style={{ color: '#475569', marginTop: 16 }}>ID terakhir: {lastId ?? 'Belum ada'}</Text>
    <Pressable style={[button, { backgroundColor: '#17324D' }]} onPress={() => router.back()}><Text style={label}>Kembali</Text></Pressable>
  </ScrollView>;
}
