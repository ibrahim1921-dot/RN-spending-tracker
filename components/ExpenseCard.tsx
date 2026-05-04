import { View, Text, StyleSheet, Pressable } from "react-native";

type Category = "food" | "transport" | "airtime" | "school";

interface ExpenseCardProps {
  title: string;
  amount: number;
  category: Category;
  date: string;
  onDelete: () => void;
}

export default function ExpenseCard({
  title,
  amount,
  category,
  date,
  onDelete,
}: ExpenseCardProps) {
  const categoryColors: Record<Category, { bar: string; badge: string; text: string }> = {
    food:      { bar: "#F97316", badge: "#FEF3C7", text: "#92400E" },
    transport: { bar: "#3B82F6", badge: "#DBEAFE", text: "#1E40AF" },
    airtime:   { bar: "#8B5CF6", badge: "#EDE9FE", text: "#5B21B6" },
    school:    { bar: "#10B981", badge: "#D1FAE5", text: "#065F46" },
  };

  const colors = categoryColors[category];

  return (
    <View style={styles.container}>
      {/* Colored left bar*/}
      <View style={[styles.leftBar, { backgroundColor: colors.bar }]} />

      {/*Main content */}
      <View style={styles.content}>
        {/* Top Row: Title and amount */}
        <View style={styles.topRow}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.amount}>GH₵ {amount}</Text>
        </View>

        {/*Bottom row: badge and date */}
        <View style={styles.bottomRow}>
          <View style={[styles.badge, { backgroundColor: colors.badge }]}>
            <Text style={[styles.badgeText, { color: colors.text }]}>{category}</Text>
          </View>
          <Text style={styles.date}>{date}</Text>
        </View>
      </View>

      {/* Delete button */}
      <Pressable onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>X</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    overflow: "hidden",
    elevation: 2,
  },
  leftBar: {
    width: 6,
    alignSelf: "stretch",
  },
  content: {
    flex: 1,
    padding: 12,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  amount: {
    fontWeight: "bold",
    fontSize: 16,
  },
  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  date: {
    fontSize: 12,
    color: "#666",
  },
  deleteButton: {
    padding: 12,
  },
  deleteText: {
    fontSize: 16,
    color: "#ff4d4d",
  },
});
