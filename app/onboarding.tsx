import React, { useRef, useState } from 'react';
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
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fonts, radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { AppText } from '../components/AppText';
import { Button } from '../components/Button';

const SLIDES = [
  {
    key: 'discover',
    image: require('../assets/hotpot/customer/80889e513065ed1c-promo-pizza.jpg'),
    title: 'Discover great food',
    body: 'Browse pizzas, burgers, shawarma and more from HotPot’s kitchen.',
  },
  {
    key: 'order',
    image: require('../assets/hotpot/customer/shawarma-ba72f3eb.png'),
    title: 'Order in seconds',
    body: 'Add to your basket, apply a coupon and check out with one tap.',
  },
  {
    key: 'track',
    image: require('../assets/hotpot/customer/chicken-cheese-0b681e03.png'),
    title: 'Track to your door',
    body: 'Follow your rider live and know exactly when food arrives.',
  },
];

export default function Onboarding() {
  const c = useColors();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const scroller = useRef<ScrollView>(null);
  const [index, setIndex] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(i);
  };

  const finish = () => router.replace('/location');
  const next = () => {
    if (index < SLIDES.length - 1) scroller.current?.scrollTo({ x: (index + 1) * width, animated: true });
    else finish();
  };

  return (
    <SafeAreaView style={[styles.fill, { backgroundColor: c.bg }]} edges={['top', 'bottom']}>
      <View style={styles.skipRow}>
        <TouchableOpacity onPress={finish} hitSlop={8}>
          <AppText variant="bodyMd" color={c.textMuted}>Skip</AppText>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scroller}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
      >
        {SLIDES.map((s) => (
          <View key={s.key} style={[styles.slide, { width }]}>
            <View style={[styles.imageWrap, { backgroundColor: c.card }]}>
              <Image source={s.image} style={styles.image} resizeMode="cover" />
            </View>
            <AppText variant="screenTitle" style={styles.title}>{s.title}</AppText>
            <AppText variant="body" color={c.textMuted} style={styles.body}>{s.body}</AppText>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <View key={s.key} style={[styles.dot, { backgroundColor: c.border }, i === index && [styles.dotActive, { backgroundColor: c.red }]]} />
          ))}
        </View>
        <Button label={index === SLIDES.length - 1 ? 'Get Started' : 'Next'} onPress={next} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  skipRow: { alignItems: 'flex-end', paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  slide: { alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.lg },
  imageWrap: { width: 260, height: 260, borderRadius: radii.pill, overflow: 'hidden', marginBottom: spacing.xxl },
  image: { width: 260, height: 260 },
  title: { textAlign: 'center' },
  body: { textAlign: 'center', marginTop: spacing.md, paddingHorizontal: spacing.lg },
  footer: { padding: spacing.xl, gap: spacing.lg },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  dotActive: { width: 22 },
});
