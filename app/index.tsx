import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withDelay,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '@/store/useStore';
import { useAuthStore } from '@/store/useAuthStore';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const isOnboarded = useAuthStore((state) => state.isOnboarded);
  
  const logoScale = useSharedValue(0.5);
  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const textTranslateY = useSharedValue(20);
  const taglineOpacity = useSharedValue(0);
  
  const navigate = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.replace('/(auth)/login');
    }
  };
  
  useEffect(() => {
    // Logo animation
    logoScale.value = withSpring(1, { damping: 12, stiffness: 100 });
    logoOpacity.value = withTiming(1, { duration: 600 });
    
    // Text animations
    textOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));
    textTranslateY.value = withDelay(400, withSpring(0, { damping: 15 }));
    
    // Tagline animation
    taglineOpacity.value = withDelay(700, withTiming(1, { duration: 500 }));
    
    // Navigate after delay
    const timeout = setTimeout(() => {
      navigate();
    }, 2500);
    
    return () => clearTimeout(timeout);
  }, []);
  
  const logoAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: logoScale.value }],
    opacity: logoOpacity.value,
  }));
  
  const textAnimatedStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textTranslateY.value }],
  }));
  
  const taglineAnimatedStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));
  
  return (
    <ImageBackground
      source={{ uri: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200' }}
      style={styles.container}
    >
      <LinearGradient
        colors={['rgba(249,115,22,0.9)', 'rgba(239,68,68,0.85)', 'rgba(236,72,153,0.9)']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
            <LinearGradient
              colors={['rgba(255,255,255,0.2)', 'rgba(255,255,255,0.1)']}
              style={styles.logoBg}
            >
              <Ionicons name="navigate" size={60} color="#fff" />
            </LinearGradient>
          </Animated.View>
          
          <Animated.Text style={[styles.title, textAnimatedStyle]}>
            Whenrak
          </Animated.Text>
          
          <Animated.Text style={[styles.tagline, taglineAnimatedStyle]}>
            Your journey, simplified
          </Animated.Text>
          
          <Animated.View style={[styles.features, taglineAnimatedStyle]}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="car-sport" size={20} color="#fff" />
              </View>
              <Text style={styles.featureText}>Taxi</Text>
            </View>
            <View style={styles.featureDivider} />
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="bus" size={20} color="#fff" />
              </View>
              <Text style={styles.featureText}>Bus</Text>
            </View>
            <View style={styles.featureDivider} />
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="boat" size={20} color="#fff" />
              </View>
              <Text style={styles.featureText}>Boat</Text>
            </View>
          </Animated.View>
        </View>
        
        <Animated.View style={[styles.footer, taglineAnimatedStyle]}>
          <Text style={styles.footerText}>Algeria's Transportation Marketplace</Text>
          <View style={styles.dots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </Animated.View>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoBg: {
    width: 120,
    height: 120,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 8,
    fontWeight: '500',
  },
  features: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20,
  },
  featureItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  featureDivider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  footer: {
    position: 'absolute',
    bottom: 60,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 16,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  dotActive: {
    backgroundColor: '#fff',
    width: 24,
  },
});