import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';

interface MenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  onPress: () => void;
  badge?: string;
}

export default function ProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const { user, bookings, logout } = useStore();
  
  const completedRides = bookings.filter((b) => b.status === 'completed').length;
  
  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: () => {
          Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };
  
  const menuSections: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Account',
      items: [
        {
          id: 'personal',
          title: 'Personal Information',
          subtitle: 'Name, phone, email',
          icon: 'person',
          iconColor: theme.primary,
          onPress: () => {},
        },
        {
          id: 'saved',
          title: 'Saved Addresses',
          subtitle: `${user?.savedAddresses.length || 0} addresses`,
          icon: 'location',
          iconColor: theme.success,
          onPress: () => {},
        },
        {
          id: 'payment',
          title: 'Payment Methods',
          subtitle: 'Manage your cards',
          icon: 'card',
          iconColor: theme.info,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Wallet',
      items: [
        {
          id: 'balance',
          title: 'Wallet Balance',
          subtitle: `${user?.walletBalance || 0} DA available`,
          icon: 'wallet',
          iconColor: theme.accent,
          onPress: () => {},
          badge: `${user?.walletBalance || 0} DA`,
        },
        {
          id: 'promo',
          title: 'Promo Codes',
          subtitle: 'Enter a promo code',
          icon: 'ticket',
          iconColor: theme.error,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'notifications',
          title: 'Notifications',
          subtitle: 'Manage notifications',
          icon: 'notifications',
          iconColor: theme.warning,
          onPress: () => {},
        },
        {
          id: 'language',
          title: 'Language',
          subtitle: 'English',
          icon: 'globe',
          iconColor: theme.info,
          onPress: () => {},
        },
        {
          id: 'theme',
          title: 'Theme',
          subtitle: 'System default',
          icon: 'color-palette',
          iconColor: theme.primary,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          id: 'help',
          title: 'Help Center',
          icon: 'help-circle',
          iconColor: theme.textSecondary,
          onPress: () => {},
        },
        {
          id: 'safety',
          title: 'Safety',
          icon: 'shield-checkmark',
          iconColor: theme.success,
          onPress: () => {},
        },
        {
          id: 'about',
          title: 'About Whenrak',
          icon: 'information-circle',
          iconColor: theme.textSecondary,
          onPress: () => {},
        },
      ],
    },
  ];
  
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <LinearGradient
          colors={['#f97316', '#ef4444', '#ec4899']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top + 16 }]}
        >
          <Animated.View entering={FadeInDown.delay(100)} style={styles.profileSection}>
            <Avatar
              source={user?.avatar}
              name={user ? `${user.firstName} ${user.lastName}` : 'Guest'}
              size="xl"
              showStatus
              status="online"
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>
                {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
              </Text>
              <Text style={styles.profileEmail}>{user?.email || 'No email'}</Text>
              <View style={styles.profileStats}>
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{completedRides}</Text>
                  <Text style={styles.profileStatLabel}>Rides</Text>
                </View>
                <View style={styles.profileStatDivider} />
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>4.9</Text>
                  <Text style={styles.profileStatLabel}>Rating</Text>
                </View>
                <View style={styles.profileStatDivider} />
                <View style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>
                    {user?.savedAddresses.length || 0}
                  </Text>
                  <Text style={styles.profileStatLabel}>Places</Text>
                </View>
              </View>
            </View>
          </Animated.View>
          
          <Pressable style={styles.editButton}>
            <Ionicons name="pencil" size={18} color="#fff" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </Pressable>
        </LinearGradient>
        
        {/* Menu Sections */}
        <View style={styles.menuContainer}>
          {menuSections.map((section, sectionIndex) => (
            <Animated.View
              key={section.title}
              entering={FadeInDown.delay(200 + sectionIndex * 100)}
            >
              <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
                {section.title}
              </Text>
              <Card variant="elevated" padding="none" style={styles.menuCard}>
                {section.items.map((item, index) => (
                  <Pressable
                    key={item.id}
                    style={[
                      styles.menuItem,
                      index < section.items.length - 1 && {
                        borderBottomWidth: 1,
                        borderBottomColor: theme.border,
                      },
                    ]}
                    onPress={item.onPress}
                  >
                    <View
                      style={[
                        styles.menuIcon,
                        { backgroundColor: (item.iconColor || theme.primary) + '15' },
                      ]}
                    >
                      <Ionicons
                        name={item.icon}
                        size={20}
                        color={item.iconColor || theme.primary}
                      />
                    </View>
                    <View style={styles.menuContent}>
                      <Text style={[styles.menuTitle, { color: theme.text }]}>
                        {item.title}
                      </Text>
                      {item.subtitle && (
                        <Text style={[styles.menuSubtitle, { color: theme.textSecondary }]}>
                          {item.subtitle}
                        </Text>
                      )}
                    </View>
                    {item.badge && (
                      <View style={[styles.menuBadge, { backgroundColor: theme.primaryLight }]}>
                        <Text style={[styles.menuBadgeText, { color: theme.primary }]}>
                          {item.badge}
                        </Text>
                      </View>
                    )}
                    <Ionicons name="chevron-forward" size={20} color={theme.textTertiary} />
                  </Pressable>
                ))}
              </Card>
            </Animated.View>
          ))}
          
          {/* Logout Button */}
          <Animated.View entering={FadeInDown.delay(600)}>
            <Pressable
              style={[styles.logoutButton, { backgroundColor: theme.errorLight }]}
              onPress={handleLogout}
            >
              <Ionicons name="log-out" size={20} color={theme.error} />
              <Text style={[styles.logoutText, { color: theme.error }]}>
                Sign Out
              </Text>
            </Pressable>
          </Animated.View>
          
          {/* App Version */}
          <Text style={[styles.version, { color: theme.textTertiary }]}>
            Whenrak v1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 16,
  },
  profileName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#fff',
  },
  profileEmail: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
  },
  profileStat: {
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
  },
  profileStatLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  profileStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 20,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  menuContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginTop: 8,
  },
  menuCard: {
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  menuBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginRight: 8,
  },
  menuBadgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
    borderRadius: 16,
    marginTop: 8,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '600',
  },
  version: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: 24,
  },
});