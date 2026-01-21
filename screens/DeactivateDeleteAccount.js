import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';
import { useToast } from '../components/Toast';

export default function DeactivateDeleteAccount({ navigation }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [reason, setReason] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const toast = useToast();

  // Load saved draft
  useEffect(() => {
    loadDraft();
  }, []);

  // Auto-save draft
  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft();
    }, 1000);
    return () => clearTimeout(timer);
  }, [reason, selectedOption]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const loadDraft = async () => {
    try {
      const savedOption = await AsyncStorage.getItem('deactivate_option');
      const savedReason = await AsyncStorage.getItem('deactivate_reason');
      if (savedOption) setSelectedOption(savedOption);
      if (savedReason) setReason(savedReason);
    } catch (error) {
      console.log('Error loading draft:', error);
    }
  };

  const saveDraft = async () => {
    try {
      if (selectedOption) {
        await AsyncStorage.setItem('deactivate_option', selectedOption);
      }
      if (reason) {
        await AsyncStorage.setItem('deactivate_reason', reason);
      }
    } catch (error) {
      console.log('Error saving draft:', error);
    }
  };

  const handleConfirm = async () => {
    const action = selectedOption === 'delete' ? 'delete' : 'deactivate';
    Alert.alert(
      'Confirm Action',
      `Are you sure you want to ${action} your account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear the draft after submission
              await AsyncStorage.removeItem('deactivate_option');
              await AsyncStorage.removeItem('deactivate_reason');
              toast.show(`Account ${action}d successfully`, { type: 'success' });
              Alert.alert('Success', `Account ${action}d successfully!`, [
                { text: 'OK', onPress: () => navigation?.goBack() }
              ]);
            } catch (error) {
              toast.show('Failed to process request', { type: 'error' });
              Alert.alert('Error', 'Failed to process request');
            }
          }
        }
      ]
    );
  };

  const OptionCard = ({ id, title, description, isSelected, onPress }) => {
    const iconName = id === 'delete' ? 'trash-outline' : 'pause-circle-outline';
    return (
      <TouchableOpacity
        style={[
          styles.optionCard,
          isSelected && styles.optionCardSelected,
        ]}
        onPress={() => {
          onPress(id);
        }}
        activeOpacity={0.8}
      >
        <View style={styles.optionHeader}>
          <View style={styles.iconBox}>
            <Ionicons name={iconName} size={22} color={isSelected ? '#FF4444' : '#ffffff'} />
          </View>
          <Text style={styles.optionTitle}>{title}</Text>
        </View>
        <Text style={styles.optionDescription}>{description}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Delete or deactivate account</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Choose an option */}
        <View style={styles.sectionHeader}>
          <Ionicons name="warning-outline" size={18} color="#FF4444" />
          <Text style={styles.sectionTitle}>Choose an option</Text>
        </View>

        {/* Deactivate Account Option */}
        <OptionCard
          id="deactivate"
          title="Deactivate account"
          description="This will temporarily disable your account. You can reactivate it anytime by logging back in."
          isSelected={selectedOption === 'deactivate'}
          onPress={setSelectedOption}
        />

        {/* Delete Account Option */}
        <OptionCard
          id="delete"
          title="Delete account"
          description="This will permanently remove your account and all associated data. This action cannot be undone."
          isSelected={selectedOption === 'delete'}
          onPress={setSelectedOption}
        />

        {/* Reasons Section */}
        <View style={styles.reasonsContainer}>
          <Text style={styles.reasonsLabel}>Reasons for Deactivate/Delete Account</Text>
          <TextInput
            style={styles.reasonsInput}
            placeholder="Tell us why you're leaving (optional)"
            placeholderTextColor="#8B6B6B"
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
        </View>
      </ScrollView>

      {/* Confirm Button */}
      <TouchableOpacity
        style={[
          styles.confirmButton,
          !selectedOption && styles.confirmButtonDisabled,
        ]}
        disabled={!selectedOption}
        onPress={handleConfirm}
        activeOpacity={0.9}
      >
        <Ionicons name={selectedOption === 'delete' ? 'trash' : 'checkmark-circle'} size={18} color="#ffffff" />
        <Text style={styles.confirmButtonText}>{selectedOption === 'delete' ? 'Delete Account' : 'Deactivate Account'}</Text>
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
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_700Bold',
    color: '#ffffff',
    textAlign: 'center',
    flex: 1,
    marginHorizontal: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
    marginBottom: 16,
  },
  optionCard: {
    backgroundColor: 'rgba(107, 46, 46, 0.4)',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
    padding: 14,
    marginBottom: 12,
  },
  optionCardSelected: {
    borderColor: '#FF4444',
    backgroundColor: 'rgba(255, 68, 68, 0.08)',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(107,46,46,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#B8A0A0',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: '#FF0000',
    backgroundColor: 'rgba(255, 0, 0, 0.2)',
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF0000',
  },
  optionTitle: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
  },
  optionDescription: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    lineHeight: 18,
    marginLeft: 52,
  },
  reasonsContainer: {
    marginTop: 24,
    marginBottom: 20,
  },
  reasonsLabel: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginBottom: 8,
  },
  reasonsInput: {
    backgroundColor: 'rgba(107, 46, 46, 0.4)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#ffffff',
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    textAlignVertical: 'top',
  },
  confirmButton: {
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
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
  },
});
