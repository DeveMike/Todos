import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import type { Todo } from "../hooks/useTodos";

type Props = {
  item: Todo;
  onToggle: (id: string) => void;
  onRemove?: (id: string) => void;
};

export default function Row({ item, onToggle, onRemove }: Props) {
  return (
    <TouchableOpacity
      onPress={() => onToggle(item.id)}
      onLongPress={() => onRemove && onRemove(item.id)}
    >
      <View style={styles.row}>
        <Text style={[styles.text, item.done && styles.doneText]}>
          {item.text}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: "#ccf0b5ff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
    alignSelf: "flex-start",
    maxWidth: "90%",
  },
  text: {
    fontSize: 18,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#777",
  },
});