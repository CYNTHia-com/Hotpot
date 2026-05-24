import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Switch, ScrollView, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailsEnabled, setEmailsEnabled] = useState(false);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'RW' | 'FR'>('EN');

  const languages = [
    { code: 'EN', name: 'English' },
    { code: 'RW', name: 'Kinyarwanda' },
    { code: 'FR', name: 'Français' }
  ];

  const handleSimpleAction = (title: string) => {
    Alert.alert(title, `Setting configuration page is loading. Please wait.`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Section: Preferences */}
        <Text style={styles.sectionTitle}>App Preferences</Text>
        <View style={styles.card}>
          {/* Push Notifications Toggle */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFF2F0' }]}>
                <Ionicons name="notifications" size={20} color="#D31E00" />
              </View>
              <View>
                <Text style={styles.rowText}>Push Notifications</Text>
                <Text style={styles.rowSubtext}>Receive alerts for active orders</Text>
              </View>
            </View>
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={notificationsEnabled ? '#D31E00' : '#f4f3f4'}
            />
          </View>

          <View style={styles.divider} />

          {/* Email Offers Toggle */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="mail" size={20} color="#555555" />
              </View>
              <View>
                <Text style={styles.rowText}>Marketing Emails</Text>
                <Text style={styles.rowSubtext}>Receive weekly shawarma coupons</Text>
              </View>
            </View>
            <Switch
              value={emailsEnabled}
              onValueChange={setEmailsEnabled}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={emailsEnabled ? '#D31E00' : '#f4f3f4'}
            />
          </View>

          <View style={styles.divider} />

          {/* Dark Mode Toggle Mock */}
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="moon" size={20} color="#555555" />
              </View>
              <View>
                <Text style={styles.rowText}>Dark Mode</Text>
                <Text style={styles.rowSubtext}>Simulate high-contrast visuals</Text>
              </View>
            </View>
            <Switch
              value={darkModeEnabled}
              onValueChange={(val) => {
                setDarkModeEnabled(val);
                Alert.alert(val ? 'Dark Mode ON' : 'Dark Mode OFF', 'Visually matched default UI palettes.');
              }}
              trackColor={{ false: '#767577', true: '#FF8A75' }}
              thumbColor={darkModeEnabled ? '#D31E00' : '#f4f3f4'}
            />
          </View>
        </View>

        {/* Section: Language */}
        <Text style={styles.sectionTitle}>Preferred Language</Text>
        <View style={styles.card}>
          <View style={styles.languageContainer}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageBadge,
                  selectedLanguage === lang.code && styles.activeLanguageBadge
                ]}
                onPress={() => setSelectedLanguage(lang.code as any)}
              >
                <Text
                  style={[
                    styles.languageText,
                    selectedLanguage === lang.code && styles.activeLanguageText
                  ]}
                >
                  {lang.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Section: Account & Security */}
        <Text style={styles.sectionTitle}>Account & Security</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Change Password')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="key-outline" size={20} color="#555555" />
              </View>
              <Text style={styles.rowText}>Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Two-Factor Authentication')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="shield-checkmark-outline" size={20} color="#555555" />
              </View>
              <Text style={styles.rowText}>Two-Factor Security</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>
        </View>

        {/* Section: Legal & Support */}
        <Text style={styles.sectionTitle}>Legal & Info</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Privacy Policy')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="document-text-outline" size={20} color="#555555" />
              </View>
              <Text style={styles.rowText}>Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#CCCCCC" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.row} onPress={() => handleSimpleAction('Terms of Service')}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: '#F5F5F5' }]}>
                <Ionicons name="newspaper-outline" size={20} color="#555555" />
              </View>
              <Text style={styles.rowText}>Terms of Service</Text>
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
