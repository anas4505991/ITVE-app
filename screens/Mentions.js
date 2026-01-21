import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../theme';

export default function Mentions({ navigation }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  
  const [mentions, setMentions] = useState([
    { id: 1, user: 'Jessica Miller', action: 'mentioned you in a comment', content: 'Great work on the project!', time: '2h', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop' },
    { id: 2, user: 'David Wilson', action: 'liked your post', content: 'React Native Tutorial', time: '5h', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop' },
    { id: 3, user: 'Emily Clark', action: 'replied to your comment', content: 'Let\'s discuss this more', time: '1d', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop' },
    { id: 4, user: 'Robert Evans', action: 'mentioned you in a seminar', content: 'Advanced Web Development', time: '2d', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop' },
    { id: 5, user: 'Sarah Anderson', action: 'tagged you in an event', content: 'Developer Meetup 2026', time: '3d', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop' },
  ]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, []);

  const MentionCard = ({ mention, index }) => (
    <Animated.View style={{ 
      opacity: fadeAnim, 
      transform: [{ translateX: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) }] 
    }}>
      <TouchableOpacity style={styles.mentionCard}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: mention.photo }} style={styles.avatar} />
        </View>
        <View style={styles.mentionContent}>
          <Text style={styles.mentionUser}>{mention.user}</Text>
          <Text style={styles.mentionAction}>{mention.action}</Text>
          <Text style={styles.mentionContent_text} numberOfLines={1}>{mention.content}</Text>
        </View>
        <View style={styles.timeContainer}>
          <Text style={styles.mentionTime}>{mention.time}</Text>
          <Ionicons name="chevron-forward" size={16} color="#8B6B6B" />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mentions</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => navigation?.navigate('Settings')}
          >
            <Ionicons name="settings-outline" size={22} color="#ffffff" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.headerButton}
            onPress={() => navigation?.navigate('BlockedAccounts')}
          >
            <Ionicons name="ban-outline" size={22} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionLabel}>Today</Text>
        {mentions.slice(0, 2).map((mention, index) => (
          <MentionCard key={mention.id} mention={mention} index={index} />
        ))}

        <Text style={styles.sectionLabel}>This Week</Text>
        {mentions.slice(2, 4).map((mention, index) => (
          <MentionCard key={mention.id} mention={mention} index={index} />
        ))}

        <Text style={styles.sectionLabel}>Earlier</Text>
        {mentions.slice(4).map((mention, index) => (
          <MentionCard key={mention.id} mention={mention} index={index} />
        ))}

        <View style={{ height: 100 }} />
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
  headerButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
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
  sectionLabel: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginTop: 16,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  mentionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(107, 46, 46, 0.6)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(180, 180, 180, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  avatarContainer: {
    marginRight: 14,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FF4444',
    shadowColor: '#FF4444',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  mentionContent: {
    flex: 1,
  },
  mentionUser: {
    fontSize: 14,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#ffffff',
    marginBottom: 2,
  },
  mentionAction: {
    fontSize: 12,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#B8A0A0',
    marginBottom: 4,
  },
  mentionContent_text: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#8B6B6B',
  },
  timeContainer: {
    alignItems: 'flex-end',
  },
  mentionTime: {
    fontSize: 11,
    fontFamily: 'SpaceGrotesk_400Regular',
    color: '#6B5A5A',
    marginBottom: 4,
  },
});
