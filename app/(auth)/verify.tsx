import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, StatusBar, KeyboardAvoidingView, Platform, Dimensions, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { authState } from '../../utils/authState';

const { width } = Dimensions.get('window');

export default function VerifyScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const from = params?.from;

  const [session, setSession] = useState(authState.get());
  const [pin1, setPin1] = useState('');
  const [pin2, setPin2] = useState('');
  const [pin3, setPin3] = useState('');
  const [pin4, setPin4] = useState('');
  
  const [countdown, setCountdown] = useState(59);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSmsNotification, setShowSmsNotification] = useState(false);

  const pin1Ref = useRef<TextInput>(null);
  const pin2Ref = useRef<TextInput>(null);
  const pin3Ref = useRef<TextInput>(null);
  const pin4Ref = useRef<TextInput>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSmsNotification(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsubscribe = authState.subscribe((state) => {
      setSession(state);
    });
    return unsubscribe;
  }, []);

  // Resend Countdown Timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handlePinChange = (text: string, pinNumber: number) => {
    const cleanText = text.replace(/[^0-9]/g, '');
    if (pinNumber === 1) {
      setPin1(cleanText);
      if (cleanText) pin2Ref.current?.focus();
    } else if (pinNumber === 2) {
      setPin2(cleanText);
      if (cleanText) pin3Ref.current?.focus();
    } else if (pinNumber === 3) {
      setPin3(cleanText);
      if (cleanText) pin4Ref.current?.focus();
    } else if (pinNumber === 4) {
      setPin4(cleanText);
    }
    setErrorMsg('');
  };

  const handleKeyPress = (e: any, pinNumber: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (pinNumber === 4 && !pin4) {
        pin3Ref.current?.focus();
      } else if (pinNumber === 3 && !pin3) {
        pin2Ref.current?.focus();
      } else if (pinNumber === 2 && !pin2) {
        pin1Ref.current?.focus();
      }
    }
  };

  const handleVerify = () => {
    const fullPin = pin1 + pin2 + pin3 + pin4;
    
    if (fullPin.length < 4) {
      setErrorMsg('Please enter the full 4-digit code.');
      return;
    }

    setIsVerifying(true);
    
    // Simulate high-end backend SMS authentication
    setTimeout(() => {
      setIsVerifying(false);
      
      // We accept any code for mock checkout flow, but we can recommend '1234'
      authState.set({ isLoggedIn: true, hasAccount: true });

      if (from === 'add_to_cart') {
        router.replace('/(tabs)/cart');
      } else {
        router.replace('/(tabs)');
      }
    }, 1500);
  };

  const handleResend = () => {
    if (countdown === 0) {
      setCountdown(59);
      setErrorMsg('');
      setPin1('');
      setPin2('');
      setPin3('');
      setPin4('');
      pin1Ref.current?.focus();
    }
  };

  const formatPhoneNumber = (phone: string) => {
    if (!phone) return '+250 796 571 258';
    return phone;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Simulated SMS Notification Banner */}
      {showSmsNotification && (
        <TouchableOpacity 
          style={styles.smsBanner}
          onPress={() => {
            setPin1('1');
            setPin2('2');
            setPin3('3');
            setPin4('4');
            setShowSmsNotification(false);
          }}
          activeOpacity={0.9}
        >
          <View style={styles.smsHeader}>
            <View style={styles.smsAppRow}>
              <Ionicons name="chatbubble-ellipses" size={16} color="#D31E00" />
              <Text style={styles.smsAppName}>MESSAGES</Text>
            </View>
            <Text style={styles.smsTime}>now</Text>
          </View>
          <Text style={styles.smsTitle}>Hotpot SMS Gateway</Text>
          <Text style={styles.smsContent}>
            Your 4-digit verification code is <Text style={styles.smsCodeHighlight}>1234</Text>. Tap this message to autofill the OTP fields.
          </Text>
          
          <TouchableOpacity style={styles.smsClose} onPress={() => setShowSmsNotification(false)}>
            <Ionicons name="close" size={16} color="#888" />
          </TouchableOpacity>
        </TouchableOpacity>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} bounces={false} keyboardShouldPersistTaps="handled">
          
          {/* Header swooshes matching Register/Login */}
          <View style={styles.header}>
            <View style={styles.headerBackground}>
              <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={24} color="#fff" />
              </TouchableOpacity>
              
              <Image
                source={require('../../assets/images/hotpot.png')}
                style={styles.logo}
                resizeMode="contain"
              />
              <Text style={styles.welcomeText}>Verification</Text>
              <Text style={styles.subtitle}>Enter the code sent to your phone</Text>
            </View>
            <View style={styles.yellowCurve} />
          </View>

          {/* Verification Form Section */}
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>Enter 4-Digit Code</Text>
            <Text style={styles.instructionsText}>
              We sent a verification code to your registered mobile number: {'\n'}
              <Text style={styles.phoneHighlight}>{formatPhoneNumber(session.user?.phone)}</Text>{'\n'}
              <Text style={styles.hintText}>(Hint: Enter the simulated code 1234 to verify)</Text>
            </Text>

            {/* OTP Code Blocks */}
            <View style={styles.otpWrapper}>
              <TextInput
                ref={pin1Ref}
                style={[styles.otpInput, pin1 ? styles.otpInputFilled : null, errorMsg ? styles.otpInputError : null]}
                keyboardType="numeric"
                maxLength={1}
                value={pin1}
                onChangeText={(text) => handlePinChange(text, 1)}
                onKeyPress={(e) => handleKeyPress(e, 1)}
                autoFocus
              />
              <TextInput
                ref={pin2Ref}
                style={[styles.otpInput, pin2 ? styles.otpInputFilled : null, errorMsg ? styles.otpInputError : null]}
                keyboardType="numeric"
                maxLength={1}
                value={pin2}
                onChangeText={(text) => handlePinChange(text, 2)}
                onKeyPress={(e) => handleKeyPress(e, 2)}
              />
              <TextInput
                ref={pin3Ref}
                style={[styles.otpInput, pin3 ? styles.otpInputFilled : null, errorMsg ? styles.otpInputError : null]}
                keyboardType="numeric"
                maxLength={1}
                value={pin3}
                onChangeText={(text) => handlePinChange(text, 3)}
                onKeyPress={(e) => handleKeyPress(e, 3)}
              />
              <TextInput
                ref={pin4Ref}
                style={[styles.otpInput, pin4 ? styles.otpInputFilled : null, errorMsg ? styles.otpInputError : null]}
                keyboardType="numeric"
                maxLength={1}
                value={pin4}
                onChangeText={(text) => handlePinChange(text, 4)}
                onKeyPress={(e) => handleKeyPress(e, 4)}
              />
            </View>

            {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

            {/* Countdown / Resend Option */}
            <View style={styles.resendContainer}>
              {countdown > 0 ? (
                <Text style={styles.countdownText}>
                  Resend code in <Text style={styles.timerHighlight}>{countdown}s</Text>
                </Text>
              ) : (
                <TouchableOpacity onPress={handleResend}>
                  <Text style={styles.resendTextActive}>Resend OTP Code</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Premium Submit Button */}
            <TouchableOpacity 
              style={[styles.verifyButton, isVerifying ? styles.verifyButtonDisabled : null]} 
              onPress={handleVerify}
              disabled={isVerifying}
            >
              {isVerifying ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <>
                  <Ionicons name="checkmark-circle-outline" size={22} color="#fff" style={{ marginRight: 6 }} />
                  <Text style={styles.verifyButtonText}>Verify & Proceed</Text>
                </>
              )}
            </TouchableOpacity>

            <View style={styles.helperContainer}>
              <Ionicons name="shield-checkmark-outline" size={16} color="#888" style={{ marginRight: 4 }} />
              <Text style={styles.helperText}>Secured by Hotpot Shield Authenticator</Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    height: 380,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  headerBackground: {
    backgroundColor: '#D31E00', // Deep red matching Hotpot identity
    height: '90%',
    width: '120%',
    marginLeft: '-10%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: width * 0.8,
    paddingTop: 60,
    zIndex: 2,
    elevation: 5,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: '12%',
    top: 50,
    padding: 8,
    zIndex: 10,
  },
  yellowCurve: {
    position: 'absolute',
    bottom: '5%',
    left: '-15%',
    width: '130%',
    height: '85%',
    backgroundColor: '#FFB800', // Yellow accent
    borderBottomLeftRadius: width * 0.9,
    zIndex: 1,
  },
  logo: {
    width: 200,
    height: 80,
    marginBottom: 5,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
    opacity: 0.9,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  formContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: -20,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },
  instructionsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
    paddingHorizontal: 15,
  },
  phoneHighlight: {
    fontWeight: 'bold',
    color: '#D31E00',
  },
  otpWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '85%',
    marginBottom: 20,
  },
  otpInput: {
    width: 58,
    height: 58,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: 14,
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    backgroundColor: '#FAFAFA',
    color: '#1A1A1A',
  },
  otpInputFilled: {
    borderColor: '#FFB800', // Highlight with gold/yellow border when filled
    backgroundColor: '#FFFBEA',
  },
  otpInputError: {
    borderColor: '#D31E00',
  },
  errorText: {
    color: '#D31E00',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 15,
    textAlign: 'center',
  },
  resendContainer: {
    marginBottom: 35,
    alignItems: 'center',
  },
  countdownText: {
    fontSize: 14,
    color: '#666',
  },
  timerHighlight: {
    color: '#D31E00',
    fontWeight: 'bold',
  },
  resendTextActive: {
    color: '#D31E00',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  verifyButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 60,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  verifyButtonDisabled: {
    backgroundColor: '#E57373',
  },
  verifyButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  helperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  helperText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
  },
  hintText: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
    marginTop: 6,
  },
  smsBanner: {
    position: 'absolute',
    top: 50,
    left: 15,
    right: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    borderRadius: 16,
    padding: 16,
    zIndex: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#D31E00',
  },
  smsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  smsAppRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smsAppName: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#888',
    marginLeft: 6,
    letterSpacing: 0.5,
  },
  smsTime: {
    fontSize: 10,
    color: '#999',
  },
  smsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  smsContent: {
    fontSize: 13,
    color: '#444',
    lineHeight: 18,
    paddingRight: 15,
  },
  smsCodeHighlight: {
    fontWeight: 'bold',
    color: '#D31E00',
  },
  smsClose: {
    position: 'absolute',
    top: 12,
    right: 12,
    padding: 4,
  },
});
