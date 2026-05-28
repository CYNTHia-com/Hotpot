import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Image, Dimensions, StatusBar, Animated, TouchableWithoutFeedback } from 'react-native';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const router = useRouter();
  
  // Animation values for premium transition
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 1. Play premium entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 15,
        friction: 6,
        useNativeDriver: true,
      })
    ]).start();

    // 2. Automatically navigate to the welcome screen after 2.5 seconds
    timerRef.current = setTimeout(() => {
      navigateToWelcome();
    }, 2500);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const navigateToWelcome = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    router.replace('/welcome');
  };

  return (
    <TouchableWithoutFeedback onPress={navigateToWelcome}>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
        
        {/* Animated Brand Logo in Center */}
        <Animated.View 
          style={[
            styles.logoContainer, 
            { 
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }]
            }
          ]}
        >
          <Image 
            source={require('../assets/images/hotpot.png')} 
            style={styles.logoImage} 
            resizeMode="contain"
          />
        </Animated.View>

        {/* Dynamic Subtle Indicator Accent at Bottom */}
        <View style={styles.footerAccent}>
          <View style={styles.accentDotActive} />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: width * 0.8,
    height: 120,
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  footerAccent: {
    position: 'absolute',
    bottom: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accentDotActive: {
    width: 24,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#D31E00', // Brand Accent Red
  },
});
