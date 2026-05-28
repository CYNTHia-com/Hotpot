import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Switch, ScrollView, Alert, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../utils/languageState';
import { themeState, ThemeColors, ThemeMode } from '../utils/themeState';

export default function SettingsScreen() {
  const router = useRouter();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailsEnabled, setEmailsEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(themeState.getTheme() === 'dark');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>(languageState.get().language);
  const [themeColors, setThemeColors] = useState<ThemeColors>(themeState.getColors());

  useEffect(() => {
    const unsubscribeLang = languageState.subscribe((state) => {
      setSelectedLanguage(state.language);
    });
    const unsubscribeTheme = themeState.subscribe((theme, colors) => {
      setDarkModeEnabled(theme === 'dark');
      setThemeColors(colors);
    });
    return () => {
      unsubscribeLang();
      unsubscribeTheme();
    };
  }, []);

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'RW', name: 'Kinyarwanda' },
    { code: 'FR', name: 'Français' },
    { code: 'SW', name: 'Kiswahili' }
  ];

  const handleSimpleAction = (title: string) => {
    Alert.alert(title, `Setting configuration page is loading. Please wait.`);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <StatusBar barStyle={themeColors.statusBar} backgroundColor={themeColors.headerBg} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: themeColors.headerBg, borderBottomColor: themeColors.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>{languageState.t('settings', 'Settings', selectedLanguage)}</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Section: Preferences */}
        <Text style={styles.sectionTitle}>{languageState.t('app_pref', 'App Preferences', selectedLanguage)}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          {/* Push Notifications Toggle */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.lightRed }]}>
                <Ionicons name="notifications" size={20} color={themeColors.brandRed} />
              </View>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('push_notif', 'Push Notifications', selectedLanguage)}</Text>
                <Text style={styles.rowSubtext}>{languageState.t('active_notif_sub', 'Receive alerts for active orders', selectedLanguage)}</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={notificationsEnabled ? themeColors.brandRed : '#f4f3f4'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* Email Offers Toggle */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.inputBg }]}>
                <Ionicons name="mail" size={20} color={themeColors.subtext} />
              </View>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('marketing_emails', 'Marketing Emails', selectedLanguage)}</Text>
                <Text style={styles.rowSubtext}>{languageState.t('marketing_emails_sub', 'Receive weekly shawarma coupons', selectedLanguage)}</Text>
              </View>
            </View>
            <Switch
              value={emailsEnabled}
              onValueChange={setEmailsEnabled}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={emailsEnabled ? themeColors.brandRed : '#f4f3f4'}
            />
          </View>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* Dark Mode Toggle Mock */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.inputBg }]}>
                <Ionicons name="moon" size={20} color={themeColors.subtext} />
              </View>
              <View style={{ flex: 1, paddingRight: 10 }}>
                <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('dark_mode', 'Dark Mode', selectedLanguage)}</Text>
                <Text style={styles.rowSubtext}>{languageState.t('dark_mode_sub', 'Simulate high-contrast visuals', selectedLanguage)}</Text>
              </View>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={() => {
                themeState.toggleTheme();
              }}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={darkModeEnabled ? themeColors.brandRed : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Section: Language */}
        <Text style={styles.sectionTitle}>{languageState.t('pref_lang', 'Preferred Language', selectedLanguage)}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.languageContainer}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageBadge,
                  { backgroundColor: themeColors.inputBg },
                  selectedLanguage === lang.code && [styles.activeLanguageBadge, { borderColor: themeColors.brandRed, backgroundColor: themeColors.lightRed }]
                ]}
                onPress={() => languageState.set(lang.code as LanguageCode)}
              >
                <Text
                  style={[
                    styles.languageText,
                    { color: themeColors.subtext },
                    selectedLanguage === lang.code && [styles.activeLanguageText, { color: themeColors.brandRed }]
                  ]}
                >
                  {lang.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Section: Account & Security */}
        <Text style={styles.sectionTitle}>{languageState.t('security', 'Account & Security', selectedLanguage)}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Change Password')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.inputBg }]}>
                <Ionicons name="key-outline" size={20} color={themeColors.subtext} />
              </View>
              <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('change_pwd', 'Change Password', selectedLanguage)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Two-Factor Authentication')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.inputBg }]}>
                <Ionicons name="shield-checkmark-outline" size={20} color={themeColors.subtext} />
              </View>
              <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('two_factor', 'Two-Factor Security', selectedLanguage)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>
        </View>

        {/* Section: Legal & Support */}
        <Text style={styles.sectionTitle}>{languageState.t('legal_info', 'Legal & Info', selectedLanguage)}</Text>
        <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Privacy Policy')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: themeColors.inputBg }]}>
                <Ionicons name="document-text-outline" size={20} color={themeColors.subtext} />
              </View>
              <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('privacy_policy', 'Privacy Policy', selectedLanguage)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Terms of Service')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="newspaper-outline" size={20} color="#555555" />
              </View>
              <Text style={[styles.rowText, { color: themeColors.text }]}>{languageState.t('terms_of_service', 'Terms of Service', selectedLanguage)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>
        </View>

        <Text style={styles.versionText}>Hotpot Client v2.4.1 (8892)</Text>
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
    padding: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginTop: 15,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingHorizontal: 16,
    marginBottom: 15,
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
    paddingVertical: 14,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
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
  divider: {
    height: 1,
    backgroundColor: '#F6F6F6',
  },
  languageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 15,
  },
  languageBadge: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    minWidth: 80,
    alignItems: 'center',
  },
  activeLanguageBadge: {
    backgroundColor: '#FFF2F0',
    borderWidth: 1,
    borderColor: '#FFC8BF',
  },
  languageText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  activeLanguageText: {
    color: '#D31E00',
  },
  versionText: {
    fontSize: 11,
    color: '#BBB',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    fontWeight: '500',
  },
});
