import React, { useState, useRef, useCallback, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomSheet, { BottomSheetView, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useLocation } from '@/hooks/useLocation';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { LocationInput } from '@/components/shared/LocationInput';
import { TransportOptionCard } from '@/components/shared/TransportOption';
import { PriceBreakdown } from '@/components/shared/PriceBreakdown';
import { TransportType, Location } from '@/types';

const { width, height } = Dimensions.get('window');

const ALGERIA_CENTER = {
  latitude: 36.7538,
  longitude: 3.0588,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function HomeScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const mapRef = useRef<MapView>(null);
  
  const { location, loading: locationLoading } = useLocation();
  
  const {
    user,
    transportOptions,
    selectedTransportType,
    pickupLocation,
    dropoffLocation,
    setPickupLocation,
    setDropoffLocation,
    setSelectedTransportType,
    createBooking,
    isLoading,
    activeBooking,
  } = useStore();
  
  const [step, setStep] = useState<'select' | 'confirm'>('select');
  const snapPoints = useMemo(() => ['40%', '75%', '95%'], []);
  
  // Set user's current location as pickup
  useEffect(() => {
    if (location && !pickupLocation) {
      setPickupLocation({
        address: location.address || 'Current Location',
        latitude: location.latitude,
        longitude: location.longitude,
      });
    }
  }, [location]);
  
  // Navigate to active booking if exists
  useEffect(() => {
    if (activeBooking) {
      router.push(`/booking/${activeBooking.id}`);
    }
  }, [activeBooking]);
  
  const handleSelectTransport = (type: TransportType) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedTransportType(type);
  };
  
  const handleContinue = () => {
    if (!pickupLocation || !dropoffLocation) {
      Alert.alert('Missing Locations', 'Please select pickup and dropoff locations');
      return;
    }
    if (!selectedTransportType) {
      Alert.alert('Select Transport', 'Please select a transport type');
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setStep('confirm');
    bottomSheetRef.current?.snapToIndex(2);
  };
  
  const handleConfirmBooking = async () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const booking = await createBooking();
      router.push(`/booking/${booking.id}`);
    } catch (error) {
      Alert.alert('Booking Failed', 'Please try again');
    }
  };
  
  const handleBack = () => {
    setStep('select');
    bottomSheetRef.current?.snapToIndex(1);
  };
  
  const selectedOption = transportOptions.find((o) => o.type === selectedTransportType);
  
  const estimatedDistance = pickupLocation && dropoffLocation
    ? Math.round(Math.random() * 15 + 5)
    : 0;
  
  const estimatedPrice = selectedOption
    ? Math.round(selectedOption.basePrice + estimatedDistance * selectedOption.pricePerKm)
    : 0;
  
  const mapRegion = location
    ? {
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      }
    : ALGERIA_CENTER;
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Map */}
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={mapRegion}
        showsUserLocation
        showsMyLocationButton={false}
        showsCompass={false}
      >
        {pickupLocation && (
          <Marker
            coordinate={{
              latitude: pickupLocation.latitude,
              longitude: pickupLocation.longitude,
            }}
          >
            <View style={[styles.marker, { backgroundColor: theme.success }]}>
              <Ionicons name="location" size={16} color="#fff" />
            </View>
          </Marker>
        )}
        
        {dropoffLocation && (
          <Marker
            coordinate={{
              latitude: dropoffLocation.latitude,
              longitude: dropoffLocation.longitude,
            }}
          >
            <View style={[styles.marker, { backgroundColor: theme.error }]}>
              <Ionicons name="flag" size={16} color="#fff" />
            </View>
          </Marker>
        )}
        
        {pickupLocation && dropoffLocation && (
          <Polyline
            coordinates={[
              { latitude: pickupLocation.latitude, longitude: pickupLocation.longitude },
              { latitude: dropoffLocation.latitude, longitude: dropoffLocation.longitude },
            ]}
            strokeColor={theme.primary}
            strokeWidth={3}
            lineDashPattern={[10, 5]}
          />
        )}
      </MapView>
      
      {/* Header */}
      <LinearGradient
        colors={['rgba(0,0,0,0.5)', 'transparent']}
        style={[styles.header, { paddingTop: insets.top }]}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good morning!</Text>
            <Text style={styles.userName}>{user?.firstName || 'Guest'}</Text>
          </View>
          <Pressable onPress={() => router.push('/(tabs)/profile')}>
            <Avatar
              source={user?.avatar}
              name={user ? `${user.firstName} ${user.lastName}` : 'Guest'}
              size="md"
            />
          </Pressable>
        </View>
      </LinearGradient>
      
      {/* My Location Button */}
      <Pressable
        style={[styles.myLocationButton, { backgroundColor: theme.card }]}
        onPress={() => {
          if (location) {
            mapRef.current?.animateToRegion({
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            });
          }
        }}
      >
        <Ionicons name="locate" size={22} color={theme.primary} />
      </Pressable>
      
      {/* SOS Button */}
      <Pressable
        style={[styles.sosButton, { backgroundColor: theme.error }]}
        onPress={() => Alert.alert('SOS', 'Emergency services will be notified')}
      >
        <Ionicons name="alert" size={20} color="#fff" />
      </Pressable>
      
      {/* Bottom Sheet */}
      <BottomSheet
        ref={bottomSheetRef}
        index={1}
        snapPoints={snapPoints}
        backgroundStyle={{ backgroundColor: theme.background, borderRadius: 32 }}
        handleIndicatorStyle={{ backgroundColor: theme.border, width: 40 }}
      >
        {step === 'select' ? (
          <BottomSheetScrollView
            contentContainerStyle={styles.sheetContent}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View entering={FadeIn}>
              <Text style={[styles.sheetTitle, { color: theme.text }]}>
                Where are you going?
              </Text>
              
              {/* Location Inputs */}
              <View style={styles.locationInputs}>
                <LocationInput
                  label="Pickup"
                  value={pickupLocation}
                  onChange={setPickupLocation}
                  placeholder="Current location"
                  icon="location"
                />
                <LocationInput
                  label="Dropoff"
                  value={dropoffLocation}
                  onChange={setDropoffLocation}
                  placeholder="Where to?"
                  icon="flag"
                />
              </View>
              
              {/* Transport Options */}
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Choose your ride
              </Text>
              
              <View style={styles.transportGrid}>
                {transportOptions.map((option, index) => (
                  <TransportOptionCard
                    key={option.id}
                    option={option}
                    isSelected={selectedTransportType === option.type}
                    onSelect={() => handleSelectTransport(option.type)}
                  />
                ))}
              </View>
              
              {/* Quick Actions */}
              {user?.savedAddresses && user.savedAddresses.length > 0 && (
                <>
                  <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 24 }]}>
                    Saved places
                  </Text>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.savedPlaces}
                  >
                    {user.savedAddresses.map((address, index) => (
                      <Animated.View
                        key={address.id}
                        entering={FadeInDown.delay(index * 100)}
                      >
                        <Card
                          variant="outlined"
                          padding="sm"
                          onPress={() =>
                            setDropoffLocation({
                              address: address.address,
                              latitude: address.latitude,
                              longitude: address.longitude,
                            })
                          }
                          style={styles.savedPlaceCard}
                        >
                          <View style={[styles.savedPlaceIcon, { backgroundColor: theme.primaryLight }]}>
                            <Ionicons
                              name={address.label === 'Home' ? 'home' : 'briefcase'}
                              size={18}
                              color={theme.primary}
                            />
                          </View>
                          <View>
                            <Text style={[styles.savedPlaceLabel, { color: theme.text }]}>
                              {address.label}
                            </Text>
                            <Text
                              style={[styles.savedPlaceAddress, { color: theme.textSecondary }]}
                              numberOfLines={1}
                            >
                              {address.address}
                            </Text>
                          </View>
                        </Card>
                      </Animated.View>
                    ))}
                  </ScrollView>
                </>
              )}
              
              <View style={styles.buttonContainer}>
                <Button
                  title="Continue"
                  onPress={handleContinue}
                  disabled={!pickupLocation || !dropoffLocation || !selectedTransportType}
                  fullWidth
                  size="lg"
                  icon="arrow-forward"
                  iconPosition="right"
                />
              </View>
            </Animated.View>
          </BottomSheetScrollView>
        ) : (
          <BottomSheetScrollView
            contentContainerStyle={styles.sheetContent}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View entering={FadeIn}>
              <View style={styles.confirmHeader}>
                <Pressable onPress={handleBack} style={styles.backButton}>
                  <Ionicons name="arrow-back" size={24} color={theme.text} />
                </Pressable>
                <Text style={[styles.sheetTitle, { color: theme.text }]}>
                  Confirm booking
                </Text>
                <View style={{ width: 44 }} />
              </View>
              
              {/* Route Summary */}
              <Card variant="elevated" style={styles.routeCard}>
                <View style={styles.routeRow}>
                  <View style={[styles.routeDot, { backgroundColor: theme.success }]} />
                  <View style={[styles.routeLine, { backgroundColor: theme.border }]} />
                  <View style={styles.routeInfo}>
                    <Text style={[styles.routeLabel, { color: theme.textSecondary }]}>
                      Pickup
                    </Text>
                    <Text style={[styles.routeAddress, { color: theme.text }]} numberOfLines={1}>
                      {pickupLocation?.address}
                    </Text>
                  </View>
                </View>
                <View style={styles.routeRow}>
                  <View style={[styles.routeDot, { backgroundColor: theme.error }]} />
                  <View style={styles.routeInfo}>
                    <Text style={[styles.routeLabel, { color: theme.textSecondary }]}>
                      Dropoff
                    </Text>
                    <Text style={[styles.routeAddress, { color: theme.text }]} numberOfLines={1}>
                      {dropoffLocation?.address}
                    </Text>
                  </View>
                </View>
                
                <View style={[styles.tripStats, { borderTopColor: theme.border }]}>
                  <View style={styles.tripStat}>
                    <Ionicons name="navigate" size={18} color={theme.primary} />
                    <Text style={[styles.tripStatValue, { color: theme.text }]}>
                      {estimatedDistance} km
                    </Text>
                    <Text style={[styles.tripStatLabel, { color: theme.textSecondary }]}>
                      Distance
                    </Text>
                  </View>
                  <View style={[styles.tripStatDivider, { backgroundColor: theme.border }]} />
                  <View style={styles.tripStat}>
                    <Ionicons name="time" size={18} color={theme.primary} />
                    <Text style={[styles.tripStatValue, { color: theme.text }]}>
                      {Math.round(estimatedDistance * 2)} min
                    </Text>
                    <Text style={[styles.tripStatLabel, { color: theme.textSecondary }]}>
                      Duration
                    </Text>
                  </View>
                </View>
              </Card>
              
              {/* Selected Transport */}
              {selectedOption && (
                <Card variant="outlined" style={styles.selectedTransport}>
                  <View style={styles.selectedTransportRow}>
                    <View
                      style={[
                        styles.transportIcon,
                        { backgroundColor: theme[selectedOption.type] + '20' },
                      ]}
                    >
                      <Ionicons
                        name={
                          selectedOption.type === 'taxi'
                            ? 'car-sport'
                            : selectedOption.type === 'bus'
                            ? 'bus'
                            : 'boat'
                        }
                        size={24}
                        color={theme[selectedOption.type]}
                      />
                    </View>
                    <View style={styles.selectedTransportInfo}>
                      <Text style={[styles.selectedTransportName, { color: theme.text }]}>
                        {selectedOption.name}
                      </Text>
                      <Text style={[styles.selectedTransportDesc, { color: theme.textSecondary }]}>
                        {selectedOption.capacity} • {selectedOption.estimatedTime}
                      </Text>
                    </View>
                    <Pressable onPress={handleBack}>
                      <Text style={[styles.changeButton, { color: theme.primary }]}>
                        Change
                      </Text>
                    </Pressable>
                  </View>
                </Card>
              )}
              
              {/* Price Breakdown */}
              {selectedOption && (
                <PriceBreakdown
                  baseFare={selectedOption.basePrice}
                  distance={estimatedDistance}
                  pricePerKm={selectedOption.pricePerKm}
                  total={estimatedPrice}
                />
              )}
              
              {/* Payment Method */}
              <Card variant="outlined" style={styles.paymentCard}>
                <View style={styles.paymentRow}>
                  <View style={[styles.paymentIcon, { backgroundColor: theme.backgroundSecondary }]}>
                    <Ionicons name="card" size={20} color={theme.text} />
                  </View>
                  <View style={styles.paymentInfo}>
                    <Text style={[styles.paymentLabel, { color: theme.textSecondary }]}>
                      Payment method
                    </Text>
                    <Text style={[styles.paymentValue, { color: theme.text }]}>
                      Visa •••• 4242
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
                </View>
              </Card>
              
              <View style={styles.buttonContainer}>
                <Button
                  title={`Book ${selectedOption?.name || 'Ride'} for ${estimatedPrice} DA`}
                  onPress={handleConfirmBooking}
                  loading={isLoading}
                  fullWidth
                  size="lg"
                />
              </View>
            </Animated.View>
          </BottomSheetScrollView>
        )}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  greeting: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
  },
  marker: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  myLocationButton: {
    position: 'absolute',
    right: 20,
    bottom: height * 0.42,
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  sosButton: {
    position: 'absolute',
    right: 20,
    bottom: height * 0.42 + 60,
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ef4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  sheetContent: {
    padding: 24,
    paddingBottom: 120,
  },
  sheetTitle: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
  },
  locationInputs: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  transportGrid: {
    flexDirection: 'row',
    marginHorizontal: -6,
  },
  savedPlaces: {
    gap: 12,
  },
  savedPlaceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    minWidth: 180,
  },
  savedPlaceIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  savedPlaceLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  savedPlaceAddress: {
    fontSize: 12,
    marginTop: 2,
    maxWidth: 120,
  },
  buttonContainer: {
    marginTop: 24,
  },
  confirmHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  routeCard: {
    marginBottom: 16,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
    paddingVertical: 8,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 14,
    marginTop: 4,
  },
  routeLine: {
    position: 'absolute',
    left: 5,
    top: 24,
    width: 2,
    height: 30,
  },
  routeInfo: {
    flex: 1,
  },
  routeLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  routeAddress: {
    fontSize: 15,
    fontWeight: '600',
  },
  tripStats: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  tripStat: {
    flex: 1,
    alignItems: 'center',
  },
  tripStatValue: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  tripStatLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  tripStatDivider: {
    width: 1,
    height: 40,
    alignSelf: 'center',
  },
  selectedTransport: {
    marginBottom: 16,
  },
  selectedTransportRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transportIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  selectedTransportInfo: {
    flex: 1,
  },
  selectedTransportName: {
    fontSize: 16,
    fontWeight: '700',
  },
  selectedTransportDesc: {
    fontSize: 13,
    marginTop: 2,
  },
  changeButton: {
    fontSize: 14,
    fontWeight: '600',
  },
  paymentCard: {
    marginTop: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentLabel: {
    fontSize: 12,
    marginBottom: 2,
  },
  paymentValue: {
    fontSize: 15,
    fontWeight: '600',
  },
});