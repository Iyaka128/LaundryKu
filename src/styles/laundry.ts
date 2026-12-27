import { StyleSheet } from "react-native";

export const laundryStyles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F8FC" },
  content: { paddingHorizontal: 20, paddingTop: 22, paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: "800", color: "#102A43", letterSpacing: -0.7 },
  subtitle: { color: "#718096", fontSize: 14, lineHeight: 21, marginTop: 6, marginBottom: 22 },
  summary: { backgroundColor: "#1769E0", padding: 22, borderRadius: 22, marginBottom: 26, shadowColor: "#1769E0", shadowOpacity: 0.18, shadowRadius: 14, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
  summaryLabel: { color: "#DCEBFF", fontSize: 13, fontWeight: "500" },
  summaryNumber: { color: "#FFFFFF", fontSize: 34, fontWeight: "800", marginTop: 5, marginBottom: 5 },
  sectionTitle: { fontSize: 19, fontWeight: "800", color: "#102A43", marginBottom: 12, marginTop: 8, letterSpacing: -0.3 },
  card: { backgroundColor: "#FFFFFF", padding: 17, borderRadius: 18, marginBottom: 13, borderWidth: 1, borderColor: "#EAF0F6", shadowColor: "#16324F", shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  itemName: { fontSize: 17, fontWeight: "700", color: "#183B56" },
  quantity: { color: "#718096", fontSize: 13, marginTop: 6, marginBottom: 10 },
  button: { backgroundColor: "#1769E0", paddingVertical: 13, paddingHorizontal: 16, borderRadius: 13, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#FFFFFF", fontWeight: "700", fontSize: 14 },
  secondaryButton: { backgroundColor: "#EAF1FA", paddingVertical: 13, paddingHorizontal: 16, borderRadius: 13, alignItems: "center", marginTop: 10 },
  secondaryButtonText: { color: "#24527A", fontWeight: "700", fontSize: 14 },
  detailCard: { backgroundColor: "#FFFFFF", borderRadius: 20, padding: 21, marginTop: 14, borderWidth: 1, borderColor: "#EAF0F6" },
});