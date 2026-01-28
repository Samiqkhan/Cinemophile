import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NotificationsScreenProps } from '../navigation/types';

// Reusing your brand colors
const COLORS = {
  primaryBlue: '#0d47a1',
  lightGrey: '#E0E0E0',
  darkBlue: '#001f4a',
  text: '#FFFFFF',
  placeholder: '#B0B0B0',
  cardBackground: 'rgba(255, 255, 255, 0.05)',
  accent: '#007AFF', // For "New" indicators or buttons
};

// Define the shape of a notification
interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

const MOCK_NOTIFICATIONS: NotificationItem[] = [
  { 
    id: '1', 
    title: 'Ticket Confirmed', 
    message: 'Your booking for "The Matrix" is confirmed.', 
    time: '2m ago', 
    read: false 
  },
  { 
    id: '2', 
    title: 'New Arrival', 
    message: '"Interstellar" is now available in IMAX.', 
    time: '1h ago', 
    read: false 
  },
  { 
    id: '3', 
    title: 'System Update', 
    message: 'We have updated our privacy policy.', 
    time: '1d ago', 
    read: true 
  },
  { 
    id: '4', 
    title: 'Friend Request', 
    message: 'John Doe wants to add you as a friend.', 
    time: '2d ago', 
    read: true 
  },
];

export default function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    setNotifications(current =>
      current.map(item =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const renderItem = ({ item }: { item: NotificationItem }) => (
    <TouchableOpacity
      style={[
        styles.item, 
        !item.read && styles.unreadItem // Apply special style if unread
      ]}
      onPress={() => markAsRead(item.id)}
      activeOpacity={0.7}
    >
      <View style={styles.textContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemTime}>{item.time}</Text>
        </View>
        <Text style={styles.itemMessage} numberOfLines={2}>
          {item.message}
        </Text>
      </View>
      {!item.read && <View style={styles.dot} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[COLORS.darkBlue, COLORS.primaryBlue]}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Notifications</Text>
          <TouchableOpacity onPress={() => setNotifications(n => n.map(i => ({...i, read: true})))}>
            <Text style={styles.markAll}>Mark all read</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={notifications}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          ListEmptyComponent={
             <Text style={styles.emptyText}>No notifications yet.</Text>
          }
        />
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.darkBlue,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  markAll: {
    fontSize: 14,
    color: COLORS.accent,
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 20,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  unreadItem: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Slightly lighter for unread
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  textContainer: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  itemTime: {
    fontSize: 12,
    color: COLORS.placeholder,
  },
  itemMessage: {
    fontSize: 14,
    color: COLORS.lightGrey,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.accent,
    marginLeft: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.placeholder,
    marginTop: 50,
    fontSize: 16,
    fontStyle: 'italic',
  }
});