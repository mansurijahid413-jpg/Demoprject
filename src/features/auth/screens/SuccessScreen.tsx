
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import SuccessAnimation from '../../../components/SuccessAnimation';

import {
  navigateAndSimpleReset,
  resetToNestedScreen,
} from '@/utils/navigation.utils';

import { getAsyncStorage } from '@/utils/helper.utils';
import { ASYNC_KEYS } from '@/utils/contant.utils';

export default function SuccessScreen() {

  const handleContinue = async () => {
    const isKycCompleted = await getAsyncStorage(
      ASYNC_KEYS.IS_KYC_COMPLETED,
    );

    if (isKycCompleted) {
      navigateAndSimpleReset('MainStack');
    } else {
      resetToNestedScreen('MainStack', 'KycDetails');
    }
  };

  return (
    <View style={styles.container}>

      <SuccessAnimation />

      <Text style={styles.title}>
        Phone Number Verified!
      </Text>

      <Text style={styles.subtitle}>
        Your phone number has been successfully verified.
      </Text>

      <Pressable
        style={styles.button}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>
          Continue
        </Text>
      </Pressable>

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

  button: {
    width: '100%',
    height: 52,
    backgroundColor: '#20CD91',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});