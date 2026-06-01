import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ScrollView, Alert, KeyboardAvoidingView, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../utils/languageState';
import { themeState, ThemeColors } from '../utils/themeState';

export default function ChangePasswordScreen() {
  const router = useRouter();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(languageState.get().language);
  const [themeColors, setThemeColors] = useState<ThemeColors>(themeState.getColors());

  useEffect(() => {
    const unsubscribeLang = languageState.subscribe((state) => {
      setSelectedLanguage(state.language);
    });
    const unsubscribeTheme = themeState.subscribe((theme, colors) => {
      setThemeColors(colors);
    });
    return () => {
      unsubscribeLang();
      unsubscribeTheme();
    };
  }, []);

  const handleUpdatePassword = () => {
    if (!currentPassword) {
      Alert.alert(
        languageState.t('error', 'Error', selectedLanguage),
        languageState.t('err_enter_current_pwd', 'Please enter your current password', selectedLanguage)
      );
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert(
        languageState.t('error', 'Error', selectedLanguage),
        languageState.t('err_pwd_too_short', 'New password must be at least 6 characters long', selectedLanguage)
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        languageState.t('error', 'Error', selectedLanguage),
        languageState.t('err_pwd_mismatch', 'New passwords do not match', selectedLanguage)
      );
      return;
    }

    // Success simulation
    router.back();
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <StatusBar barStyle={themeColors.statusBar} backgroundColor={themeColors.headerBg} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: themeColors.headerBg, borderBottomColor: themeColors.border }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color={themeColors.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>
            {languageState.t('change_pwd', 'Change Password', selectedLanguage)}
          </Text>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Lock Graphic */}
          <View style={styles.graphicContainer}>
            <View style={[styles.graphicOutline, { backgroundColor: themeColors.lightRed }]}>
              <Ionicons name="lock-closed" size={42} color={themeColors.brandRed} />
            </View>
            <Text style={[styles.title, { color: themeColors.text }]}>
              {languageState.t('secure_acc', 'Secure Your Account', selectedLanguage)}
            </Text>
            <Text style={styles.subtitle}>
              {languageState.t('pwd_req_desc', 'Choose a strong password with at least 6 characters.', selectedLanguage)}
            </Text>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            
            {/* Current Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>{languageState.t('current_pwd', 'Current Password', selectedLanguage)}</Text>
              <View style={[styles.inputWrapper, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                <Ionicons name="key-outline" size={20} color={themeColors.subtext} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: themeColors.text }]}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                  placeholder={languageState.t('enter_current_pwd', 'Enter current password', selectedLanguage)}
                  placeholderTextColor="#AAA"
                  secureTextEntry={!showCurrent}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowCurrent(!showCurrent)} style={styles.eyeIcon}>
                  <Ionicons 
                    name={showCurrent ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color={themeColors.subtext} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* New Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>{languageState.t('new_pwd', 'New Password', selectedLanguage)}</Text>
              <View style={[styles.inputWrapper, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                <Ionicons name="lock-open-outline" size={20} color={themeColors.subtext} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: themeColors.text }]}
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder={languageState.t('enter_new_pwd', 'Enter new password', selectedLanguage)}
                  placeholderTextColor="#AAA"
                  secureTextEntry={!showNew}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowNew(!showNew)} style={styles.eyeIcon}>
                  <Ionicons 
                    name={showNew ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color={themeColors.subtext} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirm New Password */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>{languageState.t('confirm_new_pwd', 'Confirm New Password', selectedLanguage)}</Text>
              <View style={[styles.inputWrapper, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                <Ionicons name="lock-closed-outline" size={20} color={themeColors.subtext} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: themeColors.text }]}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder={languageState.t('enter_confirm_pwd', 'Confirm new password', selectedLanguage)}
                  placeholderTextColor="#AAA"
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)} style={styles.eyeIcon}>
                  <Ionicons 
                    name={showConfirm ? "eye-off-outline" : "eye-outline"} 
                    size={20} 
                    color={themeColors.subtext} 
                  />
                </TouchableOpacity>
              </View>
            </View>

          </View>

          {/* Action Button */}
          <TouchableOpacity style={[styles.submitButton, { backgroundColor: themeColors.brandRed }]} onPress={handleUpdatePassword}>
            <Text style={styles.submitButtonText}>
              {languageState.t('update_pwd', 'Update Password', selectedLanguage)}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  scrollContent: {
    padding: 24,
    alignItems: 'center',
  },
  graphicContainer: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  graphicOutline: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF2F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 15,
  },
  formContainer: {
    width: '100%',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    paddingLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  eyeIcon: {
    padding: 4,
  },
  submitButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 30,
  },
  submitButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
