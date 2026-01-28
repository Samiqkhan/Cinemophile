// screens/Home.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TextInput,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import {
  Film,
  Search,
  Bell,
  User,
  Menu,
  Play,
  Heart,
  MessageCircle,
  Share2,
} from 'lucide-react-native';

// Import prop types
import type { HomeScreenProps } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';

// --- Colors based on your web code ---
const COLORS = {
  background: '#FFFDF5', // Like 'amber-50'
  card: '#FFFFFF',
  primary: '#0D9488', // 'teal-600'
  primaryLight: '#F0FDFA', // 'teal-50'
  text: '#1F2937',
  textLight: '#6B7280',
  accent: '#F59E0B', // 'amber-500'
};

// --- Mock Data from your web code ---
const feedPosts = [
  {
    id: 1,
    user: 'Rajesh Kumar',
    role: 'Cinematographer',
    avatar: '🎬',
    time: '2h ago',
    content:
      'Just wrapped up an amazing shoot for an upcoming Tamil feature film. The lighting setup was challenging but the results are stunning! #Cinematography #TamilCinema',
    image: true,
    likes: 234,
    comments: 45,
  },
  {
    id: 2,
    user: 'Priya Sharma',
    role: 'Director',
    avatar: '🎭',
    time: '5h ago',
    content:
      'Looking for talented actors for my next short film project. Shooting starts next month in Chennai. DM if interested! #Casting #ShortFilm',
    likes: 189,
    comments: 67,
  },
  {
    id: 3,
    user: 'Arjun Reddy',
    role: 'VFX Artist',
    avatar: '✨',
    time: '1d ago',
    content:
      'Excited to share some VFX breakdown from our latest project. Swipe to see the before and after! #VFX #FilmMaking',
    image: true,
    likes: 456,
    comments: 89,
  },
];

const departments = [
  { name: 'Direction', divisions: ['AD', 'Assistant Director'] },
  { name: 'Cast', divisions: ['Actor', 'Actress', 'Child Artist'] },
  { name: 'Writer', divisions: ['Story', 'Screenplay'] },
  { name: 'Cinematography', divisions: ['Asst DOP'] },
  { name: 'Art', divisions: ['Director', 'Assistant AD'] },
];

// --- Sub-Components ---

type HomeHeaderProps = {
  navigation: HomeScreenProps['navigation'];
  notifications: number;
};

type Post = {
  id: number;
  user: string;
  role?: string;
  avatar?: string;
  time?: string;
  content?: string;
  image?: boolean;
  likes?: number;
  comments?: number;
};

type PostCardProps = {
  post: Post;
};

type SidebarContentProps = {
  navigation: HomeScreenProps['navigation'];
};

// Header
const HomeHeader: React.FC<HomeHeaderProps> = ({ navigation, notifications }) => (
  <View style={styles.header}>
    <View style={styles.headerLogo}>
      <View style={styles.logoIcon}>
        <Film size={22} color="#FFFFFF" />
      </View>
      <Text style={styles.headerTitle}>CINEMOPHILE</Text>
    </View>
    <View style={styles.headerIcons}>
      <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
        <Bell size={24} color={COLORS.text} />
        {notifications > 0 && (
          <View style={styles.notificationBadge}>
            <Text style={styles.notificationText}>{notifications}</Text>
          </View>
        )}
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile')}
        style={{ marginLeft: 20 }}>
        <User size={24} color={COLORS.text} />
      </TouchableOpacity>
    </View>
  </View>
);

// Create Post Box
const CreatePost: React.FC = () => (
  <View style={[styles.card, styles.createPostCard]}>
    <View style={styles.createPostInputRow}>
      <View style={styles.avatarPlaceholder}>
        <User size={20} color={COLORS.primary} />
      </View>
      <TextInput
        placeholder="Share your thoughts, projects..."
        placeholderTextColor={COLORS.textLight}
        style={styles.createPostInput}
      />
    </View>
    <View style={styles.createPostActions}>
      <TouchableOpacity style={styles.createPostButton}>
        <Film size={18} color={COLORS.textLight} />
        <Text style={styles.createPostButtonText}>Media</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.postButton}>
        <Text style={styles.postButtonText}>Post</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Post Card
const PostCard: React.FC<PostCardProps> = ({ post }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <View style={styles.postAvatar}>
        <Text style={styles.postAvatarText}>{post.avatar}</Text>
      </View>
      <View style={styles.headerText}>
        <Text style={styles.userName}>{post.user}</Text>
        <Text style={styles.userRole}>
          {post.role} • {post.time}
        </Text>
      </View>
      <Menu size={20} color={COLORS.textLight} />
    </View>

    <Text style={styles.postContent}>{post.content}</Text>

    {post.image && (
      <View style={styles.postImagePlaceholder}>
        <Play size={48} color={COLORS.primary} />
      </View>
    )}

    <View style={styles.cardActions}>
      <TouchableOpacity style={styles.actionButton}>
        <Heart size={18} color={COLORS.textLight} />
        <Text style={styles.actionText}>{post.likes}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}>
        <MessageCircle size={18} color={COLORS.textLight} />
        <Text style={styles.actionText}>{post.comments}</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionButton}>
        <Share2 size={18} color={COLORS.textLight} />
        <Text style={styles.actionText}>Share</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// Sidebar Components (Combined for mobile)
const SidebarContent: React.FC<SidebarContentProps> = ({ navigation }) => (
  <>
    <View style={styles.card}>
      <Text style={styles.sidebarTitle}>Trending Departments</Text>
      {departments.map((dept, i) => (
        <TouchableOpacity
          key={i}
          style={styles.departmentButton}
          onPress={() => navigation.navigate('Search')}>
          <Text style={styles.departmentName}>{dept.name}</Text>
          <Text style={styles.departmentRoles}>
            {dept.divisions.length} roles
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    <LinearGradient
      colors={['#0D9488', '#0F766E']} // teal-600 to teal-700
      style={styles.upgradeCard}>
      <Text style={styles.upgradeTitle}>Upgrade to Pro</Text>
      <Text style={styles.upgradeText}>
        Get unlimited access to all features
      </Text>
      <TouchableOpacity
        style={styles.upgradeButton}
        onPress={() => navigation.navigate('Subscription')}>
        <Text style={styles.upgradeButtonText}>Learn More</Text>
      </TouchableOpacity>
    </LinearGradient>
  </>
);

// --- Main Home Screen ---
export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [notifications, setNotifications] = React.useState(3);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <HomeHeader navigation={navigation} notifications={notifications} />
      <FlatList
        data={feedPosts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <PostCard post={item} />}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          <>
            <CreatePost />
            <SidebarContent navigation={navigation} />
          </>
        }
      />
    </SafeAreaView>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContainer: {
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  headerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.primary,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginLeft: 10,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: 'red',
    borderRadius: 10,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  createPostCard: {
    borderColor: '#FDE68A', // amber-200
    borderWidth: 1,
  },
  createPostInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  createPostInput: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 15,
  },
  createPostActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  createPostButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
  },
  createPostButtonText: {
    marginLeft: 8,
    color: COLORS.textLight,
    fontWeight: '500',
  },
  postButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  postButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sidebarTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
  },
  departmentButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: COLORS.background, // amber-50
  },
  departmentName: {
    color: COLORS.text,
    fontWeight: '500',
  },
  departmentRoles: {
    color: COLORS.primary,
    fontSize: 12,
  },
  upgradeCard: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
  },
  upgradeTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  upgradeText: {
    color: '#A7F3D0', // teal-100
    fontSize: 13,
    marginVertical: 5,
  },
  upgradeButton: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  upgradeButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  postAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  postAvatarText: {
    fontSize: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerText: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  userRole: {
    fontSize: 13,
    color: COLORS.textLight,
  },
  postContent: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
    marginBottom: 10,
  },
  postImagePlaceholder: {
    height: 200,
    borderRadius: 10,
    backgroundColor: '#F0FDFA', // teal-50
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6', // gray-100
    paddingTop: 10,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionText: {
    marginLeft: 8,
    color: COLORS.textLight,
    fontWeight: '500',
  },
});