import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";


const SkillItem = ({ name, iconName }) => {
  return (
    <View style={styles.skillRow}>
      <Icon name={iconName} size={24} color="#FFD700" style={styles.icon} />
      <Text style={styles.skillText}>{name}</Text>
    </View>
  );
};

export default function ExtraSkills() {
  return (
    <>
      <Text style={styles.title}>Extra Skills</Text>
   
      <SkillItem name="React Native" iconName="react" />
      <SkillItem name="Node.js" iconName="server" />
      <SkillItem name="Firebase" iconName="fire" />
      <SkillItem name="Git" iconName="git" />
    </>  
  );
}

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 20,
    paddingBottom: 10,
  },
  skillRow: {
    flexDirection: "row", 
    alignItems: "center",
    marginBottom: 10, 
  },
  icon: {
    marginRight: 20,
  },
  skillText: {
    color: "white",
    fontSize: 18,
  },
});
