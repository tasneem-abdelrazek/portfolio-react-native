// components/InfoRow.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const InfoRow = ({ title, value }) => {
  return (
    <View style={styles.rowContainer}>
      <View style={styles.titleBox}>
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  titleBox: {
    backgroundColor: "#FFD700",
    paddingHorizontal: 5,
    paddingVertical: 6,
    borderRadius: 1,
  },
  titleText: {
    fontWeight: "bold",
    color: "#000",
  },
  valueText: {
    color: "white",
    fontSize: 20,
  },
});

export default InfoRow;
