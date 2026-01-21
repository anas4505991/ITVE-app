import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, Feather, MaterialIcons } from '@expo/vector-icons';
import theme from '../theme';

export default function Profile({ navigation }) {
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    username: '@johndoe',
    bio: 'Software Developer | Tech Enthusiast',
    school: 'Tech University'
  });
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  // Load profile data on mount and when screen is focused
  useEffect(() => {
    loadProfileData();
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
    
    const unsubscribe = navigation?.addListener('focus', () => {
      loadProfileData();
    });
    
    return unsubscribe;
  }, [navigation]);

  const loadProfileData = async () => {
    try {
      const name = await AsyncStorage.getItem('profile_name');
      const username = await AsyncStorage.getItem('profile_username');
      const bio = await AsyncStorage.getItem('profile_bio');
      const school = await AsyncStorage.getItem('profile_school');
      
      setProfileData({
        name: name || 'John Doe',
        username: username ? `@${username}` : '@johndoe',
        bio: bio || 'Software Developer | Tech Enthusiast',
        school: school || 'Tech University'
      });
    } catch (error) {
      console.log('Error loading profile:', error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsButton} onPress={() => navigation?.navigate('Settings')}>
          <Ionicons name="settings-outline" size={24} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.profilePicture}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop' }} 
                style={styles.profileImage}
              />
              <TouchableOpacity style={styles.editPhotoBtn} onPress={() => navigation?.navigate('EditProfile')}>
                <Feather name="camera" size={14} color="#ffffff" />
              </TouchableOpacity>
            </View>
            <Text style={styles.profileName}>{profileData.name}</Text>
            <Text style={styles.profileHandle}>{profileData.username}</Text>
            <Text style={styles.profileBio}>{profileData.bio}</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Ionicons name="people" size={20} color="#FF4444" />
              <Text style={styles.statNumber}>12</Text>
              <Text style={styles.statName}>Mentees</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="star" size={20} color="#FF4444" />
              <Text style={styles.statNumber}>450</Text>
              <Text style={styles.statName}>Points</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="calendar" size={20} color="#FF4444" />
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statName}>Events</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <TouchableOpacity style={styles.editButton} onPress={() => navigation?.navigate('EditProfile')}>
            <Feather name="edit-2" size={18} color="#ffffff" />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          {/* About Section */}
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.infoBox}>
            <Ionicons name="school-outline" size={20} color="#FF4444" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>School</Text>
              <Text style={styles.infoValue}>{profileData.school}</Text>
            </View>
          </View>
          <View style={styles.infoBox}>
            <Ionicons name="location-outline" size={20} color="#FF4444" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Location</Text>
              <Text style={styles.infoValue}>San Francisco, CA</Text>
            </View>
          </View>
          <View style={styles.infoBox}>
            <Ionicons name="time-outline" size={20} color="#FF4444" />
            <View style={styles.infoContent}>
              <Text style={styles.infoLabel}>Joined</Text>
              <Text style={styles.infoValue}>January 2024</Text>
            </View>
          </View>

          {/* Recent Activity */}
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityBox}>
            <View style={styles.activityIconBox}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Completed Seminar</Text>
              <Text style={styles.activityDate}>Advanced Python</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>
          <View style={styles.activityBox}>
            <View style={styles.activityIconBox}>
              <Ionicons name="document-text" size={20} color="#2196F3" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Posted</Text>
              <Text style={styles.activityDate}>React Native Tips & Tricks</Text>
              <Text style={styles.activityTime}>1 day ago</Text>
            </View>
          </View>

          <View style={{ height: 100 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.backgroundGradient[0],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
  },
  settingsButton: {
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  profilePicture: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FF4444',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  editPhotoBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#6B2E2E',
  },
  profileName: {
    fontSize: 22,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginBottom: 4,
  },
  profileHandle: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginBottom: 8,
  },
  profileBio: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  statNumber: {
    fontSize: 20,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginTop: 6,
    marginBottom: 2,
  },
  statName: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
  },
  editButton: {
    flexDirection: 'row',
    backgroundColor: '#FF4444',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  editButtonText: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginBottom: 12,
    marginTop: 8,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  infoContent: {
    marginLeft: 14,
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
  },
  activityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  activityIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#8B6B6B',
  },
});
