import { useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import * as Location from "expo-location";

export default function LocationScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const getLocation = async () => {
    try {
      setLoading(true);
      setErrorMessage("");
      setLocation(null);

      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== "granted") {
        setErrorMessage("Izin lokasi ditolak. Aktifkan izin lokasi melalui pengaturan perangkat.");
        return;
      }

      const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(current);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Lokasi tidak dapat diambil. Periksa GPS perangkat.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F4F7FB" }}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
      <Text style={{ fontSize: 26, fontWeight: "bold", color: "#17324D" }}>Lokasi Penjemputan</Text>
      <Text style={{ color: "#64748B", marginTop: 8, marginBottom: 20 }}>
        Tentukan titik penjemputan pakaian untuk kurir LaundryKu.
      </Text>
      <Pressable onPress={getLocation} disabled={loading}
        style={{ backgroundColor: "#2563EB", padding: 15, borderRadius: 10,
          alignItems: "center", opacity: loading ? 0.6 : 1 }}>
        <Text style={{ color: "white", fontWeight: "bold" }}>
          {loading ? "Mengambil Lokasi..." : "Gunakan Lokasi Saat Ini"}
        </Text>
      </Pressable>
      {loading && <ActivityIndicator size="large" color="#2563EB" style={{ marginTop: 20 }} />}
      {!!errorMessage && <View style={{ backgroundColor: "#FEE2E2", padding: 14,
        borderRadius: 10, marginTop: 18 }}>
        <Text style={{ color: "#991B1B" }}>{errorMessage}</Text>
      </View>}
      {location && <View style={{ backgroundColor: "white", padding: 18,
        borderRadius: 14, marginTop: 20, borderWidth: 1, borderColor: "#E2E8F0" }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", color: "#17324D" }}>Lokasi berhasil ditemukan</Text>
        <Text style={{ color: "#64748B", marginTop: 14 }}>Latitude</Text>
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#17324D" }}>{location.coords.latitude.toFixed(6)}</Text>
        <Text style={{ color: "#64748B", marginTop: 12 }}>Longitude</Text>
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#17324D" }}>{location.coords.longitude.toFixed(6)}</Text>
        <Text style={{ color: "#64748B", marginTop: 12 }}>Akurasi</Text>
        <Text style={{ fontSize: 16, fontWeight: "600", color: "#17324D" }}>
          {location.coords.accuracy == null ? "Tidak tersedia" : `± ${location.coords.accuracy.toFixed(1)} meter`}
        </Text>
        <Text style={{ color: "#64748B", marginTop: 12 }}>Waktu pengambilan</Text>
        <Text style={{ color: "#17324D" }}>{new Date(location.timestamp).toLocaleString("id-ID")}</Text>
      </View>}
    </ScrollView>
  );
}
