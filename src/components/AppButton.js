import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

export default function AppButton({ title, onPress, secondary = false }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondary : styles.primary,
        pressed && styles.pressed
      ]}
    >
      <Text style={[styles.text, secondary ? styles.secondaryText : null]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 8
  },
  primary: {
    backgroundColor: "#0f766e"
  },
  secondary: {
    backgroundColor: "#d1fae5",
    borderWidth: 1,
    borderColor: "#0f766e"
  },
  text: {
    textAlign: "center",
    color: "#ffffff",
    fontWeight: "700"
  },
  secondaryText: {
    color: "#115e59"
  },
  pressed: {
    opacity: 0.85
  }
});
