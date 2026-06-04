import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, fonts, spacing } from '../theme';
import { AppText } from '../components/AppText';

/**
 * C0 — Splash / welcome sequence. A short auto-advancing carousel of red brand
 * frames (pot-of-food, hamburger, scooter) that ends at the location picker.
 */
const SLIDES = [
  { emoji: '🍲', title: 'HotPot', subtitle: 'Hot meals, delivered fast' },
  { emoji: '🍔', title: 'Crave it. Get it.', subtitle: 'Pizza, burgers, shawarma & more' },
  { emoji: '🛵', title: 'Right to your door', subtitle: 'Fresh from our kitchen to you' },
];

const AUTO_MS = 1400;

export default function SplashScreenCarousel() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 350, useNativeDriver: true }).start();
  }, [index, fade]);

  // Only auto-advance while the splash is the focused screen — otherwise, when
  // it sits as the stack anchor under a deep-linked route, its timer would
  // hijack navigation and redirect to /location.
  useFocusEffect(
    useCallback(() => {
      const t = setTimeout(() => {
        if (index < SLIDES.length - 1) setIndex((i) => i + 1);
        else router.replace('/onboarding');
      }, AUTO_MS);
      return () => clearTimeout(t);
    }, [index, router]),
  );

  const slide = SLIDES[index];

  return (
    <Pressable style={styles.fill} onPress={() => router.replace('/onboarding')}>
      <SafeAreaView style={styles.fill}>
        <View style={styles.center}>
          <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
            <AppText style={[styles.emoji, { width }]}>{slide.emoji}</AppText>
            <AppText style={styles.title}>{slide.title}</AppText>
            <AppText style={styles.subtitle}>{slide.subtitle}</AppText>
          </Animated.View>
        </View>

        <View style={styles.footer}>
          <View style={styles.dots}>
            {SLIDES.map((s, i) => (
              <View key={s.title} style={[styles.dot, i === index && styles.dotActive]} />
            ))}
          </View>
          <AppText style={styles.skip}>Tap to skip</AppText>
        </View>
      </SafeAreaView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: colors.red },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 96, textAlign: 'center', marginBottom: spacing.xl },
  title: { fontFamily: fonts.extrabold, fontSize: 34, color: colors.white, textAlign: 'center' },
  subtitle: {
    fontFamily: fonts.medium,
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  footer: { alignItems: 'center', paddingBottom: spacing.xxl, gap: spacing.md },
  dots: { flexDirection: 'row', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.4)' },
  dotActive: { width: 20, backgroundColor: colors.white },
  skip: { fontFamily: fonts.medium, fontSize: 12, color: 'rgba(255,255,255,0.7)' },
});
