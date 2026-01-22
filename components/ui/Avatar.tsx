import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'busy';
  style?: ViewStyle;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  status = 'online',
  style,
}: AvatarProps) {
  const theme = useTheme();
  
  const sizeValues = {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  };
  
  const statusSize = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
  };
  
  const fontSize = {
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  };
  
  const currentSize = sizeValues[size];
  const currentStatusSize = statusSize[size];
  const currentFontSize = fontSize[size];
  
  const getInitials = (fullName?: string): string => {
    if (!fullName) return '?';
    const parts = fullName.split(' ');
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return fullName.slice(0, 2).toUpperCase();
  };
  
  const statusColors = {
    online: '#22c55e',
    offline: '#9ca3af',
    busy: '#ef4444',
  };
  
  return (
    <View style={[{ width: currentSize, height: currentSize }, style]}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
            },
          ]}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
              backgroundColor: theme.primary,
            },
          ]}
        >
          <Text
            style={[
              styles.initials,
              { fontSize: currentFontSize, color: '#ffffff' },
            ]}
          >
            {getInitials(name)}
          </Text>
        </View>
      )}
      {showStatus && (
        <View
          style={[
            styles.statusIndicator,
            {
              width: currentStatusSize,
              height: currentStatusSize,
              borderRadius: currentStatusSize / 2,
              backgroundColor: statusColors[status],
              borderColor: theme.background,
            },
          ]}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#e5e7eb',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '600',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 2,
  },
});