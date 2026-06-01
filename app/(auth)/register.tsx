import React, { useState, useRef } from 'react';
import {StyleSheet,View,Image,Text,TextInput,TouchableOpacity,Dimensions,SafeAreaView,ScrollView,StatusBar,KeyboardAvoidingView,Platform} from 'react-native';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Link, useRouter, useLocalSearchParams } from 'expo-router';
import { authState } from '../../utils/authState';
const { width } = Dimensions.get('window');

export default function RegisterScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const from = params?.from;
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} bounces={false} keyboardShouldPersistTaps="handled">
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerBackground}>
            <Image
              source={require('../../assets/images/hotpot.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.welcomeText}>welcome To Hotpot</Text>
            <Text style={styles.subtitle}>Where Your flavor meet adventure</Text>
          </View>
          {/* Yellow Curve/Swoosh */}
          <View style={styles.yellowCurve} />
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Create Account</Text>

          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-circle-outline" size={24} color="#333" />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Full Names"
              placeholderTextColor="#999"
              value={fullName}
              onChangeText={setFullName}
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
          </View>

          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="call-outline" size={24} color="#333" />
            </View>
            <TextInput
              ref={emailRef}
              style={styles.input}
              placeholder="Phone number or Email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              value={contactInfo}
              onChangeText={setContactInfo}
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
          </View>

          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="lock-closed-outline" size={24} color="#333" />
            </View>
            <TextInput
              ref={passwordRef}
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              returnKeyType="next"
              onSubmitEditing={() => confirmPasswordRef.current?.focus()}
            />
          </View>

          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-add-outline" size={24} color="#333" />
            </View>
            <TextInput
              ref={confirmPasswordRef}
              style={styles.input}
              placeholder="Confirm Password"
              placeholderTextColor="#999"
              secureTextEntry
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              returnKeyType="done"
            />
          </View>

          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.registerButton} 
            onPress={() => {
              const updatedUser = {
                name: fullName.trim() || 'Cynthia Ingabire',
                email: contactInfo.includes('@') ? contactInfo.trim() : 'cynthia@hotpot.com',
                phone: !contactInfo.includes('@') ? contactInfo.trim() : '+250796571258',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80'
              };
              // Save user info but DON'T set hasAccount yet — that happens after OTP verification
              authState.set({ 
                isLoggedIn: true, 
                hasAccount: false,
                user: updatedUser
              });
              if (from === 'add_to_cart') {
                router.replace({
                  pathname: '/(auth)/verify',
                  params: { from: 'add_to_cart' }
                });
              } else {
                // Normal register flow also goes through verification
                router.replace('/(auth)/verify');
              }
            }}
          >
            <Text style={styles.registerButtonText}>Register</Text>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.alreadyText}>Already have an account?</Text>
            <Link href="/(auth)/login" asChild>
              <TouchableOpacity>
                <Text style={styles.loginText}>Login</Text>
              </TouchableOpacity>
            </Link>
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
    backgroundColor: '#D31E00', // Deep red
    height: '90%',
    width: '120%',
    marginLeft: '-10%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: width * 0.8,
    paddingTop: 60,
    zIndex: 2,
    elevation: 5,
  },
  yellowCurve: {
    position: 'absolute',
    bottom: '5%',
    left: '-15%',
    width: '130%',
    height: '85%',
    backgroundColor: '#FFB800', // Yellow
    borderBottomLeftRadius: width * 0.9,
    zIndex: 1,
  },
  logo: {
    width: 250,
    height: 100,
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 10,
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
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 25,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    marginBottom: 15,
    width: '100%',
    height: 60,
    paddingHorizontal: 20,
    backgroundColor: '#FAFAFA',
  },
  iconContainer: {
    marginRight: 15,
    width: 24,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: '#333',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 25,
  },
  forgotPasswordText: {
    color: '#D31E00',
    fontSize: 14,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 35,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  alreadyText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  loginText: {
    fontSize: 16,
    color: '#D31E00',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
