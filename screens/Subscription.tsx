import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Check } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Subscription'>;

const PLANS = [
  { name: 'Free', price: '₹0', features: ['Basic Profile', 'Apply to 3 jobs/mo', 'Community access'] },
  { name: 'Pro', price: '₹499', features: ['Featured Profile', 'Unlimited Applications', 'Direct Messaging', 'Analytics'], recommended: true },
  { name: 'Studio', price: '₹1999', features: ['Studio Verified Badge', 'Casting Calls', 'Priority Support', 'Team Management'] },
];

export default function SubscriptionScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Choose Your Plan</Text>
        <Text style={styles.subtitle}>Unlock the full potential of your career</Text>

        {PLANS.map((plan, index) => (
          <View key={index} style={[styles.card, plan.recommended && styles.recommendedCard]}>
            {plan.recommended && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>MOST POPULAR</Text>
              </View>
            )}
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.price}>{plan.price}<Text style={styles.period}>/mo</Text></Text>
            
            <View style={styles.features}>
              {plan.features.map((feature, i) => (
                <View key={i} style={styles.featureRow}>
                  <Check size={16} color="#0D9488" />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={[styles.button, plan.recommended ? styles.primaryButton : styles.outlineButton]}>
              <Text style={[styles.buttonText, plan.recommended ? styles.primaryButtonText : styles.outlineButtonText]}>
                {plan.name === 'Free' ? 'Current Plan' : 'Upgrade'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5' },
  scrollContent: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', textAlign: 'center', marginTop: 20 },
  subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center', marginBottom: 40 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 24, marginBottom: 20, borderWidth: 1, borderColor: '#E5E7EB', position: 'relative' },
  recommendedCard: { borderColor: '#0D9488', borderWidth: 2, backgroundColor: '#F0FDFA' },
  badge: { position: 'absolute', top: -12, alignSelf: 'center', backgroundColor: '#0D9488', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: 'white', fontSize: 12, fontWeight: 'bold' },
  planName: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginBottom: 8 },
  price: { fontSize: 32, fontWeight: 'bold', color: '#1F2937', marginBottom: 24 },
  period: { fontSize: 16, color: '#6B7280', fontWeight: 'normal' },
  features: { marginBottom: 24 },
  featureRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  featureText: { marginLeft: 10, color: '#4B5563', fontSize: 15 },
  button: { paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  primaryButton: { backgroundColor: '#0D9488' },
  outlineButton: { borderWidth: 1, borderColor: '#0D9488' },
  buttonText: { fontWeight: 'bold', fontSize: 16 },
  primaryButtonText: { color: 'white' },
  outlineButtonText: { color: '#0D9488' },
});