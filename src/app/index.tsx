import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View, Alert } from "react-native";
import { router, Link } from "expo-router";

import LaundryCard from "../components/LaundryCard";
import { useLaundry } from "../context/LaundryContext";
import { laundryStyles as styles } from "../styles/laundry";
import type { Customer } from "../types/customer";
import { fetchCustomers, fetchCustomersWithPromise } from "../services/customerService";
import { useAuth } from "../context/AuthContext";

function ActionTile({ title, subtitle, icon, color, onPress }: { title: string; subtitle: string; icon: string; color: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ flex: 1, minHeight: 104, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 15, borderWidth: 1, borderColor: "#EAF0F6", opacity: pressed ? 0.78 : 1 })}>
      <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: color + "18", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
        <Text style={{ fontSize: 19 }}>{icon}</Text>
      </View>
      <Text style={{ color: "#183B56", fontWeight: "700", fontSize: 13 }}>{title}</Text>
      <Text style={{ color: "#8494A7", fontSize: 11, marginTop: 4 }}>{subtitle}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { items } = useLaundry();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const { user, signOut } = useAuth();
  const totalPieces = items.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = async () => {
    try { await signOut(); }
    catch (error) { Alert.alert("Logout gagal", error instanceof Error ? error.message : "Terjadi kesalahan."); }
  };

  async function loadCustomers() {
    try {
      setIsLoading(true); setErrorMessage(null);
      const data = await fetchCustomers();
      setCustomers(data.slice(0, 5));
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Terjadi kesalahan tidak dikenal.");
    } finally { setIsLoading(false); }
  }

  useEffect(() => { void loadCustomers(); }, []);

  function refreshCustomers() {
    setIsLoading(true); setErrorMessage(null);
    fetchCustomersWithPromise()
      .then((data) => setCustomers(data.slice(0, 5)))
      .catch((error: unknown) => setErrorMessage(error instanceof Error ? error.message : "Gagal memuat data pelanggan."))
      .finally(() => setIsLoading(false));
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 36 }} showsVerticalScrollIndicator={false}>
      <View style={{ paddingHorizontal: 20, paddingTop: 22 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
          <View>
            <Text style={{ color: "#1769E0", fontSize: 12, fontWeight: "800", letterSpacing: 1.2 }}>LAUNDRY MANAGEMENT</Text>
            <Text style={styles.title}>LaundryKu <Text>🫧</Text></Text>
            <Text style={{ color: "#718096", marginTop: 4, fontSize: 13 }}>Pantau cucianmu dengan mudah.</Text>
          </View>
          <Pressable onPress={handleLogout} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: "#EAF1FA", alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>↪</Text>
          </Pressable>
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>RINGKASAN CUCIAN</Text>
          <Text style={styles.summaryNumber}>{items.length} jenis cucian</Text>
          <View style={{ height: 1, backgroundColor: "#FFFFFF35", marginVertical: 13 }} />
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={styles.summaryLabel}>Total pakaian</Text>
            <Text style={{ color: "#FFFFFF", fontSize: 18, fontWeight: "800" }}>{totalPieces} buah</Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <Text style={styles.sectionTitle}>Akses cepat</Text>
          <Text style={{ color: "#8A9AAF", fontSize: 11 }}>Halo, {user?.email?.split("@")[0] ?? "Pengguna"}</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 11, marginBottom: 11 }}>
          <ActionTile title="Lokasi" subtitle="Lokasi saat ini" icon="📍" color="#1769E0" onPress={() => router.push("./location")} />
          <ActionTile title="Kamera" subtitle="Akses kamera" icon="📷" color="#0F9D82" onPress={() => router.push("./camera")} />
          <ActionTile title="Perangkat" subtitle="Info perangkat" icon="📱" color="#8756C8" onPress={() => router.push("./device-info")} />
        </View>
        <View style={{ flexDirection: "row", gap: 11, marginBottom: 22 }}>
          <ActionTile title="Notifikasi" subtitle="Pengingat lokal" icon="🔔" color="#D68A20" onPress={() => router.push("/local")} />
          <ActionTile title="Push" subtitle="Remote notification" icon="📨" color="#1769E0" onPress={() => router.push("/push")} />
          <ActionTile title="Token aman" subtitle="Secure manager" icon="🔐" color="#0F9D82" onPress={() => router.push("./token-demo")} />
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
          <Text style={styles.sectionTitle}>Daftar Cucian</Text>
          <Text style={{ color: "#8A9AAF", fontSize: 12 }}>{items.length} item</Text>
        </View>
        {items.map((item) => <LaundryCard key={item.id} laundry={item} />)}

        <View style={{ marginTop: 16 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={styles.sectionTitle}>Data Pelanggan</Text>
            <Pressable onPress={() => router.push("/customer")}><Text style={{ color: "#1769E0", fontSize: 12, fontWeight: "700" }}>Lihat semua →</Text></Pressable>
          </View>
          <Text style={{ color: "#8494A7", fontSize: 12, marginTop: -5, marginBottom: 13 }}>Contoh data eksternal dari API.</Text>
          {isLoading ? (
            <View style={{ padding: 22, alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16 }}>
              <ActivityIndicator size="large" color="#1769E0" />
              <Text style={{ marginTop: 8, color: "#8494A7", fontSize: 12 }}>Mengambil data pelanggan...</Text>
            </View>
          ) : errorMessage ? (
            <View style={{ backgroundColor: "#FFF0F0", padding: 15, borderRadius: 16 }}>
              <Text style={{ color: "#B42318", marginBottom: 10 }}>{errorMessage}</Text>
              <Pressable onPress={refreshCustomers} style={styles.button}><Text style={styles.buttonText}>Coba Lagi</Text></Pressable>
            </View>
          ) : (
            <>
              {customers.map((customer) => (
                <View key={customer.id} style={{ backgroundColor: "#FFFFFF", borderRadius: 16, borderWidth: 1, borderColor: "#EAF0F6", padding: 15, marginBottom: 10 }}>
                  <Text style={styles.itemName}>{customer.name}</Text>
                  <Text style={styles.quantity}>{customer.email}</Text>
                  <Text style={{ color: "#8494A7", fontSize: 12 }}>Telepon: {customer.phone}</Text>
                  <Text style={{ color: "#8494A7", fontSize: 12, marginTop: 3 }}>Perusahaan: {customer.company.name}</Text>
                </View>
              ))}
              <Pressable onPress={refreshCustomers} style={styles.secondaryButton}><Text style={styles.secondaryButtonText}>Muat Ulang Data API</Text></Pressable>
            </>
          )}
        </View>
      </View>
    </ScrollView>
  );
}