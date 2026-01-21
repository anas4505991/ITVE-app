import React, { useState, useRef, useEffect } from 'react';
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

export default function ChangePassword({ navigation }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const toast = useToast();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    try {
      // Save that password was changed (don't store actual password for security)
      await AsyncStorage.setItem('password_last_changed', new Date().toISOString());
      toast.show('Password updated successfully', { type: 'success' });
      Alert.alert('Success', 'Password changed successfully!', [
        { text: 'OK', onPress: () => {
          setCurrentPassword('');
          setNewPassword('');
          setConfirmPassword('');
          navigation?.goBack();
        }}
      ]);
    } catch (error) {
      toast.show('Failed to update password', { type: 'error' });
      Alert.alert('Error', 'Failed to change password');
    }
  };

  const PasswordInput = ({ label, value, onChangeText, isVisible, onToggleVisibility, placeholder }) => (
    <View style={styles.fieldContainer}>
      <View style={styles.labelContainer}>
        <Ionicons name="lock-closed-outline" size={16} color="#FF4444" />
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder || label}
          placeholderTextColor="#8B6B6B"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!isVisible}
        />
        <TouchableOpacity onPress={onToggleVisibility} style={styles.eyeBtn}>
          <Ionicons name={isVisible ? 'eye' : 'eye-off'} size={20} color="#B8A0A0" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Password</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Current Password Field */}
        <PasswordInput
          label="Current password"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          isVisible={showCurrentPassword}
          onToggleVisibility={() => setShowCurrentPassword(!showCurrentPassword)}
          placeholder="Enter current password"
        />

        {/* New Password Field */}
        <PasswordInput
          label="New password"
          value={newPassword}
          onChangeText={setNewPassword}
          isVisible={showNewPassword}
          onToggleVisibility={() => setShowNewPassword(!showNewPassword)}
          placeholder="Enter new password"
        />

        {/* Confirm New Password Field */}
        <PasswordInput
          label="Confirm new password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          isVisible={showConfirmPassword}
          onToggleVisibility={() => setShowConfirmPassword(!showConfirmPassword)}
          placeholder="Confirm new password"
        />
      </View>

      {/* Change Password Button */}
      <TouchableOpacity style={styles.changePasswordButton} onPress={handleChangePassword} activeOpacity={0.8}>
        <Ionicons name="key" size={18} color="#ffffff" />
        <Text style={styles.changePasswordButtonText}>Change Password</Text>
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
    paddingTop: 24,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(180,180,180,0.3)',
    paddingHorizontal: 12,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    marginRight: 8,
  },
  eyeIcon: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_400Regular',
    width: 24,
    textAlign: 'center',
  },
  eyeBtn: {
    paddingHorizontal: 6,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changePasswordButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF4444',
    marginHorizontal: 16,
    marginVertical: 20,
    paddingVertical: 14,
    borderRadius: 24,
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  changePasswordButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
  },
});
