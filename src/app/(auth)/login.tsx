import { Link } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, TextInput, View } from "react-native";
import { useAuth } from "../../context/AuthContext";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async () => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) { Alert.alert("Perhatian", "Email dan password wajib diisi."); return; }
    try { setLoading(true); await signIn(cleanEmail, password); }
    catch (error) { Alert.alert("Login gagal", error instanceof Error ? error.message : "Terjadi kesalahan."); }
    finally { setLoading(false); }
  };
  const field = { backgroundColor: "#F7F9FC", paddingHorizontal: 16, paddingVertical: 15, borderRadius: 14, marginBottom: 18, borderWidth: 1, borderColor: "#E4EBF3", color: "#183B56" as const, fontSize: 15 };
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 25, backgroundColor: "#F5F8FC" }}>
      <View style={{ width: 64, height: 64, borderRadius: 20, backgroundColor: "#1769E0", alignItems: "center", justifyContent: "center", marginBottom: 25 }}>
        <Text style={{ fontSize: 30 }}>🫧</Text>
      </View>
      <Text style={{ fontSize: 32, fontWeight: "800", color: "#102A43", letterSpacing: -0.7 }}>Selamat datang!</Text>
      <Text style={{ color: "#718096", marginTop: 8, marginBottom: 30, fontSize: 14, lineHeight: 21 }}>Masuk ke akun LaundryKu untuk melanjutkan.</Text>
      <Text style={{ color: "#29445D", fontWeight: "700", fontSize: 13, marginBottom: 8 }}>Email</Text>
      <TextInput value={email} onChangeText={setEmail} placeholder="nama@email.com" placeholderTextColor="#A0AEC0" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} style={field} />
      <Text style={{ color: "#29445D", fontWeight: "700", fontSize: 13, marginBottom: 8 }}>Password</Text>
      <TextInput value={password} onChangeText={setPassword} placeholder="Masukkan password" placeholderTextColor="#A0AEC0" secureTextEntry autoCapitalize="none" style={field} />
      <Pressable onPress={handleLogin} disabled={loading} style={({ pressed }) => ({ backgroundColor: "#1769E0", padding: 16, borderRadius: 14, alignItems: "center", marginTop: 5, opacity: loading || pressed ? 0.75 : 1, shadowColor: "#1769E0", shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 3 })}>
        {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={{ color: "#FFFFFF", fontWeight: "800", fontSize: 15 }}>Masuk</Text>}
      </Pressable>
      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 25 }}>
        <Text style={{ color: "#718096" }}>Belum punya akun? </Text>
        <Link href="./register" style={{ color: "#1769E0", fontWeight: "800" }}>Daftar</Link>
      </View>
    </View>
  );
}