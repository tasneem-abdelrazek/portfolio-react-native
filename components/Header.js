import { StyleSheet, Text, View, Image } from 'react-native';

import Icon from "react-native-vector-icons/FontAwesome";

// You can import supported modules from npm
import { Card } from 'react-native-paper';



export default function Header() {
  return (
    <>
    <View style={styles.container}>
      <Image source={require("../assets/5b0cdb2f88cae7ce0570ebc9043b7b69.jpg")} style={styles.image}/>
      <Text style={styles.name}>Tasneem Abdelrazek</Text>
      <Text style={styles.job}>Front-End Developer</Text>
      <View style={styles.iconContainer}>
      <Icon name="facebook" size={40} color="#FFD700" style={styles.icon} />
      <Icon name="linkedin" size={40} color="#FFD700" style={styles.icon} />
      <Icon name="whatsapp" size={40} color="#FFD700" style={styles.icon} />
     </View>
    </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
    marginBottom: 10,
  },
  name: {
    color: 'white',
    fontSize: 28,
    marginBottom: 10,
  },
  job: {
    color: 'grey',
    fontSize: 20,
  },
  iconContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },
  icon: {
    marginHorizontal: 10,
    fontSize: 30,
  },
});