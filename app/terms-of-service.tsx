import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { languageState, LanguageCode } from '../utils/languageState';
import { themeState, ThemeColors } from '../utils/themeState';

export default function TermsOfServiceScreen() {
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
          {languageState.t('terms_of_service', 'Terms of Service', selectedLanguage)}
        </Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Banner Graphic */}
        <View style={styles.graphicContainer}>
          <View style={[styles.graphicOutline, { backgroundColor: themeColors.lightRed }]}>
            <Ionicons name="newspaper" size={44} color={themeColors.brandRed} />
          </View>
          <Text style={[styles.title, { color: themeColors.text }]}>
            {languageState.t('terms_of_service', 'Terms of Service', selectedLanguage)}
          </Text>
          <Text style={styles.subtitle}>
            {languageState.t('terms_last_updated', 'Last Updated: June 2026', selectedLanguage)}
          </Text>
        </View>

        {/* Content Sections */}
        <View style={styles.contentContainer}>
          
          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>1. Acceptance of Terms</Text>
          <Text style={styles.paragraph}>
            By downloading, installing, or using the Hotpot mobile application, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please uninstall and discontinue using our app.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>2. Account Creation & Verification</Text>
          <Text style={styles.paragraph}>
            You must provide accurate, complete, and current information when registering an account. You are responsible for keeping your credentials safe. We provide tools like Two-Factor Security to secure your log ins.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>3. Ordering & Deliveries</Text>
          <Text style={styles.paragraph}>
            Orders placed via Hotpot are subject to product availability and delivery limits. Prices are stated in Rwandan Francs (RWF) and are subject to change. Delivery times are estimated and may vary due to weather, traffic, or rider availability.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>4. Code of Conduct</Text>
          <Text style={styles.paragraph}>
            Users agree not to misuse the platform, interfere with operations, or treat riders disrespectfully. Any fraudulent activity or misuse of discounts, vouchers, or referral codes will result in instant account suspension.
          </Text>

          <Text style={[styles.sectionHeader, { color: themeColors.text }]}>5. Limitation of Liability</Text>
          <Text style={styles.paragraph}>
            Hotpot shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use the platform, including delivery delays or incorrect order items.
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
