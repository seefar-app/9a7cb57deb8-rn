import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Input } from '@/components/ui/Input';
import { Location, SavedAddress } from '@/types';
import { useStore } from '@/store/useStore';

interface LocationInputProps {
  label: string;
  value: Location | null;
  onChange: (location: Location) => void;
  placeholder?: string;
  icon?: 'location' | 'flag';
}

const mockSearchResults: Location[] = [
  {
    address: 'Aeroport Houari Boumediene, Alger',
    latitude: 36.6910,
    longitude: 3.2153,
  },
  {
    address: 'Gare Routière Alger, 1er Novembre',
    latitude: 36.7650,
    longitude: 3.0520,
  },
  {
    address: 'Place des Martyrs, Alger Centre',
    latitude: 36.7835,
    longitude: 3.0598,
  },
  {
    address: 'Port d\'Alger, Waterfront',
    latitude: 36.7880,
    longitude: 3.0590,
  },
  {
    address: 'Riadh El Feth, El Madania',
    latitude: 36.7420,
    longitude: 3.0350,
  },
];

export function LocationInput({
  label,
  value,
  onChange,
  placeholder = 'Enter location',
  icon = 'location',
}: LocationInputProps) {
  const theme = useTheme();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const user = useStore((state) => state.user);
  
  const iconName = icon === 'location' ? 'location' : 'flag';
  const iconColor = icon === 'location' ? theme.success : theme.error;
  
  const filteredResults = mockSearchResults.filter((loc) =>
    loc.address.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleSelectLocation = (location: Location) => {
    onChange(location);
    setIsModalVisible(false);
    setSearchQuery('');
  };
  
  const handleSelectSavedAddress = (address: SavedAddress) => {
    onChange({
      address: address.address,
      latitude: address.latitude,
      longitude: address.longitude,
    });
    setIsModalVisible(false);
    setSearchQuery('');
  };
  
  return (
    <>
      <Pressable
        onPress={() => setIsModalVisible(true)}
        style={[
          styles.inputButton,
          { backgroundColor: theme.backgroundSecondary, borderColor: theme.border },
        ]}
      >
        <View style={[styles.iconContainer, { backgroundColor: iconColor + '20' }]}>
          <Ionicons name={iconName} size={18} color={iconColor} />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>
            {label}
          </Text>
          <Text
            style={[
              styles.value,
              { color: value ? theme.text : theme.textTertiary },
            ]}
            numberOfLines={1}
          >
            {value?.address || placeholder}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
      </Pressable>
      
      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={[styles.modal, { backgroundColor: theme.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>
              {label}
            </Text>
            <Pressable onPress={() => setIsModalVisible(false)}>
              <Ionicons name="close" size={24} color={theme.text} />
            </Pressable>
          </View>
          
          <Input
            placeholder="Search for a location..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            icon="search"
            autoFocus
          />
          
          {user?.savedAddresses && user.savedAddresses.length > 0 && !searchQuery && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                Saved Addresses
              </Text>
              {user.savedAddresses.map((address, index) => (
                <Animated.View
                  key={address.id}
                  entering={FadeInDown.delay(index * 50)}
                >
                  <Pressable
                    style={[
                      styles.resultItem,
                      { borderBottomColor: theme.border },
                    ]}
                    onPress={() => handleSelectSavedAddress(address)}
                  >
                    <View
                      style={[
                        styles.resultIcon,
                        { backgroundColor: theme.primaryLight },
                      ]}
                    >
                      <Ionicons
                        name={address.label === 'Home' ? 'home' : 'briefcase'}
                        size={18}
                        color={theme.primary}
                      />
                    </View>
                    <View style={styles.resultText}>
                      <Text style={[styles.resultLabel, { color: theme.text }]}>
                        {address.label}
                      </Text>
                      <Text
                        style={[styles.resultAddress, { color: theme.textSecondary }]}
                        numberOfLines={1}
                      >
                        {address.address}
                      </Text>
                    </View>
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          )}
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
              {searchQuery ? 'Search Results' : 'Popular Locations'}
            </Text>
            <FlatList
              data={filteredResults}
              keyExtractor={(item) => item.address}
              renderItem={({ item, index }) => (
                <Animated.View entering={FadeInDown.delay(index * 50)}>
                  <Pressable
                    style={[
                      styles.resultItem,
                      { borderBottomColor: theme.border },
                    ]}
                    onPress={() => handleSelectLocation(item)}
                  >
                    <View
                      style={[
                        styles.resultIcon,
                        { backgroundColor: theme.backgroundTertiary },
                      ]}
                    >
                      <Ionicons name="location" size={18} color={theme.textSecondary} />
                    </View>
                    <View style={styles.resultText}>
                      <Text
                        style={[styles.resultAddress, { color: theme.text }]}
                        numberOfLines={2}
                      >
                        {item.address}
                      </Text>
                    </View>
                  </Pressable>
                </Animated.View>
              )}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  inputButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 2,
  },
  value: {
    fontSize: 15,
    fontWeight: '500',
  },
  modal: {
    flex: 1,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  section: {
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  resultText: {
    flex: 1,
  },
  resultLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  resultAddress: {
    fontSize: 14,
  },
});