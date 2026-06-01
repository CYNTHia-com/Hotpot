import React, { useState, useRef } from 'react';
import {StyleSheet, Image,Text,TextInput,TouchableOpacity,SafeAreaView,ScrollView,Dimensions,StatusBar, View, KeyboardAvoidingView, Platform} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Link, useRouter } from 'expo-router';
import { authState } from '../../utils/authState';

const { width } = Dimensions.get('window');
export default function LoginScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const phoneRef = useRef<TextInput>(null);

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
              source={require('../../assets/images/hotpot2.png')}
              style={styles.deliveryIllustration}
              resizeMode="contain"
            />
            <Text style={styles.welcomeText}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Login to continue your adventure</Text>
          </View>
          {/* Yellow Curve/Swoosh */}
          <View style={styles.yellowCurve} />
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Login</Text>

          {/* Full Name Input */}
          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="person-circle-outline" size={24} color="#333" />
            </View>
            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#999"
              autoCapitalize="words"
              value={fullName}
              onChangeText={setFullName}
              returnKeyType="next"
              onSubmitEditing={() => phoneRef.current?.focus()}
            />
          </View>

          {/* Phone Number Input */}
          <View style={styles.inputWrapper}>
            <View style={styles.iconContainer}>
              <Ionicons name="call-outline" size={24} color="#333" />
            </View>
            <TextInput
              ref={phoneRef}
              style={styles.input}
              placeholder="Phone Number"
              placeholderTextColor="#999"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              returnKeyType="done"
            />
          </View>

          <TouchableOpacity 
            style={styles.loginButton} 
            onPress={() => {
              const updatedUser = {
                name: fullName.trim() || 'Cynthia Ingabire',
                email: 'cynthia@hotpot.com',
                phone: phoneNumber.trim() || '+250796571258',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80'
              };
              authState.set({ 
                isLoggedIn: true,
                hasAccount: true,
                user: updatedUser
              });
              router.replace('/(tabs)');
            }}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.noAccountText}>Don't have an account?</Text>
            <Link href="/(auth)/register" asChild>
              <TouchableOpacity>
                <Text style={styles.registerText}>Register</Text>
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
    backgroundColor: '#CE181B',
    height: '90%',
    width: '120%',
    marginLeft: '-10%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: width * 0.8,
    paddingTop: 40,
    zIndex: 2,
    elevation: 5,
  },
  yellowCurve: {
    position: 'absolute',
    bottom: '5%',
    left: '-15%',
    width: '130%',
    height: '85%',
    backgroundColor: '#FFB800',
    borderBottomLeftRadius: width * 0.9,
    zIndex: 1,
  },
  deliveryIllustration: {
    width: 250,
    height: 200,
    marginBottom: 5,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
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
  loginButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 35,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  registerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  noAccountText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  registerText: {
    fontSize: 16,
    color: '#D31E00',
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
