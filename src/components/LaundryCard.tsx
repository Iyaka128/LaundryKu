import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import type { LaundryItem } from "../constants/laundry";
import { laundryStyles as styles } from "../styles/laundry";

type Props = { laundry: LaundryItem };

export default function LaundryCard({ laundry }: Props) {
  const isDone = laundry.status === "Selesai";
  const isWashing = laundry.status === "Sedang Dicuci";
  const statusColor = isDone ? "#16794B" : isWashing ? "#1769C2" : "#A66A12";
  const statusBg = isDone ? "#E6F6ED" : isWashing ? "#E8F2FF" : "#FFF4DD";

  return (
    <View style={styles.card}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <View style={{ flex: 1, paddingRight: 10 }}>
          <Text style={styles.itemName}>{laundry.name}</Text>
          <Text style={styles.quantity}>{laundry.quantity} pakaian</Text>
        </View>
        <View style={{ backgroundColor: statusBg, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 30 }}>
          <Text style={{ color: statusColor, fontSize: 11, fontWeight: "700" }}>{laundry.status}</Text>
        </View>
      </View>
      <Link href={{ pathname: "/laundry/[id]", params: { id: laundry.id } }} asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Lihat Detail  →</Text>
        </Pressable>
      </Link>
    </View>
  );
}