# LaundryKu — Implementasi Modul 6 Push Notification

## Fitur yang ditambahkan
- `src/app/local.tsx`: notifikasi langsung, pengingat harian pukul 12.00, notifikasi 5 detik, pembatalan berdasarkan ID, dan tombol pembatalan semua jadwal.
- `src/app/push.tsx`: meminta izin dan mengambil Expo Push Token dari perangkat fisik.
- `src/services/notificationService.ts`: permission, Android notification channel, token registration, dan fungsi penjadwalan.
- `src/app/_layout.tsx`: foreground handler, notification received listener, notification response listener, cold-start response, dan routing payload.
- Tombol akses Local Notifications dan Push Notifications di halaman Home.

## Instalasi dependensi
Jalankan di root proyek:

```bash
npm install
npx expo install expo-notifications expo-device expo-constants
```

`expo-device` dan `expo-constants` sudah ada di package proyek. Perintah di atas memastikan versi `expo-notifications` sesuai dengan versi Expo SDK yang terpasang.

## Konfigurasi EAS
1. Pastikan `app.json` menggunakan `android.package` yang sama dengan aplikasi Android di Firebase: `com.laundryku.app`.
2. Hubungkan folder proyek ini ke project EAS yang benar dengan `eas init` bila belum terhubung.
3. Pastikan konfigurasi `expo.extra.eas.projectId` terisi oleh EAS. Push Token screen membacanya dari `Constants.easConfig` atau `Constants.expoConfig.extra.eas.projectId`.
4. Service Account Key FCM V1 sudah pernah diunggah pada project EAS sebelumnya menurut catatan pengerjaan. Pastikan key tersebut terpasang pada project EAS yang benar-benar dipakai oleh folder ini.
5. Buat development/preview build Android dan instal pada perangkat fisik. Push remote perlu diuji pada build native, bukan mengandalkan Expo Go.

## Uji Local Notifications
1. Buka Home > Local Notifications.
2. Uji notifikasi langsung.
3. Jadwalkan notifikasi 5 detik.
4. Jadwalkan pengingat harian pukul 12.00.
5. Uji pembatalan notifikasi terpilih.
6. Tombol merah membatalkan semua jadwal lokal aplikasi (termasuk pengingat harian) dan membersihkan notifikasi yang sedang tampil.

## Uji Remote Push
1. Buka Home > Push Token & Remote Notifications pada perangkat fisik.
2. Tekan Minta Izin & Ambil Push Token.
3. Salin token yang ditampilkan.
4. Buka https://expo.dev/notifications dan kirim pesan ke token tersebut.
5. Uji foreground, background, dan cold start.

Contoh data JSON untuk routing:

```json
{
  "screen": "/customer",
  "orderId": "ORD-001",
  "status": "completed"
}
```

Saat notifikasi ditekan, `screen` `/customer`, `/`, atau `/explore` diarahkan ke rute internal yang diizinkan. Payload lain diarahkan ke Home sebagai fallback.

## Catatan keamanan
- Jangan masukkan Firebase Admin SDK Service Account JSON, private key, atau `.env` ke ZIP/repository.
- Service Account Key FCM V1 diunggah ke EAS Credentials, bukan dibundel ke aplikasi.
- Token notifikasi adalah identifier perangkat; jangan dipublikasikan tanpa kebutuhan.

## Batas verifikasi
Kode sudah ditambahkan ke source. Build, pengambilan token pada perangkat, dan pengiriman Remote Push harus diuji di komputer/perangkat pemilik proyek setelah instalasi dependensi dan konfigurasi EAS. Keberhasilan build sebelumnya dari project/slug lain tidak otomatis membuktikan build folder ini.
