import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";

export default function CVButton({ onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Icon name="download" size={20} color="#000" style={styles.icon} />
      <Text style={styles.text}>Download CV</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 2,
    marginTop: 20,
  },
  icon: {
    marginRight: 10,
  },
  text: {
    color: "#000", 
    fontSize: 16,
    fontWeight: "bold",
  },
});
