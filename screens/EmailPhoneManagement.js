import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { useToast } from '../components/Toast';

export default function EmailPhoneManagement({ navigation }) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const toast = useToast();

  // Load saved data on mount
  useEffect(() => {
    loadContactData();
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

  const loadContactData = async () => {
    try {
      const savedEmail = await AsyncStorage.getItem('contact_email');
      const savedPhone = await AsyncStorage.getItem('contact_phone');

      if (savedEmail) setEmail(savedEmail);
      else setEmail('student.name@school.edu');
      
      if (savedPhone) setPhone(savedPhone);
      else setPhone('+92 333 3333333');
    } catch (error) {
      console.log('Error loading contact data:', error);
    }
  };

  const saveContactData = async () => {
    try {
      await AsyncStorage.setItem('contact_email', email);
      await AsyncStorage.setItem('contact_phone', phone);
      Alert.alert('Success', 'Contact information updated!');
    } catch (error) {
      console.log('Error saving contact data:', error);
      Alert.alert('Error', 'Failed to update contact information');
    }
  };

  const handleEmailUpdate = async () => {
    try {
      await AsyncStorage.setItem('contact_email', email);
      toast.show('Email updated successfully', { type: 'success' });
    } catch (error) {
      toast.show('Failed to update email', { type: 'error' });
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Email / Phone</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={saveContactData}>
          <Ionicons name="checkmark" size={22} color="#ffffff" />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <Animated.View style={[styles.content, { transform: [{ translateY: slideAnim }] }]}>
        {/* Email Address Section */}
        <View style={styles.section}>
          <View style={styles.labelContainer}>
            <Ionicons name="mail-outline" size={18} color="#FF4444" />
            <Text style={styles.label}>Email Address</Text>
          </View>
          <View style={styles.inputContainer}>
            <Ionicons name="mail" size={20} color="#B8A0A0" />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter email"
              placeholderTextColor="#8B6B6B"
              keyboardType="email-address"
            />
            <TouchableOpacity onPress={() => setEmail('')}>
              <Ionicons name="close-circle" size={22} color="#FF4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Phone Number Section */}
        <View style={styles.section}>
          <View style={styles.labelContainer}>
            <Ionicons name="call-outline" size={18} color="#FF4444" />
            <Text style={styles.label}>Phone Number</Text>
          </View>
          <View style={styles.inputContainer}>
            <Ionicons name="call" size={20} color="#B8A0A0" />
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Enter phone number"
              placeholderTextColor="#8B6B6B"
              keyboardType="phone-pad"
            />
            <TouchableOpacity onPress={() => setPhone('')}>
              <Ionicons name="close-circle" size={22} color="#FF4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Ionicons name="information-circle-outline" size={22} color="#FF4444" />
          <Text style={styles.infoText}>
            Keep your contact information up to date for account recovery and important notifications.
          </Text>
        </View>
      </Animated.View>

      {/* Update Button */}
      <TouchableOpacity style={styles.updateButton} onPress={saveContactData} activeOpacity={0.8}>
        <Ionicons name="checkmark-circle-outline" size={22} color="#ffffff" />
        <Text style={styles.updateButtonText}>Update</Text>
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
    paddingTop: 30,
  },
  section: {
    marginBottom: 28,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    marginLeft: 4,
  },
  label: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    marginHorizontal: 12,
    paddingVertical: 2,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'rgba(255, 68, 68, 0.15)',
    borderRadius: 14,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 68, 68, 0.3)',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginLeft: 10,
    lineHeight: 18,
  },
  updateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF4444',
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
  updateButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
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
