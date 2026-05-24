import React, { useRef, useState } from 'react';
import { StyleSheet, View, Text, Image, Dimensions, TouchableOpacity, ScrollView, NativeSyntheticEvent, NativeScrollEvent, SafeAreaView, StatusBar, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Discover Delicious Food',
    description: 'Find the best meals from top-rated restaurants around you with just a few taps.',
    image: require('../assets/images/onboarding_discover.png'),
    gradient: ['#FF9A8B', '#FF6A88']
  },
  {
    id: '2',
    title: 'Fast & Reliable Delivery',
    description: 'Get your food delivered to your doorstep hot and fresh, in record time.',
    image: require('../assets/images/onboarding_delivery.png'),
    gradient: ['#A18CD1', '#FBC2EB']
  },
  {
    id: '3',
    title: 'Enjoy Your Meal',
    description: 'Experience seamless ordering, secure payments, and incredible taste.',
    image: require('../assets/images/onboarding_enjoy.png'),
    gradient: ['#84FAB0', '#8FD3F4']
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
    { useNativeDriver: false, listener: (event: any) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      setCurrentIndex(Math.round(offsetX / width));
    }}
  );

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (currentIndex + 1) * width, animated: true });
    } else {
      router.replace('/welcome');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {SLIDES.map((slide, index) => (
          <View key={slide.id} style={styles.slide}>
            <LinearGradient colors={slide.gradient as [string, string, ...string[]]} style={styles.gradientBackground} />
            <View style={styles.imageContainer}>
              <Image source={slide.image} style={styles.image} resizeMode="contain" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{slide.title}</Text>
              <Text style={styles.description}>{slide.description}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, i) => {
            const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [10, 20, 10],
              extrapolate: 'clamp',
            });
            return <Animated.View key={i} style={[styles.dot, { width: dotWidth }]} />;
          })}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>{currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Continue'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  slide: { width, alignItems: 'center', justifyContent: 'center' },
  gradientBackground: { ...StyleSheet.absoluteFillObject },
  imageContainer: { flex: 0.6, justifyContent: 'center', alignItems: 'center' },
  image: { width: width * 0.7, height: width * 0.7 },
  textContainer: { flex: 0.4, paddingHorizontal: 40, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 15 },
  description: { fontSize: 16, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 24 },
  footer: { position: 'absolute', bottom: 40, width: '100%', paddingHorizontal: 40 },
  pagination: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  dot: { height: 10, borderRadius: 5, backgroundColor: '#fff', marginHorizontal: 5 },
  button: { backgroundColor: '#fff', height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#333', fontSize: 18, fontWeight: '700' },
});
