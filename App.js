import { StyleSheet, View, ScrollView } from 'react-native';

import Header from './components/Header';
import Information from './components/Information';
import Languages from './components/Languages';
import Skills from './components/Skills';
import ExtraSkills from './components/ExtraSkills';
import CVButton from './components/CVButton';


export default function App() {

  const handleDownload = () => {
    console.log("Download CV pressed");
  };

  return (
    <>
    <ScrollView style={styles.scrollContainer}>
    <View style={styles.container}>
      <Header />
      <View style={styles.separator} />
      <Information  />
      <View style={styles.separator} />
      <Languages />
      <View style={styles.separator} />
      <Skills />
      <View style={styles.separator} />
      <ExtraSkills />
      <View style={styles.separator} />
      <CVButton onPress={handleDownload} />
    </View>
    </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: 'black',
  },
  container: {
    justifyContent: 'center',
    backgroundColor: 'black',
    padding: 50,
  },
 separator: {
    width: "100%",
    height: 3, 
    backgroundColor: "white",
    marginVertical: 10, 
    marginHorizontal: 'auto',
 }
});
