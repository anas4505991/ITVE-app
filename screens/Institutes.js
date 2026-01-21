import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Animated,
} from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import theme from '../theme';

export default function Institutes({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>INSTITUTES</Text>
        <TouchableOpacity style={styles.notificationIcon} onPress={() => navigation?.navigate('Settings')}>
          <Ionicons name="notifications-outline" size={24} color="#ffffff" />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Bonus/Stipends Section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>BONUS/STIPENDS</Text>
            <TouchableOpacity style={styles.addButton}>
              <Ionicons name="add" size={28} color="#ffffff" />
            </TouchableOpacity>
          </View>

          {/* Commission Card */}
          <View style={styles.commissionCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="wallet-outline" size={24} color="#FF4444" />
              <Text style={styles.commissionTitle}>Commission</Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Ionicons name="cash-outline" size={20} color="#4CAF50" />
                <Text style={styles.statLabel}>Amount</Text>
                <Text style={styles.statValue}>20,500</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="people-outline" size={20} color="#2196F3" />
                <Text style={styles.statLabel}>Mentees</Text>
                <Text style={styles.statValue}>41</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Ionicons name="checkmark-circle-outline" size={20} color="#8BC34A" />
                <Text style={styles.statLabel}>Received</Text>
                <Text style={styles.statValue}>16,500</Text>
              </View>
              <View style={styles.statItem}>
                <Ionicons name="time-outline" size={20} color="#FF9800" />
                <Text style={styles.statLabel}>Pending</Text>
                <Text style={styles.statValue}>4,000</Text>
              </View>
            </View>

            {/* Manage Accounts Button */}
            <TouchableOpacity 
              style={styles.manageButton}
              onPress={() => navigation?.navigate('LinkedAccounts')}
            >
              <Ionicons name="link-outline" size={18} color="#ffffff" />
              <Text style={styles.manageButtonText}>Manage Linked Accounts</Text>
            </TouchableOpacity>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard} onPress={() => navigation?.navigate('Settings')}>
              <View style={styles.actionIcon}>
                <Ionicons name="settings-outline" size={24} color="#FF4444" />
              </View>
              <Text style={styles.actionText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => navigation?.navigate('HelpCenter')}>
              <View style={styles.actionIcon}>
                <Ionicons name="help-circle-outline" size={24} color="#FF4444" />
              </View>
              <Text style={styles.actionText}>Help</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={() => navigation?.navigate('ReportProblem')}>
              <View style={styles.actionIcon}>
                <Ionicons name="flag-outline" size={24} color="#FF4444" />
              </View>
              <Text style={styles.actionText}>Report</Text>
            </TouchableOpacity>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#6B2E2E',
    marginTop: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    letterSpacing: 2,
  },
  notificationIcon: {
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
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF4444',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    letterSpacing: 1,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF4444',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  commissionCard: {
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  commissionTitle: {
    fontSize: 20,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginLeft: 10,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginHorizontal: 6,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginTop: 6,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
  },
  manageButton: {
    flexDirection: 'row',
    backgroundColor: '#FF4444',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  manageButtonText: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginLeft: 8,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionCard: {
    flex: 1,
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
    padding: 16,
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
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 68, 68, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
  },
});
