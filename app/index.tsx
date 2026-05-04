import {
  Text,
  View,
  StatusBar,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Modal,
  TextInput,
  Pressable,
  Alert
} from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { initialExpenses } from "@/constants/data";
import ExpenseCard from "@/components/ExpenseCard";

type Category = "food" | "transport" | "airtime" | "school";

type Expense = {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
};

const CATEGORIES: Category[] = ["food", "transport", "airtime", "school"];

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newCategory, setNewCategory] = useState<Category>("food");

  useEffect(() => {
    setTimeout(() => {
      setExpenses(initialExpenses);
      setIsLoading(false);
    }, 2000);
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const handleDelete = (id: string) => {
    const title = expenses.find((e) => e.id === id)?.title ?? "";
    Alert.alert(
      `Are you sure you want to delete "${title}"?`,
      undefined,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => setExpenses((prev) => prev.filter((e) => e.id !== id)),
        },
      ]
    );
  };

  const handleAddExpense = () => {
    if (!newTitle || !newAmount) {
      alert("Please fill in all fields");
      return;
    }
    if (isNaN(Number(newAmount)) || Number(newAmount) < 0) {
      alert("Amount must be a positive number");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      title: newTitle,
      amount: Number(newAmount),
      category: newCategory,
      date: new Date().toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    };

    setExpenses((prev) => [newExpense, ...prev]);
    setNewTitle("");
    setNewAmount("");
    setNewCategory("food");
    setModalVisible(false);
  };

  const handleCancel = () => {
    setNewTitle("");
    setNewAmount("");
    setNewCategory("food");
    setModalVisible(false);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ffffff" />
        <Text style={styles.loadingText}>Loading your expenses...</Text>
        <StatusBar barStyle="light-content" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F3460" />

      <SafeAreaView style={styles.header} edges={["top"]}>
        <View style={styles.headerDecorTop} />
        <View style={styles.headerDecorBottom} />
        <Text style={styles.headerLabel}>Total Spent</Text>
        <Text style={styles.appTitle}>GH₵ {total.toFixed(2)}</Text>
        <Text style={styles.expenseCount}>
          {expenses.length} {expenses.length === 1 ? "expense" : "expenses"}
        </Text>
      </SafeAreaView>

      <ScrollView style={styles.list}>
        {expenses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No expenses yet. Start adding some!</Text>
          </View>
        ) : (
          expenses.map((expense) => (
            <ExpenseCard
              key={expense.id}
              title={expense.title}
              amount={expense.amount}
              category={expense.category}
              date={expense.date}
              onDelete={() => handleDelete(expense.id)}
            />
          ))
        )}
      </ScrollView>

      {/* Floating add button */}
      <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      {/* Add Expense Modal */}
      <Modal visible={modalVisible} transparent={true} animationType="slide" onRequestClose={handleCancel}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Add Expense</Text>

            <TextInput
              style={styles.input}
              placeholder="Title"
              value={newTitle}
              onChangeText={setNewTitle}
            />

            <TextInput
              style={styles.input}
              placeholder="Amount (GH₵)"
              value={newAmount}
              onChangeText={setNewAmount}
              keyboardType="numeric"
            />

            <Text style={styles.categoryLabel}>Category</Text>
            <View style={styles.categoryRow}>
              {CATEGORIES.map((cat) => (
                <Pressable
                  key={cat}
                  style={[
                    styles.categoryBtn,
                    newCategory === cat && styles.categoryBtnActive,
                  ]}
                  onPress={() => setNewCategory(cat)}
                >
                  <Text
                    style={[
                      styles.categoryBtnText,
                      newCategory === cat && styles.categoryBtnTextActive,
                    ]}
                  >
                    {cat}
                  </Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.modalActions}>
              <Pressable style={styles.cancelBtn} onPress={handleCancel}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>
              <Pressable style={styles.addBtn} onPress={handleAddExpense}>
                <Text style={styles.addBtnText}>Add</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
  },
  loadingText: {
    marginTop: 10,
    color: "#ffffff",
  },
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    height: 200,
    backgroundColor: "#0F3460",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  headerDecorTop: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(255,255,255,0.05)",
    top: -80,
    right: -60,
  },
  headerDecorBottom: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.05)",
    bottom: -60,
    left: -40,
  },
  headerLabel: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  appTitle: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#ffffff",
  },
  expenseCount: {
    fontSize: 13,
    color: "rgba(255,255,255,0.6)",
    marginTop: 6,
  },
  list: {
    flex: 1,
  },
  emptyState: {
    marginTop: 80,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
  },
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },
  fabText: {
    fontSize: 28,
    color: "#ffffff",
    lineHeight: 32,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: "#f9fafb",
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  categoryRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  categoryBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
  categoryBtnActive: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },
  categoryBtnText: {
    fontSize: 12,
    color: "#6b7280",
    textTransform: "capitalize",
  },
  categoryBtnTextActive: {
    color: "#ffffff",
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
  },
  cancelBtnText: {
    fontSize: 16,
    color: "#6b7280",
  },
  addBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: "#3B82F6",
    alignItems: "center",
  },
  addBtnText: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "600",
  },
});
