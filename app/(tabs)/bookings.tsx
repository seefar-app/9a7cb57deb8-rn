import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Card } from '@/components/ui/Card';
import { BookingCard } from '@/components/shared/BookingCard';

type Tab = 'active' | 'history';

export default function BookingsScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>('active');
  const [refreshing, setRefreshing] = useState(false);
  
  const { bookings, activeBooking } = useStore();
  
  const activeBookings = bookings.filter((b) =>
    ['searching', 'driver_found', 'driver_arriving', 'pickup_reached', 'in_transit'].includes(b.status)
  );
  
  const historyBookings = bookings.filter((b) =>
    ['completed', 'cancelled_by_user', 'cancelled_by_driver'].includes(b.status)
  );
  
  const displayedBookings = activeTab === 'active' ? activeBookings : historyBookings;
  
  const onRefresh = async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  };
  
  const handleBookingPress = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;
    
    if (['completed', 'cancelled_by_user', 'cancelled_by_driver'].includes(booking.status)) {
      router.push(`/ride-history/${bookingId}`);
    } else {
      router.push(`/booking/${bookingId}`);
    }
  };
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <LinearGradient
        colors={['#f97316', '#ef4444', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.header, { paddingTop: insets.top + 16 }]}
      >
        <Animated.View entering={FadeInDown.delay(100)}>
          <Text style={styles.headerTitle}>My Bookings</Text>
          <Text style={styles.headerSubtitle}>
            {activeBookings.length} active • {historyBookings.length} completed
          </Text>
        </Animated.View>
      </LinearGradient>
      
      {/* Tabs */}
      <View style={[styles.tabContainer, { backgroundColor: theme.background }]}>
        <Pressable
          style={[
            styles.tab,
            activeTab === 'active' && styles.tabActive,
            activeTab === 'active' && { backgroundColor: theme.primary },
          ]}
          onPress={() => setActiveTab('active')}
        >
          <Ionicons
            name="time"
            size={18}
            color={activeTab === 'active' ? '#fff' : theme.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              { color: activeTab === 'active' ? '#fff' : theme.textSecondary },
            ]}
          >
            Active ({activeBookings.length})
          </Text>
        </Pressable>
        
        <Pressable
          style={[
            styles.tab,
            activeTab === 'history' && styles.tabActive,
            activeTab === 'history' && { backgroundColor: theme.primary },
          ]}
          onPress={() => setActiveTab('history')}
        >
          <Ionicons
            name="checkmark-done"
            size={18}
            color={activeTab === 'history' ? '#fff' : theme.textSecondary}
          />
          <Text
            style={[
              styles.tabText,
              { color: activeTab === 'history' ? '#fff' : theme.textSecondary },
            ]}
          >
            History ({historyBookings.length})
          </Text>
        </Pressable>
      </View>
      
      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.primary}
          />
        }
      >
        {displayedBookings.length > 0 ? (
          displayedBookings.map((booking, index) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onPress={() => handleBookingPress(booking.id)}
              index={index}
            />
          ))
        ) : (
          <Animated.View
            entering={FadeInDown.delay(200)}
            style={styles.emptyContainer}
          >
            <Card variant="outlined" style={styles.emptyCard}>
              <View
                style={[
                  styles.emptyIcon,
                  { backgroundColor: theme.backgroundSecondary },
                ]}
              >
                <Ionicons
                  name={activeTab === 'active' ? 'car' : 'receipt'}
                  size={48}
                  color={theme.textTertiary}
                />
              </View>
              <Text style={[styles.emptyTitle, { color: theme.text }]}>
                {activeTab === 'active' ? 'No active rides' : 'No ride history'}
              </Text>
              <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                {activeTab === 'active'
                  ? 'Book a ride to see it here'
                  : 'Your completed rides will appear here'}
              </Text>
              {activeTab === 'active' && (
                <Pressable
                  style={[styles.emptyButton, { backgroundColor: theme.primary }]}
                  onPress={() => router.push('/(tabs)')}
                >
                  <Text style={styles.emptyButtonText}>Book a Ride</Text>
                </Pressable>
              )}
            </Card>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    marginTop: -12,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
  },
  tabActive: {},
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  emptyContainer: {
    paddingTop: 40,
  },
  emptyCard: {
    alignItems: 'center',
    padding: 32,
  },
  emptyIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyButton: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
  },
  emptyButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});