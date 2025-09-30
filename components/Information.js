import { StyleSheet, Text, View } from 'react-native';


import InfoRow from './InfoRow';

export default function Information() {
  return (
    <>
      <InfoRow title="Age:" value="22" />
      <InfoRow title="Residence:" value="Egypt" />
      <InfoRow title="Freelancer:" value="Avaliable" />
      <InfoRow title="Address:" value="Minya" />
    </>
  );
}
