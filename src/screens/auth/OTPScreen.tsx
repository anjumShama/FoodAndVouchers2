import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Alert,
} from 'react-native';

import Colors from '../../constants/Colors';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<
    RootStackParamList,
    'OTP'
  >;
};

const OTPScreen: React.FC<Props> = ({ navigation }) => {
  const [otp, setOtp] = useState(['', '', '', '', '']);

  const inputRefs = useRef<TextInput[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = () => {
    const finalOtp = otp.join('');

    if (finalOtp.length < 5) {
      Alert.alert('Error', 'Enter complete OTP');
      return;
    }

    // Backend verify later
    navigation.navigate('Login');
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.primary} barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>{'‹'}</Text>
        </TouchableOpacity>

        <Text style={styles.headerText}>
          Verify Your Phone Number
        </Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Enter your OTP code here.
        </Text>

        {/* OTP Boxes */}
        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                if (ref) inputRefs.current[index] = ref;
              }}
              style={styles.otpInput}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text =>
                handleChange(text, index)
              }
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={handleVerify}
        >
          <Text style={styles.buttonText}>Send</Text>
        </TouchableOpacity>

        {/* Resend */}
        <TouchableOpacity>
          <Text style={styles.resendText}>
            Didn't receive the OTP?
            <Text style={styles.resendLink}>
              {' '}Resend
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OTPScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingHorizontal: 22,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },

  back: {
    color: '#FFF',
    fontSize: 26,
    marginRight: 8,
  },

  headerText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '500',
  },

  content: {
    marginTop: 90,
    alignItems: 'center',
  },

  title: {
    color: '#FFF',
    fontSize: 30,
    fontWeight: '700',
    alignSelf: 'flex-start',
    marginBottom: 28,
    lineHeight: 42,
  },

  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 28,
  },

  otpInput: {
    width: 55,
    height: 55,
    backgroundColor: '#F8E0A4',
    borderRadius: 6,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
  },

  button: {
    width: '100%',
    height: 55,
    backgroundColor: Colors.secondary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
  },

  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },

  resendText: {
    color: '#FFF',
    fontSize: 13,
  },

  resendLink: {
    color: Colors.secondary,
    fontWeight: '700',
  },
});