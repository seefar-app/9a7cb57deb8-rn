import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';

const { height } = Dimensions.get('window');

export default function SignupScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const login = useStore((state) => state.login);
  
  const handleSignup = async () => {
    if (!firstName || !lastName || !email || !phone || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      // Simulate signup then login
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const success = await login(email, password);
      if (success) {
        router.replace('/(tabs)');
      }
    } catch (err) {
      setError('Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200' }}
        style={styles.heroImage}
      >
        <LinearGradient
          colors={['rgba(249,115,22,0.85)', 'rgba(239,68,68,0.8)', 'rgba(236,72,153,0.85)']}
          style={styles.heroGradient}
        >
          <Pressable
            onPress={() => router.back()}
            style={[styles.backButton, { top: insets.top + 10 }]}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </Pressable>
          
          <View style={[styles.heroContent, { paddingTop: insets.top + 60 }]}>
            <Animated.View entering={FadeInDown.delay(100)}>
              <Text style={styles.heroTitle}>Create Account</Text>
              <Text style={styles.heroSubtitle}>
                Join thousands of travelers across Algeria
              </Text>
            </Animated.View>
          </View>
        </LinearGradient>
      </ImageBackground>
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={[styles.formContainer, { backgroundColor: theme.background }]}
          contentContainerStyle={[
            styles.formContent,
            { paddingBottom: insets.bottom + 20 },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View entering={FadeInUp.delay(200)}>
            <Card variant="elevated" style={styles.card}>
              {error ? (
                <View style={[styles.errorBanner, { backgroundColor: theme.errorLight }]}>
                  <Ionicons name="alert-circle" size={18} color={theme.error} />
                  <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>
                </View>
              ) : null}
              
              <View style={styles.nameRow}>
                <View style={styles.nameField}>
                  <Input
                    label="First Name"
                    placeholder="First name"
                    value={firstName}
                    onChangeText={setFirstName}
                    icon="person"
                  />
                </View>
                <View style={styles.nameField}>
                  <Input
                    label="Last Name"
                    placeholder="Last name"
                    value={lastName}
                    onChangeText={setLastName}
                  />
                </View>
              </View>
              
              <Input
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                icon="mail"
                keyboardType="email-address"
                autoCapitalize="none"
              />
              
              <Input
                label="Phone Number"
                placeholder="+213 XXX XXX XXX"
                value={phone}
                onChangeText={setPhone}
                icon="call"
                keyboardType="phone-pad"
              />
              
              <Input
                label="Password"
                placeholder="Create a password"
                value={password}
                onChangeText={setPassword}
                icon="lock-closed"
                secureTextEntry
              />
              
              <Text style={[styles.termsText, { color: theme.textSecondary }]}>
                By signing up, you agree to our{' '}
                <Text style={{ color: theme.primary }}>Terms of Service</Text>
                {' '}and{' '}
                <Text style={{ color: theme.primary }}>Privacy Policy</Text>
              </Text>
              
              <Button
                title="Create Account"
                onPress={handleSignup}
                loading={loading}
                fullWidth
                size="lg"
                style={{ marginTop: 16 }}
              />
            </Card>
            
            <View style={styles.loginPrompt}>
              <Text style={[styles.loginText, { color: theme.textSecondary }]}>
                Already have an account?
              </Text>
              <Pressable onPress={() => router.back()}>
                <Text style={[styles.loginLink, { color: theme.primary }]}>
                  {' '}Sign In
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroImage: {
    height: height * 0.28,
  },
  heroGradient: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    padding: 24,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
  },
  keyboardView: {
    flex: 1,
  },
  formContainer: {
    flex: 1,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -24,
  },
  formContent: {
    padding: 24,
  },
  card: {
    padding: 24,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    gap: 8,
  },
  errorText: {
    fontSize: 14,
    fontWeight: '500',
  },
  nameRow: {
    flexDirection: 'row',
    gap: 12,
  },
  nameField: {
    flex: 1,
  },
  termsText: {
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 8,
  },
  loginPrompt: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  loginText: {
    fontSize: 15,
  },
  loginLink: {
    fontSize: 15,
    fontWeight: '700',
  },
});