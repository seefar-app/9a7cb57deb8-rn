import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';

interface PriceBreakdownProps {
  baseFare: number;
  distance: number;
  pricePerKm: number;
  serviceFee?: number;
  discount?: number;
  total: number;
}

export function PriceBreakdown({
  baseFare,
  distance,
  pricePerKm,
  serviceFee = 50,
  discount = 0,
  total,
}: PriceBreakdownProps) {
  const theme = useTheme();
  const distanceFare = Math.round(distance * pricePerKm);
  
  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      <Text style={[styles.title, { color: theme.text }]}>Price Breakdown</Text>
      
      <View style={styles.rows}>
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Base fare</Text>
          <Text style={[styles.value, { color: theme.text }]}>{baseFare} DA</Text>
        </View>
        
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>
            Distance ({distance.toFixed(1)} km × {pricePerKm} DA)
          </Text>
          <Text style={[styles.value, { color: theme.text }]}>{distanceFare} DA</Text>
        </View>
        
        <View style={styles.row}>
          <Text style={[styles.label, { color: theme.textSecondary }]}>Service fee</Text>
          <Text style={[styles.value, { color: theme.text }]}>{serviceFee} DA</Text>
        </View>
        
        {discount > 0 && (
          <View style={styles.row}>
            <View style={styles.discountLabel}>
              <Ionicons name="ticket" size={14} color={theme.success} />
              <Text style={[styles.label, { color: theme.success, marginLeft: 4 }]}>
                Promo discount
              </Text>
            </View>
            <Text style={[styles.value, { color: theme.success }]}>-{discount} DA</Text>
          </View>
        )}
      </View>
      
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      
      <LinearGradient
        colors={['#f97316', '#ef4444', '#ec4899']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.totalContainer}
      >
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{total} DA</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  rows: {
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
  },
  discountLabel: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    marginVertical: 16,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  totalValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
  },
});