import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { format } from 'date-fns';
import { useTheme } from '@/hooks/useTheme';
import { Booking } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { StatusIndicator } from './StatusIndicator';

interface BookingCardProps {
  booking: Booking;
  onPress?: () => void;
  index?: number;
}

export function BookingCard({ booking, onPress, index = 0 }: BookingCardProps) {
  const theme = useTheme();
  
  const isActive = ['searching', 'driver_found', 'driver_arriving', 'pickup_reached', 'in_transit'].includes(booking.status);
  
  const statusVariant = (): 'success' | 'warning' | 'error' | 'info' => {
    switch (booking.status) {
      case 'completed':
        return 'success';
      case 'cancelled_by_user':
      case 'cancelled_by_driver':
        return 'error';
      case 'searching':
        return 'warning';
      default:
        return 'info';
    }
  };
  
  return (
    <Animated.View entering={FadeInDown.delay(index * 80)}>
      <Pressable
        onPress={onPress}
        style={[
          styles.container,
          {
            backgroundColor: theme.card,
            borderColor: isActive ? theme.primary + '40' : theme.border,
            borderWidth: isActive ? 2 : 1,
            shadowColor: isActive ? theme.primary : '#000',
          },
        ]}
      >
        {isActive && (
          <View style={[styles.activeBanner, { backgroundColor: theme.primary }]}>
            <StatusIndicator status={booking.status} showLabel={false} size="sm" />
            <Text style={styles.activeBannerText}>Active Ride</Text>
          </View>
        )}
        
        <View style={styles.header}>
          <View style={styles.transportInfo}>
            <Badge label={booking.transportType} variant={booking.transportType as 'taxi' | 'bus' | 'boat'} />
            <Text style={[styles.date, { color: theme.textSecondary }]}>
              {format(new Date(booking.createdAt), 'MMM d, yyyy • h:mm a')}
            </Text>
          </View>
          <Text style={[styles.fare, { color: theme.text }]}>{booking.fare} DA</Text>
        </View>
        
        <View style={styles.route}>
          <View style={styles.locationRow}>
            <View style={[styles.dot, { backgroundColor: theme.success }]} />
            <View style={[styles.line, { backgroundColor: theme.border }]} />
            <Text
              style={[styles.address, { color: theme.text }]}
              numberOfLines={1}
            >
              {booking.pickupLocation.address}
            </Text>
          </View>
          <View style={styles.locationRow}>
            <View style={[styles.dot, { backgroundColor: theme.error }]} />
            <Text
              style={[styles.address, { color: theme.text }]}
              numberOfLines={1}
            >
              {booking.dropoffLocation.address}
            </Text>
          </View>
        </View>
        
        {booking.driver && (
          <View style={[styles.driverSection, { borderTopColor: theme.border }]}>
            <Avatar source={booking.driver.avatar} name={booking.driver.name} size="sm" />
            <View style={styles.driverInfo}>
              <Text style={[styles.driverName, { color: theme.text }]}>
                {booking.driver.name}
              </Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={12} color="#fbbf24" />
                <Text style={[styles.rating, { color: theme.textSecondary }]}>
                  {booking.driver.rating.toFixed(1)}
                </Text>
              </View>
            </View>
            {!isActive && booking.rating && (
              <View style={styles.userRating}>
                <Text style={[styles.userRatingLabel, { color: theme.textSecondary }]}>
                  Your rating
                </Text>
                <View style={styles.starsRow}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Ionicons
                      key={star}
                      name={star <= booking.rating! ? 'star' : 'star-outline'}
                      size={14}
                      color="#fbbf24"
                    />
                  ))}
                </View>
              </View>
            )}
          </View>
        )}
        
        {isActive && (
          <View style={[styles.footer, { borderTopColor: theme.border }]}>
            <StatusIndicator status={booking.status} size="md" />
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  activeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  activeBannerText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 16,
    paddingBottom: 12,
  },
  transportInfo: {
    gap: 6,
  },
  date: {
    fontSize: 12,
    marginTop: 4,
  },
  fare: {
    fontSize: 18,
    fontWeight: '700',
  },
  route: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 12,
  },
  line: {
    position: 'absolute',
    left: 4,
    top: 12,
    width: 2,
    height: 20,
  },
  address: {
    flex: 1,
    fontSize: 14,
    marginVertical: 8,
  },
  driverSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
  },
  driverInfo: {
    flex: 1,
    marginLeft: 10,
  },
  driverName: {
    fontSize: 14,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  rating: {
    fontSize: 12,
  },
  userRating: {
    alignItems: 'flex-end',
  },
  userRatingLabel: {
    fontSize: 10,
    marginBottom: 2,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  footer: {
    padding: 14,
    borderTopWidth: 1,
  },
});