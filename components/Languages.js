import {StyleSheet, Text} from 'react-native';
import LanguageBar from './LanguageBar';

export default function Languages() {
  return (
    <>
    <Text style={styles.title}>Languages</Text>
      <LanguageBar language="English" percentage={90} />
      <LanguageBar language="Arabic" percentage={100} />
      <LanguageBar language="French" percentage={70} />
      <LanguageBar language="Spanish" percentage={60} />
    </>  
  );
}

const styles = StyleSheet.create({
  title: {
    color: 'white',
    fontSize: 20,
    paddingBottom: 10,
  },
});