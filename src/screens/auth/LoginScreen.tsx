import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  Alert,
} from 'react-native';

import Colors from '../../constants/Colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'Login'
  >;
};

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Error', 'Please enter username and password');
      return;
    }

    // Backend API later
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />

      {/* Logo */}
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Welcome */}
      <Text style={styles.title}>Welcome Back!</Text>
      <Text style={styles.subtitle}>
        Login with your account to continue.
      </Text>

      {/* Username */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#555"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />
      </View>

      {/* Password */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="**********"
          placeholderTextColor="#555"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />
      </View>

      {/* Forgot Password */}
      <TouchableOpacity
        onPress={() => navigation.navigate('ForgotPassword')}
      >
        <Text style={styles.forgot}>Forgot password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      {/* Signup */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Signup')}
      >
        <Text style={styles.signupText}>
          Don't have Account?
        </Text>

        <Text style={styles.registerText}>
          Register Now
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    alignItems: 'center',
  },

  logo: {
    width: 150,
    height: 150,
    marginTop: 40,
    marginBottom: 20,
  },

  title: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '700',
    alignSelf: 'flex-start',
  },

  subtitle: {
    color: '#DDD',
    fontSize: 13,
    marginBottom: 25,
    alignSelf: 'flex-start',
  },

  inputBox: {
    width: '100%',
    height: 52,
    backgroundColor: '#F2F2F2',
    borderRadius: 30,
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  input: {
    fontSize: 16,
    color: '#000',
  },

  forgot: {
    color: '#FFF',
    fontSize: 12,
    alignSelf: 'flex-end',
    marginBottom: 30,
    marginRight: 10,
  },

  loginBtn: {
    width: '100%',
    height: 55,
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },

  loginText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },

  signupText: {
    color: '#FFF',
    fontSize: 13,
    textAlign: 'center',
  },

  registerText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 3,
  },
});