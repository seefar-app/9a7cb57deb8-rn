import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Driver, Vehicle } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';

interface DriverCardProps {
  driver: Driver;
  vehicle?: Vehicle;
  onPress?: () => void;
  onCall?: () => void;
  onChat?: () => void;
  showActions?: boolean;
  index?: number;
}

export function DriverCard({
  driver,
  vehicle,
  onPress,
  onCall,
  onChat,
  showActions = false,
  index = 0,
}: DriverCardProps) {
  const theme = useTheme();
  
  return (
    <Animated.View entering={FadeInRight.delay(index * 100)}>
      <Pressable
        onPress={onPress}
        style={[
          styles.container,
          {
            backgroundColor: theme.card,
            shadowColor: '#000',
          },
        ]}
      >
        <View style={styles.header}>
          <Avatar source={driver.avatar} name={driver.name} size="lg" showStatus status="online" />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, { color: theme.text }]}>{driver.name}</Text>
              {driver.verificationStatus === 'verified' && (
                <Ionicons name="checkmark-circle" size={18} color={theme.success} />
              )}
            </View>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Ionicons name="star" size={14} color="#fbbf24" />
                <Text style={[styles.statText, { color: theme.text }]}>
                  {driver.rating.toFixed(1)}
                </Text>
              </View>
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
              <Text style={[styles.trips, { color: theme.textSecondary }]}>
                {driver.totalRides} trips
              </Text>
              <View style={[styles.divider, { backgroundColor: theme.border }]} />
              <Text style={[styles.experience, { color: theme.textSecondary }]}>
                {driver.yearsExperience}y exp
              </Text>
            </View>
          </View>
        </View>
        
        {vehicle && (
          <View style={[styles.vehicleSection, { borderTopColor: theme.border }]}>
            <Image
              source={{ uri: vehicle.image }}
              style={styles.vehicleImage}
              contentFit="cover"
            />
            <View style={styles.vehicleInfo}>
              <Text style={[styles.vehicleModel, { color: theme.text }]}>
                {vehicle.model}
              </Text>
              <Text style={[styles.vehiclePlate, { color: theme.textSecondary }]}>
                {vehicle.licensePlate} • {vehicle.color}
              </Text>
            </View>
            <Badge
              label={vehicle.type}
              variant={vehicle.type as 'taxi' | 'bus' | 'boat'}
              size="sm"
            />
          </View>
        )}
        
        {showActions && (
          <View style={[styles.actions, { borderTopColor: theme.border }]}>
            <Pressable
              style={[styles.actionButton, { backgroundColor: theme.successLight }]}
              onPress={onCall}
            >
              <Ionicons name="call" size={20} color={theme.success} />
              <Text style={[styles.actionText, { color: theme.success }]}>Call</Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, { backgroundColor: theme.primaryLight }]}
              onPress={onChat}
            >
              <Ionicons name="chatbubble" size={20} color={theme.primary} />
              <Text style={[styles.actionText, { color: theme.primary }]}>Chat</Text>
            </Pressable>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 14,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 12,
    marginHorizontal: 10,
  },
  trips: {
    fontSize: 13,
  },
  experience: {
    fontSize: 13,
  },
  vehicleSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  vehicleImage: {
    width: 60,
    height: 40,
    borderRadius: 8,
  },
  vehicleInfo: {
    flex: 1,
    marginLeft: 12,
  },
  vehicleModel: {
    fontSize: 14,
    fontWeight: '600',
  },
  vehiclePlate: {
    fontSize: 12,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
});