import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreenOne from '../screens/onboarding/OnboardingScreen';
import OnboardingScreenTwo from '../screens/onboarding/OnboardingScreenTwo';
import OnboardingScreenThree from '../screens/onboarding/OnboardingScreenThree';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import OTPScreen from '../screens/auth/OTPScreen';


export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  OnboardingTwo: undefined;
  OnboardingThree: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  OTP: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreenOne} />
      <Stack.Screen name="OnboardingTwo" component={OnboardingScreenTwo} />
      <Stack.Screen name="OnboardingThree" component={OnboardingScreenThree} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="OTP" component={OTPScreen} />

      
    </Stack.Navigator>
  );
};

export default AppNavigator;