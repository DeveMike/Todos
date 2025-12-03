import React, { useState } from "react";
import {View,TextInput,StyleSheet,TouchableOpacity,Text} from "react-native";

type Props = {
  onAdd: (text: string) => void;
};

export default function AddTodo({ onAdd }: Props) {
  const [text, setText] = useState("");

  const handleSave = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <View style={styles.row}>
      <TextInput
        style={styles.input}
        placeholder="Add New Task"
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity onPress={handleSave}>
        <Text style={styles.saveText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    paddingVertical: 4,
    marginRight: 12,
  },
  saveText: {
    backgroundColor: "green",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 9,
    color: "#fefefeff",
    fontSize: 16,
    fontWeight: "500",
  },
});