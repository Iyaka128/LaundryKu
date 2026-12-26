
import { Link, router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";

import { useAuth } from "../../context/AuthContext";

export default function RegisterScreen() {
  const { signUp } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert("Perhatian", "Email dan password wajib diisi.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Perhatian", "Password minimal 6 karakter.");
      return;
    }

    try {
      setLoading(true);

      await signUp(cleanEmail, password);

      Alert.alert(
        "Pendaftaran berhasil",
        "Silakan periksa email untuk konfirmasi jika diminta oleh Supabase.",
        [
          {
            text: "OK",
            onPress: () => router.replace("./(auth)/login"),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        "Pendaftaran gagal",
        error instanceof Error ? error.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F4F7FB" }}>
      <Text style={{ fontSize: 30, fontWeight: "bold", color: "#17324D" }}>
        Buat Akun LaundryKu
      </Text>

      <Text style={{ color: "#64748B", marginTop: 8, marginBottom: 24 }}>
        Daftarkan akun untuk mulai menggunakan LaundryKu.
      </Text>

      <Text style={{ fontWeight: "600", marginBottom: 6 }}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Masukkan email"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        style={{
          backgroundColor: "white",
          padding: 14,
          borderRadius: 10,
          marginBottom: 16,
          borderWidth: 1,
          borderColor: "#CBD5E1",
        }}
      />

      <Text style={{ fontWeight: "600", marginBottom: 6 }}>Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Minimal 6 karakter"
        secureTextEntry
        autoCapitalize="none"
        style={{
          backgroundColor: "white",
          padding: 14,
          borderRadius: 10,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: "#CBD5E1",
        }}
      />

      <Pressable
        onPress={handleRegister}
        disabled={loading}
        style={{
          backgroundColor: "#2563EB",
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={{ color: "white", fontWeight: "bold" }}>
            Daftar
          </Text>
        )}
      </Pressable>

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
        <Text>Sudah punya akun? </Text>
        <Link href="./login" style={{ color: "#2563EB", fontWeight: "bold" }}>
          Login
        </Link>
      </View>
    </View>
  );
}
