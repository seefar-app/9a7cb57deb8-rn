import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';
import { TransportOption as TransportOptionType } from '@/types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface TransportOptionProps {
  option: TransportOptionType;
  isSelected: boolean;
  onSelect: () => void;
}

export function TransportOptionCard({
  option,
  isSelected,
  onSelect,
}: TransportOptionProps) {
  const theme = useTheme();
  const scale = useSharedValue(1);
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  
  const handlePressIn = () => {
    scale.value = withSpring(0.97);
  };
  
  const handlePressOut = () => {
    scale.value = withSpring(1);
  };
  
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSelect();
  };
  
  const transportColors = {
    taxi: theme.taxi,
    bus: theme.bus,
    boat: theme.boat,
  };
  
  const transportIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
    taxi: 'car-sport',
    bus: 'bus',
    boat: 'boat',
  };
  
  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, styles.container]}
    >
      {isSelected ? (
        <LinearGradient
          colors={['#f97316', '#ef4444', '#ec4899']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.selectedCard]}
        >
          <Image source={{ uri: option.image }} style={styles.image} contentFit="cover" />
          <View style={styles.overlay}>
            <View style={styles.iconContainer}>
              <Ionicons
                name={transportIcons[option.type]}
                size={24}
                color="#fff"
              />
            </View>
            <Text style={styles.selectedName}>{option.name}</Text>
            <Text style={styles.selectedDescription}>{option.description}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.selectedPrice}>
                {option.basePrice} DA
              </Text>
              <Text style={styles.selectedCapacity}>{option.capacity}</Text>
            </View>
          </View>
          <View style={styles.checkmark}>
            <Ionicons name="checkmark-circle" size={24} color="#fff" />
          </View>
        </LinearGradient>
      ) : (
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
              borderWidth: 1,
            },
          ]}
        >
          <Image source={{ uri: option.image }} style={styles.image} contentFit="cover" />
          <View style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.4)' }]}>
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: transportColors[option.type] + '40' },
              ]}
            >
              <Ionicons
                name={transportIcons[option.type]}
                size={24}
                color={transportColors[option.type]}
              />
            </View>
            <Text style={[styles.name, { color: '#fff' }]}>{option.name}</Text>
            <Text style={[styles.description, { color: 'rgba(255,255,255,0.8)' }]}>
              {option.description}
            </Text>
            <View style={styles.priceRow}>
              <Text style={[styles.price, { color: '#fff' }]}>
                From {option.basePrice} DA
              </Text>
            </View>
          </View>
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 6,
  },
  card: {
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
  },
  selectedCard: {
    shadowColor: '#f97316',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    padding: 14,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
  },
  selectedName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  description: {
    fontSize: 12,
    marginTop: 2,
  },
  selectedDescription: {
    fontSize: 12,
    marginTop: 2,
    color: 'rgba(255,255,255,0.9)',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
  },
  selectedPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  selectedCapacity: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  checkmark: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
});