/**
 * MadeFork - Food and Vouchers Mobile App
 * Root Entry File
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import SystemNavigationBar from 'react-native-system-navigation-bar';

const App: React.FC = () => {
  useEffect(() => {
    // Set Android navigation bar color
    SystemNavigationBar.setNavigationColor('#FFFFFF', 'dark');
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;