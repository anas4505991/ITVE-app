import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HelpCenter({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start();
  }, []);

  const openFAQ = (title) => {
    Alert.alert(title, 'Open article or provide more details here.');
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}> 
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation?.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 44 }} />
      </View>
      <Animated.ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="help-circle" size={18} color="#FF4444" />
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          </View>

          <TouchableOpacity style={styles.item} onPress={() => openFAQ('How do I reset my password?')}>
            <View style={styles.itemLeft}>
              <Ionicons name="key-outline" size={20} color="#FF4444" />
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>How do I reset my password?</Text>
              <Text style={styles.itemText}>Go to Settings → Change Password to update your password.</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#B8A0A0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => openFAQ('How do I link my accounts?')}>
            <View style={styles.itemLeft}>
              <Ionicons name="link-outline" size={20} color="#FF4444" />
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>How do I link my accounts?</Text>
              <Text style={styles.itemText}>Navigate to Settings → Linked Accounts to connect your social accounts.</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#B8A0A0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={() => navigation?.navigate('DeactivateDeleteAccount')}>
            <View style={styles.itemLeft}>
              <Ionicons name="pause-circle-outline" size={20} color="#FF4444" />
            </View>
            <View style={styles.itemContent}>
              <Text style={styles.itemTitle}>Can I deactivate my account?</Text>
              <Text style={styles.itemText}>Yes, you can temporarily deactivate your account from Settings → Deactivate / Delete Account.</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#B8A0A0" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="call-outline" size={18} color="#FF4444" />
            <Text style={styles.sectionTitle}>Contact Support</Text>
          </View>
          <View style={styles.contactRow}>
            <Ionicons name="mail-outline" size={18} color="#B8A0A0" />
            <Text style={styles.contactText}>support@example.com</Text>
          </View>
          <View style={styles.contactRow}>
            <Ionicons name="call-outline" size={18} color="#B8A0A0" />
            <Text style={styles.contactText}>+1 (555) 123-4567</Text>
          </View>
        </View>
      </Animated.ScrollView>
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
    paddingTop: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginLeft: 8,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 6,
  },
  itemLeft: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: 'rgba(107,46,46,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: '#ffffff',
    marginBottom: 6,
  },
  itemText: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    lineHeight: 16,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  contactText: {
    fontSize: 13,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginBottom: 6,
  },
});
