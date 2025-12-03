import React from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ListRenderItem,
} from "react-native";

import AddTodo from "./components/AddTodo";
import Row from "./components/Row";
import { useTodos, Todo } from "./hooks/useTodos";

export default function App() {
  const {
    todos,
    handleAddTodo,
    handleToggleTodo,
    handleRemoveTodo,
    handleClearTodos,
  } = useTodos();

  const renderItem: ListRenderItem<Todo> = ({ item }) => (
    <Row item={item} onToggle={handleToggleTodo} onRemove={handleRemoveTodo} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title} onLongPress={handleClearTodos}>
        Todo list
      </Text>

      <AddTodo onAdd={handleAddTodo} />

      <FlatList
        data={todos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.hintBox}>
        <Text style={styles.hintTitle}>Hints</Text>
        <Text style={styles.hintText}>• Tap a task to mark it done/undone</Text>
        <Text style={styles.hintText}>• Long press a task to remove it</Text>
        <Text style={styles.hintText}>• Long press the title to clear the list</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f0cea9db",
    flex: 1,
    marginTop: 50,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 16,
  },
  listContent: {
    paddingVertical: 8,
    gap: 4,
  },
  hintBox: {
  backgroundColor: "#f2f0e9",
  padding: 12,
  borderRadius: 8,
  marginBottom: 100,
  alignSelf: "center",
  width: "90%",
  elevation: 1,        
  shadowColor: "#000", 
  shadowOpacity: 0.1,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
},

hintTitle: {
  fontSize: 14,
  fontWeight: "600",
  marginBottom: 6,
  textAlign: "center",
  color: "#333",
},

hintText: {
  fontSize: 12,
  color: "#555",
  marginBottom: 2,
  textAlign: "center",
},
});