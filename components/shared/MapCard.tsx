import React from 'react';
import { View, Text, StyleSheet, Pressable, ViewStyle } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { Location } from '@/types';

interface MapCardProps {
  location: Location;
  onPress?: () => void;
  height?: number;
  showMarker?: boolean;
  style?: ViewStyle;
}

export function MapCard({
  location,
  onPress,
  height = 150,
  showMarker = true,
  style,
}: MapCardProps) {
  const theme = useTheme();
  
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.container,
        {
          height,
          backgroundColor: theme.card,
          shadowColor: '#000',
        },
        style,
      ]}
    >
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        scrollEnabled={false}
        zoomEnabled={false}
        pitchEnabled={false}
        rotateEnabled={false}
      >
        {showMarker && (
          <Marker
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
          >
            <View style={[styles.marker, { backgroundColor: theme.primary }]}>
              <Ionicons name="location" size={16} color="#fff" />
            </View>
          </Marker>
        )}
      </MapView>
      {location.address && (
        <View style={[styles.overlay, { backgroundColor: theme.card + 'ee' }]}>
          <Ionicons name="location" size={14} color={theme.primary} />
          <Text
            style={[styles.address, { color: theme.text }]}
            numberOfLines={1}
          >
            {location.address}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  map: {
    flex: 1,
  },
  marker: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  address: {
    flex: 1,
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 6,
  },
});