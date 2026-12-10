
import React from 'react';
import LottieView from 'lottie-react-native';

export default function SuccessAnimation() {
  return (
    <LottieView
      source={require('../assets/animations/SuccessCheck.json')}
      autoPlay
      loop={false}
      style={{
        width: 200,
        height: 200,
      }}
      resizeMode="contain"
    />
  );
}
