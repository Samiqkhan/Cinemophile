// navigation/types.ts
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// 1. Define all the screen names in your app
export type RootStackParamList = {
  Login: undefined;
  SignUp: undefined;
  Home: undefined;
  Notifications: undefined; // Added from Home screen
  Profile: undefined;       // Added from Home screen
  Search: undefined;        // Added from Home screen
  Subscription: undefined;  // Added from Home screen
  // Add other screens from your PDF plan here as you build them
  // Verification: undefined;
};

// 2. Define the prop types for each screen
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type SignUpScreenProps = NativeStackScreenProps<RootStackParamList, 'SignUp'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type NotificationsScreenProps = NativeStackScreenProps<RootStackParamList, 'Notifications'>;
export type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile'>;
export type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'Search'>;
export type SubscriptionScreenProps = NativeStackScreenProps<RootStackParamList, 'Subscription'>;