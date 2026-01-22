import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { BookingStatus } from '@/types';

interface StatusIndicatorProps {
  status: BookingStatus;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
}

export function StatusIndicator({
  status,
  showLabel = true,
  size = 'md',
  style,
}: StatusIndicatorProps) {
  const theme = useTheme();
  const pulse = useSharedValue(1);
  
  const isActive = ['searching', 'driver_found', 'driver_arriving', 'pickup_reached', 'in_transit'].includes(status);
  
  useEffect(() => {
    if (isActive) {
      pulse.value = withRepeat(
        withTiming(1.5, { duration: 1000 }),
        -1,
        true
      );
    }
  }, [isActive]);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isActive ? pulse.value : 1 }],
    opacity: isActive ? 0.5 : 1,
  }));
  
  const statusConfig: Record<BookingStatus, { color: string; label: string }> = {
    searching: { color: theme.warning, label: 'Searching for driver' },
    driver_found: { color: theme.info, label: 'Driver found' },
    driver_arriving: { color: theme.info, label: 'Driver arriving' },
    pickup_reached: { color: theme.primary, label: 'Driver arrived' },
    in_transit: { color: theme.success, label: 'On the way' },
    completed: { color: theme.success, label: 'Completed' },
    cancelled_by_user: { color: theme.error, label: 'Cancelled' },
    cancelled_by_driver: { color: theme.error, label: 'Cancelled by driver' },
  };
  
  const config = statusConfig[status];
  
  const sizeValues = {
    sm: { dot: 8, fontSize: 10 },
    md: { dot: 10, fontSize: 12 },
    lg: { dot: 12, fontSize: 14 },
  };
  
  const currentSize = sizeValues[size];
  
  return (
    <View style={[styles.container, style]}>
      <View style={styles.dotContainer}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              width: currentSize.dot * 2,
              height: currentSize.dot * 2,
              borderRadius: currentSize.dot,
              backgroundColor: config.color,
            },
            animatedStyle,
          ]}
        />
        <View
          style={[
            styles.dot,
            {
              width: currentSize.dot,
              height: currentSize.dot,
              borderRadius: currentSize.dot / 2,
              backgroundColor: config.color,
            },
          ]}
        />
      </View>
      {showLabel && (
        <Text
          style={[
            styles.label,
            { color: config.color, fontSize: currentSize.fontSize },
          ]}
        >
          {config.label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dotContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  pulseRing: {
    position: 'absolute',
  },
  dot: {},
  label: {
    fontWeight: '500',
  },
});