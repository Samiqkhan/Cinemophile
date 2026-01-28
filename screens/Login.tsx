// screens/Login.tsx
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Image, 
  SafeAreaView,
  StatusBar,
  Pressable 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Import the specific prop type
import type { LoginScreenProps } from '../navigation/types';

// Define your brand colors (inspired by your logo)
const COLORS = {
  primaryBlue: '#0d47a1', // A deep, professional blue
  lightGrey: '#E0E0E0',
  darkBlue: '#001f4a',
  text: '#FFFFFF',
  placeholder: '#B0B0B0',
  inputBackground: 'rgba(255, 255, 255, 0.15)',
};

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (email && password) {
      // Navigate to Home (or your main app stack)
      navigation.navigate('Home');
    }
  };
  
  const handleSignUp = () => {
    // This is now active!
    navigation.navigate('SignUp');
  };
  
  const handleForgotPassword = () => {
    // This is still a placeholder for a future screen
    console.log("Navigate to Forgot Password");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={[COLORS.darkBlue, COLORS.primaryBlue]}
        style={styles.container}
      >
        {/* App Logo */}
        <Image
          source={require('../assets/cinemophile-logo.png')} // Make sure you have this image
          style={styles.logo}
        />
        
        {/* App Title */}
        <Text style={styles.title}>CINEMOPHILE</Text>
        <Text style={styles.subtitle}>Welcome to the New Universe</Text>

        {/* Input Fields Container */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Email or Username"
            placeholderTextColor={COLORS.placeholder}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor={COLORS.placeholder}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
          
          <Pressable onPress={handleForgotPassword}>
            <Text style={styles.forgotLink}>Forgot Password?</Text>
          </Pressable>

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </View>

        {/* Sign Up Link */}
        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <Pressable onPress={handleSignUp}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

// Styles are unchanged
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.darkBlue,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.lightGrey,
    textAlign: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    width: '100%',
  },
  input: {
    backgroundColor: COLORS.inputBackground,
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  forgotLink: {
    color: COLORS.lightGrey,
    textAlign: 'right',
    fontSize: 14,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
  },
  signupText: {
    color: COLORS.placeholder,
    fontSize: 14,
  },
  signupLink: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: 'bold',
  },
});