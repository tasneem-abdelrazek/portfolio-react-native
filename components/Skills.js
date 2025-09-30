import {StyleSheet, Text} from 'react-native';
import SkillsRow from './SkillsRow';

export default function Skills() {
  return (
    <>
    <Text style={styles.title}>Skills</Text>
      <SkillsRow skill="HTML" percentage={95} />
      <SkillsRow skill="CSS" percentage={90} />
      <SkillsRow skill="JavaScript" percentage={70} />
      <SkillsRow skill="React" percentage={60} />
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