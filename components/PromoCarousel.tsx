import React, { useState } from 'react';
import {
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts, radii, shadows, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from './AppText';
import type { PromoSlide } from '../data/menu';

export interface PromoCarouselProps {
  slides: PromoSlide[];
  ctaLabel?: string;
  badgeLabel?: (slide: PromoSlide) => string;
  onPressSlide?: (slide: PromoSlide) => void;
}

/** Promo banner carousel with gradient cards + paging dots (spec C2). */
export function PromoCarousel({ slides, ctaLabel, badgeLabel, onPressSlide }: PromoCarouselProps) {
  const c = useColors();
  const { width } = useWindowDimensions();
  const cardWidth = width - spacing.xl * 2;
  const pageWidth = cardWidth + spacing.md;
  const [index, setIndex] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / pageWidth);
    if (i !== index) setIndex(i);
  };

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={pageWidth}
        snapToAlignment="start"
        disableIntervalMomentum
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingHorizontal: spacing.xl }}
      >
        {slides.map((slide) => (
          <TouchableOpacity
            key={slide.id}
            activeOpacity={0.92}
            onPress={() => onPressSlide?.(slide)}
            style={{ width: cardWidth, marginRight: spacing.md }}
          >
            <LinearGradient
              colors={c.orangeGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={[styles.banner, shadows.primary]}
            >
              <View style={styles.content}>
                <View style={[styles.badge, { backgroundColor: c.yellow }]}>
                  <AppText style={styles.badgeText}>{badgeLabel ? badgeLabel(slide) : slide.badge}</AppText>
                </View>
                <AppText style={styles.title}>{slide.title}</AppText>
                <View style={[styles.cta, { backgroundColor: c.white }]}>
                  <AppText style={[styles.ctaText, { color: c.red }]}>{ctaLabel ?? slide.cta}</AppText>
                </View>
              </View>
              <Image source={slide.image} style={styles.image} resizeMode="cover" />
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.dots}>
        {slides.map((s, i) => (
          <View
            key={s.id}
            style={[
              styles.dot,
              { backgroundColor: c.border },
              i === index && [styles.dotActive, { backgroundColor: c.red }],
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    height: 168,
    borderRadius: radii.feature,
    padding: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: { flex: 1, zIndex: 2, gap: spacing.sm },
  badge: { alignSelf: 'flex-start', paddingHorizontal: spacing.md, paddingVertical: 5, borderRadius: radii.pill },
  badgeText: { fontFamily: fonts.bold, fontSize: 11, color: '#1B1C1C' },
  title: { fontFamily: fonts.extrabold, fontSize: 22, lineHeight: 28, color: '#FFFFFF' },
  cta: { alignSelf: 'flex-start', paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radii.pill, marginTop: 2 },
  ctaText: { fontFamily: fonts.bold, fontSize: 13 },
  image: { width: 150, height: 150, borderRadius: 75, position: 'absolute', right: -28, bottom: -6 },
  dots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 5, marginTop: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3 },
  dotActive: { width: 18 },
});

export default PromoCarousel;
