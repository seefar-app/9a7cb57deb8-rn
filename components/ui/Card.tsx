import React from 'react';
import { Pressable, View, ViewStyle, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'default' | 'elevated' | 'gradient' | 'outlined';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function Card({
  children,
  onPress,
  variant = 'default',
  padding = 'md',
  style,
}: CardProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  
  const handlePressIn = () => {
    if (onPress) {
      scale.value = withSpring(0.98);
    }
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1);
  };
  
  const handlePress = () => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };
  
  const paddingValues = {
    none: 0,
    sm: 12,
    md: 16,
    lg: 24,
  };
  
  const baseStyle: ViewStyle = {
    borderRadius: 24,
    padding: paddingValues[padding],
    overflow: 'hidden',
  };
  
  const variantStyles: Record<string, ViewStyle> = {
    default: {
      backgroundColor: theme.card,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    elevated: {
      backgroundColor: theme.cardElevated,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
      elevation: 6,
    },
    outlined: {
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.border,
    },
    gradient: {},
  };
  
  if (variant === 'gradient') {
    const Container = onPress ? AnimatedPressable : Animated.View;
    return (
      <Container
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[animatedStyle, style]}
      >
        <LinearGradient
          colors={['#f97316', '#ef4444', '#ec4899']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[baseStyle]}
        >
          {children}
        </LinearGradient>
      </Container>
    );
  }
  
  if (onPress) {
    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[animatedStyle, baseStyle, variantStyles[variant], style]}
      >
        {children}
      </AnimatedPressable>
    );
  }
  
  return (
    <View style={[baseStyle, variantStyles[variant], style]}>
      {children}
    </View>
  );
}