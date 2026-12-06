import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";
import { router } from "expo-router";

import type { Customer } from "../types/customer";
import { fetchCustomers } from "../services/customerService";

export default function CustomersScreen() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCustomers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchCustomers();
      setCustomers(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat mengambil data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#F4F7FB", padding: 20 }}>
      <Text
        style={{
          fontSize: 26,
          fontWeight: "bold",
          color: "#17324D",
        }}
      >
        Daftar Pelanggan
      </Text>

      <Text style={{ color: "#64748B", marginTop: 6, marginBottom: 20 }}>
        Data nama dan email pelanggan dari API.
      </Text>

      {loading ? (
        <View style={{ alignItems: "center", marginTop: 30 }}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={{ marginTop: 10 }}>Mengambil data pelanggan...</Text>
        </View>
      ) : error ? (
        <View>
          <Text style={{ color: "#DC2626" }}>{error}</Text>

          <Pressable
            onPress={loadCustomers}
            style={{
              backgroundColor: "#2563EB",
              padding: 14,
              borderRadius: 10,
              marginTop: 15,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
              Coba Lagi
            </Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={customers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                backgroundColor: "#FFFFFF",
                padding: 16,
                borderRadius: 12,
                marginBottom: 12,
                borderWidth: 1,
                borderColor: "#E2E8F0",
              }}
            >
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "bold",
                  color: "#17324D",
                }}
              >
                {item.name}
              </Text>

              <Text style={{ color: "#64748B", marginTop: 8 }}>
                {item.email}
              </Text>
            </View>
          )}
        />
      )}

      <Pressable
        onPress={() => router.back()}
        style={{
          backgroundColor: "#E2E8F0",
          padding: 14,
          borderRadius: 10,
          alignItems: "center",
          marginTop: 12,
        }}
      >
        <Text style={{ color: "#17324D", fontWeight: "bold" }}>
          Kembali
        </Text>
      </Pressable>
    </View>
  );
}