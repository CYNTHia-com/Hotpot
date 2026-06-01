import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Switch, ScrollView, StatusBar, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../utils/languageState';
import { themeState, ThemeColors } from '../utils/themeState';

export default function TwoFactorScreen() {
  const router = useRouter();
  
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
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

  const handleToggle2FA = (value: boolean) => {
    setIs2FAEnabled(value);
    if (value) {
      Alert.alert(
        languageState.t('two_factor', 'Two-Factor Security', selectedLanguage),
        languageState.t('tfa_enabled_desc', 'Two-factor authentication has been enabled. A verification code will be requested upon log in.', selectedLanguage)
      );
    } else {
      Alert.alert(
        languageState.t('two_factor', 'Two-Factor Security', selectedLanguage),
        languageState.t('tfa_disabled_desc', 'Two-factor authentication has been disabled.', selectedLanguage)
      );
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <StatusBar barStyle={themeColors.statusBar} backgroundColor={themeColors.headerBg} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: themeColors.headerBg, borderBottomColor: themeColors.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>
          {languageState.t('two_factor', 'Two-Factor Security', selectedLanguage)}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Banner Graphic */}
        <View style={styles.graphicContainer}>
          <View style={[styles.graphicOutline, { backgroundColor: themeColors.lightRed }]}>
            <Ionicons name="shield-checkmark" size={44} color={themeColors.brandRed} />
          </View>
          <Text style={[styles.title, { color: themeColors.text }]}>
            {languageState.t('protect_acc', 'Protect Your Account', selectedLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {languageState.t('tfa_subtitle', 'Two-factor authentication adds an extra layer of security to your Hotpot account by requiring a verification code at login.', selectedLanguage)}
          </Text>
        </View>

        {/* Enable / Disable Card */}
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.lightRed }]}>
                <Ionicons name="shield-outline" size={20} color={themeColors.brandRed} />
              </View>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.rowText, { color: themeColors.text }]}>
                  {languageState.t('enable_tfa', 'Enable Two-Factor Auth', selectedLanguage)}
                </Text>
                <Text style={styles.rowSubtext}>
                  {languageState.t('tfa_toggle_sub', 'Secure login verification', selectedLanguage)}
                </Text>
              </View>
            </View>
            <Switch
              value={is2FAEnabled}
              onValueChange={handleToggle2FA}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={is2FAEnabled ? themeColors.brandRed : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Informative Instructions */}
        <Text style={styles.sectionTitle}>
          {languageState.t('how_it_works', 'How it works', selectedLanguage)}
        </Text>
        
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border, paddingVertical: 10 }]}>
          
          {/* Step 1 */}
          <View style={styles.stepRow}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepTitle, { color: themeColors.text }]}>
                {languageState.t('tfa_step1_title', 'Enter Password', selectedLanguage)}
              </Text>
              <Text style={styles.stepDescription}>
                {languageState.t('tfa_step1_desc', 'Log in with your username and password as normal.', selectedLanguage)}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* Step 2 */}
          <View style={styles.stepRow}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <View style={styles.stepContent}>
              <Text style={[styles.stepTitle, { color: themeColors.text }]}>
                {languageState.t('tfa_step2_title', 'Verify Identity', selectedLanguage)}
              </Text>
              <Text style={styles.stepDescription}>
                {languageState.t('tfa_step2_desc', 'Enter the verification code sent to your registered device.', selectedLanguage)}
              </Text>
            </View>
          </View>

        </View>

      </ScrollView>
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rowText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  rowSubtext: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  stepRow: {
    flexDirection: 'row',
    paddingVertical: 14,
    alignItems: 'flex-start',
  },
  stepNumberBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D31E00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  stepDescription: {
    fontSize: 13,
    color: '#777777',
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: '#F6F6F6',
    marginHorizontal: 4,
  },
});
