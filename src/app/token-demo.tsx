
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import { useAuth } from "../context/AuthContext";
import {
  saveToken,
  getToken,
  deleteToken,
} from "../services/tokenManager";

export default function TokenDemoScreen() {
  const { session } = useAuth();

  const [storedToken, setStoredToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);

      const accessToken = session?.access_token;

      if (!accessToken) {
        Alert.alert("Gagal", "Tidak ada access token. Silakan login.");
        return;
      }

      await saveToken(accessToken);
      Alert.alert("Berhasil", "Token berhasil disimpan.");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Gagal menyimpan token."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetrieve = async () => {
    try {
      setLoading(true);

      const token = await getToken();
      setStoredToken(token);

      if (!token) {
        Alert.alert("Informasi", "Belum ada token tersimpan.");
      }
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Gagal mengambil token."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);

      await deleteToken();
      setStoredToken(null);

      Alert.alert("Berhasil", "Token berhasil dihapus.");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Gagal menghapus token."
      );
    } finally {
      setLoading(false);
    }
  };

  const buttonStyle = {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    alignItems: "center" as const,
    marginTop: 12,
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#F4F7FB" }}>
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 26, fontWeight: "bold", color: "#17324D" }}>
          Secure Token Manager
        </Text>

        <Text style={{ color: "#64748B", marginTop: 8 }}>
          Demonstrasi penyimpanan JWT menggunakan Expo SecureStore.
        </Text>

        <Pressable
          style={buttonStyle}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Simpan Token
          </Text>
        </Pressable>

        <Pressable
          style={buttonStyle}
          onPress={handleRetrieve}
          disabled={loading}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Ambil Token
          </Text>
        </Pressable>

        <Pressable
          style={[buttonStyle, { backgroundColor: "#DC2626" }]}
          onPress={handleDelete}
          disabled={loading}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Hapus Token
          </Text>
        </Pressable>

        {loading && (
          <ActivityIndicator
            size="large"
            color="#2563EB"
            style={{ marginTop: 20 }}
          />
        )}

        <View
          style={{
            backgroundColor: "white",
            padding: 16,
            borderRadius: 12,
            marginTop: 24,
          }}
        >
          <Text style={{ fontSize: 17, fontWeight: "bold" }}>
            Token Tersimpan
          </Text>

          <Text
            selectable
            style={{
              color: "#334155",
              marginTop: 12,
              fontSize: 12,
            }}
          >
            {storedToken ?? "Belum ada token yang diambil."}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
