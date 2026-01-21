import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  TextInput,
  Alert,
  Animated,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import theme from '../theme';

export default function Settings({ navigation }) {
  const [mentionsToggle, setMentionsToggle] = useState(true);
  const [seminarToggle, setSeminarToggle] = useState(false);
  const [activationCode, setActivationCode] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadSettings();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const loadSettings = async () => {
    try {
      const savedMentions = await AsyncStorage.getItem('settings_mentions');
      const savedSeminar = await AsyncStorage.getItem('settings_seminar');
      const savedCode = await AsyncStorage.getItem('settings_activation_code');

      if (savedMentions !== null) setMentionsToggle(savedMentions === 'true');
      if (savedSeminar !== null) setSeminarToggle(savedSeminar === 'true');
      if (savedCode) setActivationCode(savedCode);
    } catch (error) {
      console.log('Error loading settings:', error);
    }
  };

  const saveMentionsToggle = async (value) => {
    setMentionsToggle(value);
    await AsyncStorage.setItem('settings_mentions', value.toString());
  };

  const saveSeminarToggle = async (value) => {
    setSeminarToggle(value);
    await AsyncStorage.setItem('settings_seminar', value.toString());
  };

  const saveActivationCode = async () => {
    try {
      await AsyncStorage.setItem('settings_activation_code', activationCode);
      Alert.alert('Success', 'Activation code saved!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save activation code');
    }
  };

  const MenuItem = ({ icon, iconColor, title, onPress }) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuIconBox, { backgroundColor: iconColor + '20' }]}>
          {icon}
        </View>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#B8A0A0" />
    </TouchableOpacity>
  );

  const MenuToggle = ({ icon, iconColor, title, value, onToggle }) => (
    <View style={styles.menuItem}>
      <View style={styles.menuItemLeft}>
        <View style={[styles.menuIconBox, { backgroundColor: iconColor + '20' }]}>
          {icon}
        </View>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#4A3535', true: '#FF4444' }}
        thumbColor={'#ffffff'}
      />
    </View>
  );

  const SectionTitle = ({ title }) => (
    <Text style={styles.sectionTitle}>{title}</Text>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <TouchableOpacity style={styles.saveBtn} onPress={() => {
          // Save entries that require explicit save
          saveActivationCode();
        }}>
          <Ionicons name="checkmark" size={22} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#8B6B6B" />
            <TextInput
              style={styles.searchInput}
              placeholder="Search settings"
              placeholderTextColor="#8B6B6B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          {/* Account Section */}
          <SectionTitle title="Account" />
          <MenuItem 
            icon={<Ionicons name="person-outline" size={20} color="#4CAF50" />}
            iconColor="#4CAF50"
            title="Edit Profile" 
            onPress={() => navigation?.navigate('EditProfile')} 
          />
          <MenuItem 
            icon={<Ionicons name="mail-outline" size={20} color="#2196F3" />}
            iconColor="#2196F3"
            title="Email & Phone" 
            onPress={() => navigation?.navigate('EmailPhoneManagement')} 
          />
          <MenuItem 
            icon={<Ionicons name="lock-closed-outline" size={20} color="#FF9800" />}
            iconColor="#FF9800"
            title="Change Password" 
            onPress={() => navigation?.navigate('ChangePassword')} 
          />
          <MenuItem 
            icon={<Ionicons name="link-outline" size={20} color="#9C27B0" />}
            iconColor="#9C27B0"
            title="Linked Accounts" 
            onPress={() => navigation?.navigate('LinkedAccounts')} 
          />
          <MenuItem 
            icon={<Ionicons name="trash-outline" size={20} color="#F44336" />}
            iconColor="#F44336"
            title="Deactivate / Delete Account" 
            onPress={() => navigation?.navigate('DeactivateDeleteAccount')} 
          />

          {/* Privacy Section */}
          <SectionTitle title="Privacy" />
          <MenuItem 
            icon={<Ionicons name="ban-outline" size={20} color="#FF4444" />}
            iconColor="#FF4444"
            title="Blocked Users" 
            onPress={() => navigation?.navigate('BlockedAccounts')} 
          />

          {/* Notifications Section */}
          <SectionTitle title="Notifications" />
          <MenuToggle
            icon={<Ionicons name="at" size={20} color="#00BCD4" />}
            iconColor="#00BCD4"
            title="Mentions & Comments"
            value={mentionsToggle}
            onToggle={saveMentionsToggle}
          />
          <MenuToggle
            icon={<Ionicons name="calendar-outline" size={20} color="#8BC34A" />}
            iconColor="#8BC34A"
            title="Seminar Invites"
            value={seminarToggle}
            onToggle={saveSeminarToggle}
          />

          {/* Code Section */}
          <SectionTitle title="Code" />
          <View style={styles.codeInputContainer}>
            <TextInput
              style={styles.codeInput}
              placeholder="Enter Activation Code"
              placeholderTextColor="#8B6B6B"
              value={activationCode}
              onChangeText={setActivationCode}
            />
            <TouchableOpacity style={styles.confirmButton} onPress={saveActivationCode}>
              <Text style={styles.confirmButtonText}>Confirm</Text>
            </TouchableOpacity>
          </View>

          {/* Support & Legal Section */}
          <SectionTitle title="Support & Legal" />
          <MenuItem 
            icon={<Ionicons name="help-circle-outline" size={20} color="#607D8B" />}
            iconColor="#607D8B"
            title="Help Center" 
            onPress={() => navigation?.navigate('HelpCenter')} 
          />
          <MenuItem 
            icon={<Ionicons name="warning-outline" size={20} color="#FF5722" />}
            iconColor="#FF5722"
            title="Report a Problem" 
            onPress={() => navigation?.navigate('ReportProblem')} 
          />
          <MenuItem 
            icon={<Ionicons name="shield-checkmark-outline" size={20} color="#3F51B5" />}
            iconColor="#3F51B5"
            title="Privacy Policy" 
            onPress={() => navigation?.navigate('PrivacyPolicy')} 
          />
          <MenuItem 
            icon={<Ionicons name="document-text-outline" size={20} color="#795548" />}
            iconColor="#795548"
            title="Terms of Service" 
            onPress={() => navigation?.navigate('TermsOfService')} 
          />

          {/* App Version */}
          <Text style={styles.versionText}>App Version: v1.0.0</Text>
        </Animated.View>
      </ScrollView>

      {/* Log Out Button */}
      <TouchableOpacity style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={20} color="#ffffff" />
        <Text style={styles.logoutButtonText}>Log Out</Text>
      </TouchableOpacity>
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
    fontSize: 20,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    marginBottom: 80,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  searchInput: {
    flex: 1,
    color: '#ffffff',
    paddingVertical: 14,
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginTop: 16,
    marginBottom: 12,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuTitle: {
    fontSize: 15,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
  },
  codeInputContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  codeInput: {
    flex: 1,
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: '#ffffff',
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  confirmButton: {
    backgroundColor: '#FF4444',
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontFamily: 'SpaceGrotesk_400Regular',
    fontSize: 14,
  },
  versionText: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#8B6B6B',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  logoutButton: {
    position: 'absolute',
    bottom: 20,
    left: 16,
    right: 16,
    flexDirection: 'row',
    backgroundColor: '#FF4444',
    paddingVertical: 16,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  logoutButtonText: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_400Regular',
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
