
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import SuccessAnimation from '../components/SuccessAnimation';

export default function SuccessScreen() {
  return (
    <View style={styles.container}>

      <SuccessAnimation />

      <Text style={styles.title}>
        Payment Successful!
      </Text>

      <Text style={styles.subtitle}>
        Your payment has been completed successfully.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1B1B1F',
    marginTop: 12,
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
  },
});
