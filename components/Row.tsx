import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type Props = {
  item: Todo;
  onToggle: (id: string) => void;
};

export default function Row({ item, onToggle }: Props) {
  return (
    <TouchableOpacity onPress={() => onToggle(item.id)}>
      <Text
        style={[
          styles.text,
          item.done && styles.doneText,
        ]}
      >
        {item.text}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 18,
    paddingVertical: 6,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#777",
  },
});