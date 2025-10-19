import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Text, Alert } from 'react-native';
import ThemedCard from '../components/ThemedCard';
import ThemedButton from '../components/ThemedButton';
import { colors, spacing, typography } from '../utils/theme';
import { getCurrentUser, logoutUser } from '../services/storageService';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadUser();
    });
    return unsubscribe;
  }, [navigation]);

  const loadUser = async () => {
    setRefreshing(true);
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        onPress: async () => {
          await logoutUser();
          navigation.replace('Login');
        },
      },
    ]);
  };

  if (!user) {
    return <View style={styles.container} />;
  }

  return (
    <ScrollView style={styles.container}>
      <ThemedCard style={styles.profileCard}>
        <Text style={styles.label}>Owner Name</Text>
        <Text style={styles.value}>{user.ownerName}</Text>
      </ThemedCard>

      <ThemedCard>
        <Text style={styles.label}>Vehicle Type</Text>
        <Text style={styles.value}>{user.vehicleType}</Text>
      </ThemedCard>

      <ThemedCard>
        <Text style={styles.label}>Mobile Number</Text>
        <Text style={styles.value}>{user.mobileNumber}</Text>
      </ThemedCard>

      {user.location && (
        <ThemedCard>
          <Text style={styles.label}>Current Location</Text>
          <Text style={styles.value}>{user.location}</Text>
        </ThemedCard>
      )}

      <ThemedButton
        title="Logout"
        onPress={handleLogout}
        style={[styles.marginHorizontal, { marginTop: spacing.lg, backgroundColor: colors.error }]}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: spacing.lg,
  },
  profileCard: {
    marginTop: spacing.md,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    opacity: 0.7,
    marginBottom: spacing.xs,
  },
  value: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  marginHorizontal: {
    marginHorizontal: spacing.lg,
  },
});
