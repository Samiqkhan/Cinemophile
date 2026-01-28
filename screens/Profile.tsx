import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  FlatList,
  Platform,
  StatusBar as RNStatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  MapPin,
  Calendar,
  Mail,
  Edit,
  Film,
  Briefcase,
  ArrowLeft, // <-- Imported ArrowLeft
} from 'lucide-react-native';

// Import prop types
import type { ProfileScreenProps } from '../navigation/types';

// --- Colors based on your web code ---
const COLORS = {
  background: '#FFFDF5', // 'amber-50'
  card: '#FFFFFF',
  primary: '#0D9488', // 'teal-600'
  primaryLight: '#F0FDFA', // 'teal-50'
  text: '#1F2937',
  textLight: '#6B7280',
};

// --- Mock Data based on your web code ---
const MOCK_PROJECTS = [
  { id: '1', title: 'Project Title 1', role: 'Cinematographer', year: 2024 },
  { id: '2', title: 'Project Title 2', role: 'Cinematographer', year: 2023 },
  { id: '3', title: 'Project Title 3', role: 'Asst. DOP', year: 2022 },
  { id: '4', title: 'Project Title 4', role: 'Gaffer', year: 2021 },
];

const MOCK_UPCOMING = [
  {
    id: '1',
    title: 'Upcoming Project 1',
    status: 'Currently in pre-production',
    expected: 'Q4 2025',
  },
  {
    id: '2',
    title: 'Upcoming Project 2',
    status: 'Scripting phase',
    expected: 'Q1 2026',
  },
];

// --- Helper Components for Tabs ---

type Project = {
  id: string;
  title: string;
  role: string;
  year: number;
};

type Upcoming = {
  id: string;
  title: string;
  status: string;
  expected: string;
};

// Card for "Projects" tab 
const ProjectCard = ({ item }: { item: Project }) => (
  <View style={styles.projectCard}>
    <View style={styles.projectImagePlaceholder}>
      <Film size={40} color={COLORS.primary} />
    </View>
    <Text style={styles.projectTitle}>{item.title}</Text>
    <Text style={styles.projectRole}>{item.role}</Text>
    <Text style={styles.projectYear}>Released: {item.year}</Text>
  </View>
);

// Card for "Upcoming" tab 
const UpcomingCard = ({ item }: { item: Upcoming }) => (
  <View style={styles.upcomingCard}>
    <Text style={styles.projectTitle}>{item.title}</Text>
    <Text style={styles.projectRole}>{item.status}</Text>
    <View style={styles.upcomingFooter}>
      <Calendar size={14} color={COLORS.textLight} />
      <Text style={styles.upcomingDate}>Expected: {item.expected}</Text>
    </View>
  </View>
);

// --- Main Profile Screen ---
export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const [activeTab, setActiveTab] = useState('projects');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <FlatList
            data={MOCK_PROJECTS}
            renderItem={({ item }) => <ProjectCard item={item} />}
            keyExtractor={item => item.id}
            numColumns={2}
            scrollEnabled={false} // The outer ScrollView will handle scrolling
            style={styles.tabContent}
            columnWrapperStyle={{ justifyContent: 'space-between' }}
          />
        );
      case 'upcoming':
        return (
          <FlatList
            data={MOCK_UPCOMING}
            renderItem={({ item }) => <UpcomingCard item={item} />}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            style={styles.tabContent}
          />
        );
      case 'posts':
      default:
        return (
          <View style={styles.emptyTab}>
            <Text style={styles.emptyTabText}>
              Your recent posts will appear here
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={styles.mainContainer}>
      {/* Back Button - Fixed position outside ScrollView */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <ArrowLeft size={24} color="white" />
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.container}>
        {/* --- Header & Profile Pic --- */}
        <LinearGradient
          colors={['#14B8A6', '#0D9488']} // teal-500 to teal-600
          style={styles.coverPhoto}
        />
        <View style={styles.profileHeader}>
          <Image
            style={styles.profilePicture}
            source={{ uri: 'https://via.placeholder.com/128' }} // Placeholder
          />
          <TouchableOpacity style={styles.editButton}>
            <Edit size={16} color={COLORS.primary} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* --- Personal Info --- */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.tagline}>Cinematographer | Visual Storyteller</Text>

          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <MapPin size={16} color={COLORS.primary} />
              <Text style={styles.detailText}>Chennai, India</Text>
            </View>
            <View style={styles.detailItem}>
              <Calendar size={16} color={COLORS.primary} />
              <Text style={styles.detailText}>Born: Jan 15, 1990</Text>
            </View>
            <View style={styles.detailItem}>
              <Mail size={16} color={COLORS.primary} />
              <Text style={styles.detailText}>john@example.com</Text>
            </View>
          </View>
        </View>

        {/* --- Tab Navigation --- */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'posts' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('posts')}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'posts' && styles.activeTabText,
              ]}>
              Posts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'projects' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('projects')}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'projects' && styles.activeTabText,
              ]}>
              Projects
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === 'upcoming' && styles.activeTab,
            ]}
            onPress={() => setActiveTab('upcoming')}>
            <Text
              style={[
                styles.tabText,
                activeTab === 'upcoming' && styles.activeTabText,
              ]}>
              Upcoming
            </Text>
          </TouchableOpacity>
        </View>

        {/* --- Tab Content --- */}
        {renderTabContent()}
      </ScrollView>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    paddingBottom: 20,
  },
  // Back Button Style
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40, // Adjust for status bar
    left: 20,
    zIndex: 10, // Ensure it stays on top of the cover photo
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // Semi-transparent background
    padding: 8,
    borderRadius: 20,
  },
  coverPhoto: {
    height: 180,
    width: '100%',
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 15,
    marginTop: -64, // Overlap cover photo
  },
  profilePicture: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
    borderColor: COLORS.card,
    backgroundColor: '#E5E7EB',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 8,
    marginBottom: 10, // Slight adjustment to align with bottom of profile pic
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  editButtonText: {
    color: COLORS.primary,
    fontWeight: '600',
    marginLeft: 5,
  },
  infoContainer: {
    padding: 15,
    marginTop: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  tagline: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 15,
  },
  detailsGrid: {
    marginTop: 5,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    color: COLORS.textLight,
    marginLeft: 8,
    fontSize: 14,
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    paddingHorizontal: 15,
    marginTop: 10,
  },
  tabButton: {
    paddingVertical: 12,
    paddingHorizontal: 4,
    marginRight: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: COLORS.primary,
  },
  tabText: {
    fontSize: 16,
    color: COLORS.textLight,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.primary,
  },
  tabContent: {
    padding: 15,
  },
  emptyTab: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTabText: {
    fontSize: 15,
    color: COLORS.textLight,
  },
  projectCard: {
    flex: 1,
    maxWidth: '48%',
    marginBottom: 15,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 10,
  },
  projectImagePlaceholder: {
    height: 100,
    borderRadius: 6,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  projectTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  projectRole: {
    fontSize: 13,
    color: COLORS.textLight,
    marginBottom: 2,
  },
  projectYear: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  upcomingCard: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 15,
    marginBottom: 10,
  },
  upcomingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  upcomingDate: {
    fontSize: 12,
    color: COLORS.textLight,
    marginLeft: 5,
  },
});