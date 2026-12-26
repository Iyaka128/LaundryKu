import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
  Alert,
} from "react-native";

import LaundryCard from "../components/LaundryCard";
import { useLaundry } from "../context/LaundryContext";
import { laundryStyles as styles } from "../styles/laundry";
import type { Customer } from "../types/customer";
import {
  fetchCustomers,
  fetchCustomersWithPromise,
} from "../services/customerService";

import { router } from "expo-router";
import { useAuth } from "../context/AuthContext";
import { Link } from "expo-router";

export default function HomeScreen() {
  const { items } = useLaundry();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const { user, signOut } = useAuth(); //MODULE 4
  const handleLogout = async () => {
  try {
    await signOut();
  } catch (error) {
    Alert.alert(
      "Logout gagal",
      error instanceof Error ? error.message : "Terjadi kesalahan."
    );
  }
};

  const totalPieces = items.reduce(
    (total, item) => total + item.quantity,
    0
  );


  async function loadCustomers() {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      const data = await fetchCustomers();
      setCustomers(data.slice(0, 5));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Terjadi kesalahan tidak dikenal."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadCustomers();
  }, []);

  function refreshCustomers() {
    setIsLoading(true);
    setErrorMessage(null);

    fetchCustomersWithPromise()
      .then((data) => {
        setCustomers(data.slice(0, 5));
      })
      .catch((error: unknown) => {
        setErrorMessage(
          error instanceof Error ? error.message : "Gagal memuat data pelanggan."
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🧺 LaundryKu</Text>
        <Text style={styles.subtitle}>
          Pantau cucianmu dengan mudah.
        </Text>

        <View style={styles.summary}>
          <Text style={styles.summaryLabel}>Total jenis cucian</Text>
          <Text style={styles.summaryNumber}>{items.length} jenis</Text>
          <Text style={styles.summaryLabel}>
            Total pakaian: {totalPieces} buah
          </Text>
        </View>

        <View style={{ gap: 10, marginBottom: 20 }}>
          <Pressable onPress={() => router.push('/local')} style={{ backgroundColor: '#2563EB', padding: 14, borderRadius: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Local Notifications</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/push')} style={{ backgroundColor: '#0F766E', padding: 14, borderRadius: 10, alignItems: 'center' }}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Push Token & Remote Notifications</Text>
          </Pressable>
        </View>

        <Link
        href="./token-demo"
        style={{
          backgroundColor: "#17324D",
          color: "white",
          padding: 14,
          borderRadius: 10,
          textAlign: "center",
          marginBottom: 20,
          }}
        > Buka Secure Token Manager</Link>

        <Pressable
  onPress={handleLogout}
  style={{
    backgroundColor: "#DC2626",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  }}
>
  <Text style={{ color: "white", fontWeight: "bold" }}>
    Logout ({user?.email})
  </Text>
</Pressable>

<View style={{ gap: 10, marginBottom: 22 }}>
  <Pressable onPress={() => router.push("./location")} style={{ backgroundColor: "#2563EB", padding: 14, borderRadius: 10, alignItems: "center" }}>
    <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>Tentukan Lokasi Penjemputan</Text>
  </Pressable>
  <Pressable onPress={() => router.push("./device-info")} style={{ backgroundColor: "#17324D", padding: 14, borderRadius: 10, alignItems: "center" }}>
    <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>Lihat Informasi Perangkat</Text>
  </Pressable>
</View>

<Pressable
        style={styles.button}
        onPress={() => router.push("./camera")}
    >
        <Text style={styles.buttonText}>📷 Camera</Text>
    </Pressable>


        <Text style={styles.sectionTitle}>Daftar Cucian</Text>
        {items.map((item) => (
          <LaundryCard key={item.id} laundry={item} />
        ))}

        <View style={{ marginTop: 18 }}>
          <Text style={styles.sectionTitle}>Data Pelanggan dari API</Text>
          <Text style={{ color: "#64748B", marginBottom: 12 }}>
            Contoh data eksternal untuk latihan API Call Modul 3.
          </Text>

          {isLoading ? (
            <View style={{ padding: 20, alignItems: "center" }}>
              <ActivityIndicator size="large" color="#2563EB" />
              <Text style={{ marginTop: 8, color: "#64748B" }}>
                Mengambil data pelanggan...
              </Text>
            </View>
          ) : errorMessage ? (
            <View style={{ backgroundColor: "#FEE2E2", padding: 14, borderRadius: 12 }}>
              <Text style={{ color: "#991B1B", marginBottom: 10 }}>
                {errorMessage}
              </Text>
              <Pressable onPress={refreshCustomers} style={styles.button}>
                <Text style={styles.buttonText}>Coba Lagi</Text>
              </Pressable>
            </View>
          ) : (
            <>
              {customers.map((customer) => (
                <View
                  key={customer.id}
                  style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 12,
                    borderWidth: 1,
                    borderColor: "#E2E8F0",
                    padding: 14,
                    marginBottom: 10,
                  }}
                >
                  <Text style={styles.itemName}>{customer.name}</Text>
                  <Text style={styles.quantity}>Username: {customer.username}</Text>
                  <Text style={styles.quantity}>Email: {customer.email}</Text>
                  <Text style={styles.quantity}>Telepon: {customer.phone}</Text>
                  <Text style={styles.quantity}>
                    Perusahaan: {customer.company.name}
                  </Text>
                </View>
              ))}
              <Pressable onPress={refreshCustomers} style={styles.button}>
                <Text style={styles.buttonText}>Muat Ulang Data API</Text>
              </Pressable>
            </>
          )}
        </View>
      </View>

      <Pressable
  onPress={() => router.push("/customer")}
  style={{
    backgroundColor: "#17324D",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  }}
>
  <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
    Lihat Daftar Pelanggan
  </Text>
</Pressable>
    </ScrollView>
  );
}
