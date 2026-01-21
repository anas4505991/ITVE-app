import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, Feather } from '@expo/vector-icons';
import theme from '../theme';
import { useToast } from '../components/Toast';

export default function EditProfile({ navigation }) {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [school, setSchool] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [username, setUsername] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const toast = useToast();

  // Load saved data on mount
  useEffect(() => {
    loadProfileData();
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const loadProfileData = async () => {
    try {
      const savedName = await AsyncStorage.getItem('profile_name');
      const savedBio = await AsyncStorage.getItem('profile_bio');
      const savedSchool = await AsyncStorage.getItem('profile_school');
      const savedGender = await AsyncStorage.getItem('profile_gender');
      const savedDob = await AsyncStorage.getItem('profile_dob');
      const savedUsername = await AsyncStorage.getItem('profile_username');

      if (savedName) setName(savedName);
      if (savedBio) setBio(savedBio);
      if (savedSchool) setSchool(savedSchool);
      if (savedGender) setGender(savedGender);
      if (savedDob) setDateOfBirth(savedDob);
      if (savedUsername) setUsername(savedUsername);
    } catch (error) {
      console.log('Error loading profile data:', error);
    }
  };

  const saveProfileData = async () => {
    try {
      await AsyncStorage.setItem('profile_name', name);
      await AsyncStorage.setItem('profile_bio', bio);
      await AsyncStorage.setItem('profile_school', school);
      await AsyncStorage.setItem('profile_gender', gender);
      await AsyncStorage.setItem('profile_dob', dateOfBirth);
      await AsyncStorage.setItem('profile_username', username);
      toast.show('Profile updated successfully', { type: 'success' });
    } catch (error) {
      console.log('Error saving profile data:', error);
      toast.show('Failed to update profile', { type: 'error' });
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={saveProfileData}>
          <Ionicons name="checkmark" size={22} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Picture */}
        <Animated.View style={[styles.profilePictureContainer, { transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity style={styles.profilePicture} activeOpacity={0.8}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop' }}
              style={styles.avatarImage}
            />
            <View style={styles.cameraBtn}>
              <Ionicons name="camera" size={18} color="#ffffff" />
            </View>
          </TouchableOpacity>
          <Text style={styles.tapToChange}>Tap to change</Text>
        </Animated.View>

        {/* Name Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="person-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Name</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor="#8B6B6B"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Bio Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="document-text-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Bio</Text>
          </View>
          <TextInput
            style={[styles.input, styles.bioInput]}
            placeholder="Tell us about yourself"
            placeholderTextColor="#8B6B6B"
            value={bio}
            onChangeText={setBio}
            multiline
            numberOfLines={4}
          />
        </View>

        {/* School Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="school-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>School</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter your school"
            placeholderTextColor="#8B6B6B"
            value={school}
            onChangeText={setSchool}
          />
        </View>

        {/* Gender Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="male-female-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Gender</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Select gender"
            placeholderTextColor="#8B6B6B"
            value={gender}
            onChangeText={setGender}
          />
        </View>

        {/* Date of Birth Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="calendar-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Date of Birth</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="MM/DD/YYYY"
            placeholderTextColor="#8B6B6B"
            value={dateOfBirth}
            onChangeText={setDateOfBirth}
          />
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="location" size={32} color="#ffffff" />
            <Text style={styles.mapText}>Location Map</Text>
          </View>
        </View>

        {/* Username Field */}
        <View style={styles.fieldContainer}>
          <View style={styles.labelContainer}>
            <Ionicons name="at-outline" size={16} color="#FF4444" />
            <Text style={styles.label}>Username</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            placeholderTextColor="#8B6B6B"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  profilePictureContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profilePicture: {
    marginBottom: 8,
    position: 'relative',
  },
  avatarImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#FF4444',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
  cameraBtn: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#6B2E2E',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
  },
  tapToChange: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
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
    marginLeft: 6,
  },
  input: {
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
  },
  bioInput: {
    paddingTop: 14,
    paddingBottom: 14,
    textAlignVertical: 'top',
    minHeight: 100,
  },
  mapContainer: {
    marginVertical: 20,
  },
  mapPlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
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
  mapText: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginTop: 8,
  },
  bottomSpacing: {
    height: 30,
  },
});
