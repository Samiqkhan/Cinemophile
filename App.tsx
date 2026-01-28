import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import all your screens
// (Assuming you have these files created in your screens folder)
import LoginScreen from './screens/Login';
import SignUpScreen from './screens/SignUp';
import HomeScreen from './screens/Home';
import ProfileScreen from './screens/Profile';
import NotificationsScreen from './screens/Notifications'; 
import SearchScreen from './screens/Search';
import SubscriptionScreen from './screens/Subscription';

// Import the RootStackParamList type
import type { RootStackParamList } from './navigation/types';

// Tell the navigator to use your RootStackParamList types
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login" // Start on the Login screen
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />
        
        <Stack.Screen 
          name="SignUp" 
          component={SignUpScreen} 
          options={{ headerShown: false }} 
        />
        
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }} // Hide header for Home
        />
        
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ headerShown: false }} // Hide header for Profile
        />
        
        <Stack.Screen 
          name="Notifications" 
          component={NotificationsScreen} 
          // You can style the header for this one later
          options={{ title: 'Notifications', headerShown: false }} 
        />
        
        <Stack.Screen 
          name="Search" 
          component={SearchScreen} 
          options={{ headerShown: false }} // Hide header for Search
        />
        
        <Stack.Screen 
          name="Subscription" 
          component={SubscriptionScreen} 
          // You can style the header for this one later
          options={{ title: 'Subscription Plans' }}
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}