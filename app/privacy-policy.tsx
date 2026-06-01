import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../utils/languageState';
import { themeState, ThemeColors } from '../utils/themeState';

export default function PrivacyPolicyScreen() {
  const router = useRouter();
  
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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <StatusBar barStyle={themeColors.statusBar} backgroundColor={themeColors.headerBg} />
      
      {/* Header */}
      <View style={[styles.header, { backgroundColor: themeColors.headerBg, borderBottomColor: themeColors.border }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.text }]}>
          {languageState.t('privacy_policy', 'Privacy Policy', selectedLanguage)}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Banner Graphic */}
        <View style={styles.graphicContainer}>
          <View style={[styles.graphicOutline, { backgroundColor: themeColors.lightRed }]}>
            <Ionicons name="document-text" size={44} color={themeColors.brandRed} />
          </View>
          <Text style={[styles.title, { color: themeColors.text }]}>
            {languageState.t('privacy_policy', 'Privacy Policy', selectedLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {languageState.t('privacy_last_updated', 'Last Updated: June 2026', selectedLanguage)}
          </Text>
        </View>

        {/* Content Sections */}
        <View style={styles.contentContainer}>
          
          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>1. Information We Collect</Text>
          <Text style={styles.paragraph}>
            We collect personal information you provide to us directly when you create a Hotpot account, order food, or contact customer support. This includes your name, email address, phone number, physical address, location coordinates, and payment info.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>2. How We Use Your Information</Text>
          <Text style={styles.paragraph}>
            Your data is used to provide, maintain, and personalize our food delivery services. This includes routing deliveries, processing payments, contacting you regarding your orders, and sending you weekly shawarma coupons or special offers if enabled.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>3. Data Security</Text>
          <Text style={styles.paragraph}>
            We implement industry-standard administrative, technical, and physical security measures to shield your personal data from unauthorized access, modification, disclosure, or destruction. We encourage using strong passwords and setting up Two-Factor Security.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>4. Sharing Your Data</Text>
          <Text style={styles.paragraph}>
            We share relevant delivery details (such as your address, phone, and name) with our delivery riders to complete active orders. We never sell your personal information to third-party marketing companies.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>5. Contact Us</Text>
          <Text style={styles.paragraph}>
            If you have any questions or feedback regarding this Privacy Policy, please contact our support team at support@hotpot.rw or call our helpline.
          </Text>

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
  },
  contentContainer: {
    width: '100%',
    marginBottom: 30,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 15,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'justify',
  },
});
