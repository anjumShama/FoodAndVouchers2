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
import HomeScreen from '../screens/main/HomeScreen';
import HomeScreen2 from '../screens/main/HomeScreen2';
import NearbyMerchantScreen from '../screens/main/NearbyMerchantScreen';
import CategoryScreen from '../screens/main/CategoryScreen';
import ProductDetailsScreen from '../screens/main/ProductDetailsScreen';
import FilterByScreen from '../screens/main/FilterByScreen';
import OrderScreen from '../screens/main/OrderScreen';
import OrderDeleteScreen from '../screens/main/OrderDeleteScreen';
import TrackOrderScreen from '../screens/main/TrackOrderScreen';
import FavoriteScreen from '../screens/main/FavoriteScreen';
import OrderHistoryScreen from '../screens/main/OrderHistoryScreen';
import PaymentMethodScreen from '../screens/main/PaymentMethodScreen';
import VoucherScreen from '../screens/main/VoucherScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import EditProfileScreen from '../screens/main/EditProfileScreen';
import AboutScreen from '../screens/main/AboutScreen';
import PopupScreen from '../screens/main/PopupScreen';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  OnboardingTwo: undefined;
  OnboardingThree: undefined;
  Login: undefined;
  Signup: undefined;
  ForgotPassword: undefined;
  OTP: undefined;
  Home: undefined;
  Home2: undefined;
  NearbyMerchant: undefined;
  Category: undefined;
  ProductDetails: undefined;
  FilterBy: undefined;
  Order: undefined;
  OrderDelete: undefined;
  TrackOrder: undefined;
  Favorite: undefined;
  OrderHistory: undefined;
  PaymentMethod: undefined;
  Voucher: undefined;
  Profile: undefined;
  EditProfile: undefined;
  About: undefined;
  Popup: undefined;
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
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Home2" component={HomeScreen2} />
      <Stack.Screen name="NearbyMerchant" component={NearbyMerchantScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="ProductDetails" component={ProductDetailsScreen}/>
      <Stack.Screen name="FilterBy" component={FilterByScreen} />
      <Stack.Screen name="Order" component={OrderScreen} />
      <Stack.Screen name="OrderDelete" component={OrderDeleteScreen} />
      <Stack.Screen name="TrackOrder" component={TrackOrderScreen} />
      <Stack.Screen name="Favorite" component={FavoriteScreen} />
      <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
      <Stack.Screen name="Voucher" component={VoucherScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Popup" component={PopupScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;