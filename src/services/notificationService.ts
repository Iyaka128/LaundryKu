import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function requestNotificationPermission() {
  const current = await Notifications.getPermissionsAsync();
  let status = current.status;
  if (status !== 'granted') {
    const requested = await Notifications.requestPermissionsAsync();
    status = requested.status;
  }
  if (status !== 'granted') throw new Error('Izin notifikasi belum diberikan.');
  return true;
}

export async function configureAndroidNotificationChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('laundryku-updates', {
      name: 'Pembaruan LaundryKu',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#2563EB',
      sound: 'default',
    });
  }
}

export async function registerForPushNotifications() {
  if (!Device.isDevice) {
    throw new Error(
      'Push Token harus diambil dari perangkat fisik, bukan emulator.'
    );
  }

  await requestNotificationPermission();

  const projectId =
    Constants.easConfig?.projectId ??
    Constants.expoConfig?.extra?.eas?.projectId;

  if (!projectId) {
    throw new Error('EAS projectId belum dikonfigurasi.');
  }

  const token = await Notifications.getExpoPushTokenAsync({ projectId });
  return token.data;
}

export async function scheduleDailyLaundryReminder() {
  await Notifications.requestPermissionsAsync();

  const notificationId =
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'LaundryKu - Pengingat Harian',
        body: 'Jangan lupa cek status laundry kamu hari ini!',
        data: {
          screen: '/customer',
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 15,
        repeats: true,
      },
    });

  return notificationId;
}
//      trigger: {
//        type: Notifications.SchedulableTriggerInputTypes.DAILY,
//        hour: 18,
//        minute: 0,
//      },
//    });
//
//  return notificationId;
//}

//export async function cancelLaundryReminder(
//  notificationId: string
//) {
//  await Notifications.cancelScheduledNotificationAsync(
//    notificationId
//  );
//}

export async function cancelLaundryReminder(
  notificationId: string
) {
  await Notifications.cancelScheduledNotificationAsync(
    notificationId
  );
}

export async function scheduleFiveSecondReminder() {
  await requestNotificationPermission();
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'LaundryKu',
      body: 'Pengingat pengujian 5 detik berhasil.',
      sound: 'default',
      data: { screen: '/customer', source: 'five-second-test' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
      ...(Platform.OS === 'android' ? { channelId: 'laundryku-updates' } : {}),
    },
  });
}
