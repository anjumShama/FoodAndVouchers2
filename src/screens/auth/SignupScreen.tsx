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
    'Signup'
  >;
};

const SignupScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = () => {
    if (!name || !username || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    // Backend API later
    Alert.alert('Success', 'Account Created');

    navigation.replace('Login');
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

      {/* Heading */}
      <Text style={styles.title}>Create Account</Text>

      {/* Name */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Name"
          placeholderTextColor="#555"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* Username */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Username"
          placeholderTextColor="#555"
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />
      </View>

      {/* Password */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="**********"
          placeholderTextColor="#555"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {/* Create Account Button */}
      <TouchableOpacity
        style={styles.signupBtn}
        onPress={handleSignup}
      >
        <Text style={styles.signupText}>Create Account</Text>
      </TouchableOpacity>

      {/* Login */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.bottomText}>
          Don't have Account?
        </Text>

        <Text style={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SignupScreen;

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
    marginBottom: 10,
  },

  title: {
    color: '#FFF',
    fontSize: 26,
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginBottom: 25,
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

  signupBtn: {
    width: '100%',
    height: 55,
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 30,
  },

  signupText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },

  bottomText: {
    color: '#FFF',
    fontSize: 13,
    textAlign: 'center',
  },

  loginText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 3,
  },
});