import { ScrollView, Text, View } from "react-native";
import * as Device from "expo-device";

function InfoRow({ label, value }: { label: string; value: string }) {
  return <View style={{ paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: "#E2E8F0" }}>
    <Text style={{ color: "#64748B", fontSize: 13 }}>{label}</Text>
    <Text style={{ color: "#17324D", fontSize: 16, fontWeight: "600", marginTop: 4 }}>{value}</Text>
  </View>;
}

export default function DeviceInfoScreen() {
  return <ScrollView style={{ flex: 1, backgroundColor: "#F4F7FB" }}
    contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
    <Text style={{ fontSize: 26, fontWeight: "bold", color: "#17324D" }}>Informasi Perangkat</Text>
    <Text style={{ color: "#64748B", marginTop: 8, marginBottom: 20 }}>
      Informasi perangkat yang sedang digunakan untuk menjalankan LaundryKu.
    </Text>
    <View style={{ backgroundColor: "white", paddingHorizontal: 16, borderRadius: 14,
      borderWidth: 1, borderColor: "#E2E8F0" }}>
      <InfoRow label="Manufacturer" value={Device.manufacturer ?? "Tidak tersedia"} />
      <InfoRow label="Model perangkat" value={Device.modelName ?? "Tidak tersedia"} />
      <InfoRow label="Nama sistem operasi" value={Device.osName ?? "Tidak tersedia"} />
      <InfoRow label="Versi sistem operasi" value={Device.osVersion ?? "Tidak tersedia"} />
      <InfoRow label="Jenis perangkat" value={Device.deviceType == null ? "Tidak tersedia" : String(Device.deviceType)} />
      <InfoRow label="Perangkat fisik" value={Device.isDevice ? "Ya" : "Simulator / Emulator"} />
      <InfoRow label="Memori perangkat" value={Device.totalMemory == null ? "Tidak tersedia" : `${(Device.totalMemory / 1024 ** 3).toFixed(2)} GB`} />
    </View>
    <Text style={{ color: "#64748B", fontSize: 12, marginTop: 14 }}>
      Beberapa informasi dapat tidak tersedia bergantung pada platform dan sistem operasi.
    </Text>
  </ScrollView>;
}
