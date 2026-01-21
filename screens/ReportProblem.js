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

export default function ReportProblem({ navigation }) {
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  // Load saved draft on mount
  useEffect(() => {
    loadDraft();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start();
  }, []);

  const loadDraft = async () => {
    try {
      const savedEmail = await AsyncStorage.getItem('report_email');
      const savedDescription = await AsyncStorage.getItem('report_description');

      if (savedEmail) setEmail(savedEmail);
      if (savedDescription) setDescription(savedDescription);
    } catch (error) {
      console.log('Error loading draft:', error);
    }
  };

  const saveDraft = async () => {
    try {
      await AsyncStorage.setItem('report_email', email);
      await AsyncStorage.setItem('report_description', description);
    } catch (error) {
      console.log('Error saving draft:', error);
    }
  };

  const submitReport = async () => {
    if (!email || !description) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    
    // Clear saved draft after submission
    await AsyncStorage.removeItem('report_email');
    await AsyncStorage.removeItem('report_description');
    
    Alert.alert('Success', 'Your report has been submitted!', [
      { text: 'OK', onPress: () => {
        setEmail('');
        setDescription('');
        navigation?.goBack();
      }}
    ]);
  };

  // Auto-save draft when inputs change
  useEffect(() => {
    const timer = setTimeout(() => {
      saveDraft();
    }, 1000);
    return () => clearTimeout(timer);
  }, [email, description]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Report a Problem</Text>
        <View style={{ width: 44 }} />
      </View>

      <Animated.View style={[styles.content, { transform: [{ translateY: slideAnim }] }]}> 
        {/* Email Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="mail-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Email Address</Text>
          </View>
          <View style={styles.inputRow}>
            <Ionicons name="mail" size={18} color="#B8A0A0" />
            <TextInput
              style={styles.input}
              placeholder="your.email@example.com"
              placeholderTextColor="#8B6B6B"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
            <TouchableOpacity onPress={() => setEmail('')}>
              <Ionicons name="close-circle" size={20} color="#FF4444" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Description Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="chatbubbles-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Describe the Problem</Text>
          </View>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Please describe the issue you encountered..."
            placeholderTextColor="#8B6B6B"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />
          <View style={styles.attachRow}>
            <TouchableOpacity style={styles.attachBtn} onPress={() => Alert.alert('Attach', 'Attach screenshot (not implemented)')}>
              <Ionicons name="camera-outline" size={18} color="#ffffff" />
            </TouchableOpacity>
            <Text style={styles.attachText}>Add screenshot (optional)</Text>
          </View>
        </View>
      </Animated.View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.submitButton} onPress={submitReport} activeOpacity={0.9}>
        <Ionicons name="send" size={18} color="#ffffff" />
        <Text style={styles.submitButtonText}>Submit Report</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6B2E2E',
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
  backArrow: {
    fontSize: 24,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    width: 30,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_400Regular',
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
    marginLeft: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    elevation: 6,
  },
  input: {
    flex: 1,
    color: '#ffffff',
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    marginHorizontal: 12,
    paddingVertical: 2,
  },
  descriptionInput: {
    textAlignVertical: 'top',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 6,
  },
  attachRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  attachText: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
  },
  submitButton: {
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
  submitButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
});
