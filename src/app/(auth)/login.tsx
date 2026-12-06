
import { Link } from "expo-router";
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

export default function LoginScreen() {
  const { signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      Alert.alert("Perhatian", "Email dan password wajib diisi.");
      return;
    }

    try {
      setLoading(true);
      await signIn(cleanEmail, password);
    } catch (error) {
      Alert.alert(
        "Login gagal",
        error instanceof Error ? error.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#F4F7FB" }}>
      <Text style={{ fontSize: 32, fontWeight: "bold", color: "#17324D" }}>
        LaundryKu
      </Text>

      <Text style={{ color: "#64748B", marginTop: 8, marginBottom: 24 }}>
        Login untuk melanjutkan ke aplikasi.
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
        placeholder="Masukkan password"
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
        onPress={handleLogin}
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
            Login
          </Text>
        )}
      </Pressable>

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
        <Text>Belum punya akun? </Text>
        <Link href="./register" style={{ color: "#2563EB", fontWeight: "bold" }}>
          Daftar
        </Link>
      </View>
    </View>
  );
}
