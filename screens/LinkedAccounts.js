import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { useToast } from '../components/Toast';

export default function LinkedAccounts({ navigation }) {
  const [googleConnected, setGoogleConnected] = useState(false);
  const [appleConnected, setAppleConnected] = useState(false);
  const [googleAuthenticator, setGoogleAuthenticator] = useState(false);
  const [appleAuthenticator, setAppleAuthenticator] = useState(false);
  const [institutionalConnected, setInstitutionalConnected] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const toast = useToast();

  // Load saved settings on mount
  useEffect(() => {
    loadLinkedAccounts();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const loadLinkedAccounts = async () => {
    try {
      const savedGoogle = await AsyncStorage.getItem('linked_google');
      const savedApple = await AsyncStorage.getItem('linked_apple');
      const savedGoogleAuth = await AsyncStorage.getItem('linked_google_auth');
      const savedAppleAuth = await AsyncStorage.getItem('linked_apple_auth');
      const savedInstitutional = await AsyncStorage.getItem('linked_institutional');

      if (savedGoogle !== null) setGoogleConnected(savedGoogle === 'true');
      if (savedApple !== null) setAppleConnected(savedApple === 'true');
      if (savedGoogleAuth !== null) setGoogleAuthenticator(savedGoogleAuth === 'true');
      if (savedAppleAuth !== null) setAppleAuthenticator(savedAppleAuth === 'true');
      if (savedInstitutional !== null) setInstitutionalConnected(savedInstitutional === 'true');
    } catch (error) {
      console.log('Error loading linked accounts:', error);
    }
  };

  const saveGoogleConnected = async (value) => {
    setGoogleConnected(value);
    await AsyncStorage.setItem('linked_google', value.toString());
  };

  const saveAppleConnected = async (value) => {
    setAppleConnected(value);
    await AsyncStorage.setItem('linked_apple', value.toString());
  };

  const saveInstitutionalConnected = async (value) => {
    setInstitutionalConnected(value);
    await AsyncStorage.setItem('linked_institutional', value.toString());
  };

  const handleGoogleAuth = async () => {
    if (!googleAuthenticator) {
      Alert.alert(
        'Enable Google Authenticator',
        'This will add an extra layer of security using Google Authenticator app.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Enable', onPress: async () => {
            setGoogleAuthenticator(true);
            await AsyncStorage.setItem('linked_google_auth', 'true');
            toast.show('Google Authenticator enabled', { type: 'success' });
          }}
        ]
      );
    } else {
      setGoogleAuthenticator(false);
      await AsyncStorage.setItem('linked_google_auth', 'false');
      toast.show('Google Authenticator disabled', { type: 'info' });
    }
  };

  const handleAppleAuth = async () => {
    if (!appleAuthenticator) {
      Alert.alert(
        'Enable Apple Authenticator',
        'This will add an extra layer of security using Apple two-factor authentication.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Enable', onPress: async () => {
            setAppleAuthenticator(true);
            await AsyncStorage.setItem('linked_apple_auth', 'true');
            toast.show('Apple Authenticator enabled', { type: 'success' });
          }}
        ]
      );
    } else {
      setAppleAuthenticator(false);
      await AsyncStorage.setItem('linked_apple_auth', 'false');
      toast.show('Apple Authenticator disabled', { type: 'info' });
    }
  };

  const AccountCard = ({ icon, title, status, isConnected, onToggle }) => (
    <View style={styles.card}>
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>{icon}</View>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardStatus}>{status}</Text>
        </View>
      </View>
      <Switch
        value={isConnected}
        onValueChange={onToggle}
        trackColor={{ false: '#555555', true: '#FF4444' }}
        thumbColor={'#ffffff'}
      />
    </View>
  );

  const AuthenticatorCard = ({ icon, title, description, isEnabled, onToggle }) => (
    <TouchableOpacity style={styles.authCard} onPress={onToggle} activeOpacity={0.7}>
      <View style={styles.cardContent}>
        <View style={styles.authIconContainer}>{icon}</View>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardStatus}>{description}</Text>
        </View>
      </View>
      <View style={[styles.authStatus, isEnabled && styles.authStatusEnabled]}>
        <Ionicons 
          name={isEnabled ? "checkmark-circle" : "close-circle"} 
          size={16} 
          color={isEnabled ? "#ffffff" : "#B8A0A0"} 
        />
        <Text style={[styles.authStatusText, isEnabled && styles.authStatusTextEnabled]}>
          {isEnabled ? 'ON' : 'OFF'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const handleAccountLinking = async () => {
    try {
      // ...existing account linking logic...
      toast.show('Account linked successfully', { type: 'success' });
    } catch (error) {
      toast.show('Failed to link account', { type: 'error' });
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Linked Accounts</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={async () => {
          try {
            await AsyncStorage.setItem('linked_google', googleConnected.toString());
            await AsyncStorage.setItem('linked_apple', appleConnected.toString());
            await AsyncStorage.setItem('linked_google_auth', googleAuthenticator.toString());
            await AsyncStorage.setItem('linked_apple_auth', appleAuthenticator.toString());
            await AsyncStorage.setItem('linked_institutional', institutionalConnected.toString());
            toast.show('Linked accounts saved', { type: 'success' });
          } catch (e) {
            toast.show('Failed to save linked accounts', { type: 'error' });
          }
        }}>
          <Ionicons name="checkmark" size={22} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <Animated.ScrollView 
        style={[styles.content, { transform: [{ translateY: slideAnim }] }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Linked Accounts Section */}
        <View style={styles.sectionHeader}>
          <Ionicons name="link-outline" size={18} color="#FF4444" />
          <Text style={styles.sectionTitle}>Connected Accounts</Text>
        </View>
        
        {/* Google Card */}
        <AccountCard
          icon={
            <View style={styles.googleIcon}>
              <Ionicons name="logo-google" size={28} color="#ffffff" />
            </View>
          }
          title="Google"
          status={googleConnected ? "Connected as\nstudent@gmail.com" : "Not connected"}
          isConnected={googleConnected}
          onToggle={saveGoogleConnected}
        />

        {/* Apple Card */}
        <AccountCard
          icon={
            <View style={styles.appleIcon}>
              <Ionicons name="logo-apple" size={28} color="#ffffff" />
            </View>
          }
          title="Apple"
          status={appleConnected ? "Connected" : "Not connected"}
          isConnected={appleConnected}
          onToggle={saveAppleConnected}
        />

        {/* Institutional Login Card */}
        <AccountCard
          icon={
            <View style={styles.institutionalIcon}>
              <Ionicons name="school-outline" size={28} color="#ffffff" />
            </View>
          }
          title="Institutional Login"
          status={institutionalConnected ? "Connected" : "Not connected"}
          isConnected={institutionalConnected}
          onToggle={saveInstitutionalConnected}
        />

        {/* Authenticator Section */}
        <View style={styles.sectionHeader}>
          <Ionicons name="shield-checkmark-outline" size={18} color="#FF4444" />
          <Text style={styles.sectionTitle}>Two-Factor Authentication</Text>
        </View>

        {/* Google Authenticator */}
        <AuthenticatorCard
          icon={
            <View style={styles.googleAuthIcon}>
              <Ionicons name="key-outline" size={26} color="#ffffff" />
            </View>
          }
          title="Google Authenticator"
          description="Use Google Authenticator app for 2FA"
          isEnabled={googleAuthenticator}
          onToggle={handleGoogleAuth}
        />

        {/* Apple Authenticator */}
        <AuthenticatorCard
          icon={
            <View style={styles.appleAuthIcon}>
              <Ionicons name="finger-print-outline" size={26} color="#ffffff" />
            </View>
          }
          title="Apple Authenticator"
          description="Use Apple two-factor authentication"
          isEnabled={appleAuthenticator}
          onToggle={handleAppleAuth}
        />

        <View style={{ height: 20 }} />
      </Animated.ScrollView>

      {/* Add Account Button */}
      <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
        <Ionicons name="add-circle-outline" size={22} color="#ffffff" />
        <Text style={styles.addButtonText}>Add Account</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGradient[0],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#6B2E2E',
    marginTop: 16,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_700Bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 14,
    marginLeft: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  authCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  authIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 14,
    marginRight: 14,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 68, 68, 0.2)',
  },
  googleIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4285F4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  appleIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  institutionalIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#8B4513',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  googleAuthIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#34A853',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#34A853',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  appleAuthIcon: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#555555',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#555',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginBottom: 4,
  },
  cardStatus: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    lineHeight: 16,
  },
  authStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  authStatusEnabled: {
    backgroundColor: '#FF4444',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 4,
  },
  authStatusText: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#B8A0A0',
    marginLeft: 4,
  },
  authStatusTextEnabled: {
    color: '#ffffff',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.button,
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: theme.colors.buttonText,
    marginLeft: 8,
  },
  saveBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
