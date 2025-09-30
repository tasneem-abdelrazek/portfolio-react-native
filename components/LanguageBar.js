import React from "react";
import { View, Text, StyleSheet } from "react-native";

const LanguageBar = ({ language, percentage }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.languageText}>{language}</Text>
      <View style={styles.progressBackground}>
        <View
          style={[
            styles.progressFill,
            { width: `${percentage}%` }
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  languageText: {
    color: "white",
    fontSize: 16,
    marginBottom: 5,
  },
  progressBackground: {
    width: "100%",
    height: 10,
    backgroundColor: "#555", // لون خلفية الشريط
    borderRadius: 5,
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#FFD700", // دهبي
    borderRadius: 5,
  },
});

export default LanguageBar;
