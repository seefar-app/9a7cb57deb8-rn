import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'taxi' | 'bus' | 'boat';
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'default', size = 'md', style }: BadgeProps) {
  const theme = useTheme();
  
  const variantStyles = {
    default: {
      backgroundColor: theme.backgroundTertiary,
      textColor: theme.text,
    },
    success: {
      backgroundColor: theme.successLight,
      textColor: theme.success,
    },
    warning: {
      backgroundColor: theme.warningLight,
      textColor: theme.warning,
    },
    error: {
      backgroundColor: theme.errorLight,
      textColor: theme.error,
    },
    info: {
      backgroundColor: theme.infoLight,
      textColor: theme.info,
    },
    taxi: {
      backgroundColor: '#fef3c7',
      textColor: theme.taxi,
    },
    bus: {
      backgroundColor: '#ede9fe',
      textColor: theme.bus,
    },
    boat: {
      backgroundColor: '#e0f2fe',
      textColor: theme.boat,
    },
  };
  
  const sizeStyles = {
    sm: { paddingVertical: 4, paddingHorizontal: 8, fontSize: 10 },
    md: { paddingVertical: 6, paddingHorizontal: 12, fontSize: 12 },
  };
  
  const currentVariant = variantStyles[variant];
  const currentSize = sizeStyles[size];
  
  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: currentVariant.backgroundColor,
          paddingVertical: currentSize.paddingVertical,
          paddingHorizontal: currentSize.paddingHorizontal,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          {
            color: currentVariant.textColor,
            fontSize: currentSize.fontSize,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  label: {
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});