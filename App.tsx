import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  ListRenderItem,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AddTodo from "./components/AddTodo";
import Row from "./components/Row";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

const STORAGE_KEY = "@todos";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) {
          setTodos(JSON.parse(saved));
        }
      } catch (error) {
        console.log("Error loading todos", error);
      }
    };

    loadTodos();
  }, []);

  const saveTodos = async (items: Todo[]) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.log("Error saving todos", error);
    }
  };

  const addTodo = (text: string) => {
    if (!text.trim()) return;

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      done: false,
    };

    const updated = [...todos, newTodo];
    setTodos(updated);
    saveTodos(updated);
  };

  const toggleTodo = (id: string) => {
    const updated = todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );

    setTodos(updated);
    saveTodos(updated);
  };

  const clearTodos = async () => {
    const empty: Todo[] = [];
    setTodos(empty);
    saveTodos(empty);
    await AsyncStorage.removeItem(STORAGE_KEY);
    console.log("Storage cleared");
  };

  const renderItem: ListRenderItem<Todo> = ({ item }) => (
    <Row item={item} onToggle={toggleTodo} />
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title} onLongPress={clearTodos}>
        Todo list
      </Text>
      <AddTodo onAdd={addTodo} />
      <FlatList
        data={todos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
      />
      <Text style={styles.floatingHint}>
        Long press title to clear list
      </Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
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
  },

  floatingHint: {
  position: "absolute",
  bottom: 20,
  left: 0,
  right: 0,
  textAlign: "center",
  fontSize: 12,
  color: "#666",
},

});