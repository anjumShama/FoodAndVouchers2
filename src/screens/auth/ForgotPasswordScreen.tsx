import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import Colors from '../../constants/Colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'ForgotPassword'
  >;
};

const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const handleSend = () => {
    if (!email) {
      Alert.alert('Error', 'Please enter email');
      return;
    }

    // Backend API later
    navigation.navigate('OTP');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>{'‹'}</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Forgot Password</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Forgot password</Text>

        <Text style={styles.subtitle}>
          Please enter your email address.
          You will receive a link to create
          a new password via email.
        </Text>

        {/* Input */}
        <View style={styles.inputBox}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
          />
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleSend}
        >
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginTop: 15,
  },

  back: {
    color: '#FFF',
    fontSize: 26,
    marginRight: 10,
  },

  headerTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '500',
  },

  content: {
    marginTop: 90,
    paddingHorizontal: 25,
  },

  title: {
    color: '#FFF',
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 18,
  },

  subtitle: {
    color: '#FFF',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 28,
  },

  inputBox: {
    width: '100%',
    height: 54,
    backgroundColor: '#F1F1F1',
    borderRadius: 30,
    justifyContent: 'center',
    paddingHorizontal: 22,
    marginBottom: 25,
  },

  input: {
    fontSize: 16,
    color: '#000',
  },

  button: {
    width: '100%',
    height: 55,
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
});