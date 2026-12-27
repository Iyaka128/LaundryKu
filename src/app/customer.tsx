import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import type { Customer } from "../types/customer";
import { fetchCustomers } from "../services/customerService";

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const loadCustomers = async () => {
    try { setLoading(true); setError(""); const data = await fetchCustomers(); setCustomers(data); }
    catch (err) { setError(err instanceof Error ? err.message : "Terjadi kesalahan saat mengambil data."); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadCustomers(); }, []);
  return (
    <View style={{ flex: 1, backgroundColor: "#F5F8FC", paddingHorizontal: 20, paddingTop: 22 }}>
      <Text style={{ fontSize: 27, fontWeight: "800", color: "#102A43", letterSpacing: -0.5 }}>Daftar Pelanggan</Text>
      <Text style={{ color: "#718096", marginTop: 7, marginBottom: 20, fontSize: 13 }}>Data nama dan email pelanggan dari API.</Text>
      {loading ? <View style={{ alignItems: "center", marginTop: 30 }}><ActivityIndicator size="large" color="#1769E0" /><Text style={{ marginTop: 10, color: "#718096" }}>Mengambil data pelanggan...</Text></View>
      : error ? <View style={{ backgroundColor: "#FFF0F0", padding: 16, borderRadius: 16 }}><Text style={{ color: "#B42318" }}>{error}</Text><Pressable onPress={loadCustomers} style={{ backgroundColor: "#1769E0", padding: 14, borderRadius: 12, marginTop: 15, alignItems: "center" }}><Text style={{ color: "#FFFFFF", fontWeight: "700" }}>Coba Lagi</Text></Pressable></View>
      : <FlatList data={customers} keyExtractor={(item) => item.id.toString()} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 18 }} renderItem={({ item }) => (
        <View style={{ backgroundColor: "#FFFFFF", padding: 17, borderRadius: 17, marginBottom: 12, borderWidth: 1, borderColor: "#EAF0F6" }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: "#E8F2FF", alignItems: "center", justifyContent: "center", marginRight: 12 }}><Text style={{ color: "#1769E0", fontWeight: "800", fontSize: 17 }}>{item.name.charAt(0)}</Text></View>
            <View style={{ flex: 1 }}><Text style={{ fontSize: 16, fontWeight: "800", color: "#183B56" }}>{item.name}</Text><Text style={{ color: "#8494A7", fontSize: 12, marginTop: 3 }}>@{item.username}</Text></View>
          </View>
          <Text style={{ color: "#718096", marginTop: 13, fontSize: 13 }}>{item.email}</Text>
        </View>
      )} />}
      <Pressable onPress={() => router.back()} style={{ backgroundColor: "#EAF1FA", padding: 14, borderRadius: 13, alignItems: "center", marginBottom: 18 }}><Text style={{ color: "#24527A", fontWeight: "700" }}>Kembali</Text></Pressable>
    </View>
  );
}