import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Text, Alert } from 'react-native';
import ThemedInput from '../components/ThemedInput';
import ThemedButton from '../components/ThemedButton';
import ThemedCard from '../components/ThemedCard';
import { colors, spacing, typography } from '../utils/theme';
import { updateLocation, getCurrentUser } from '../services/storageService';

export default function SetLocationScreen({ navigation }) {
  const [location, setLocation] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    const loadLocation = async () => {
      const user = await getCurrentUser();
      if (user && user.location) {
        setCurrentLocation(user.location);
      }
    };
    loadLocation();
  }, []);

  const handleSetLocation = async () => {
    if (!location.trim()) {
      Alert.alert('Error', 'Please enter a location');
      return;
    }

    setLoading(true);
    const result = await updateLocation(location);
    setLoading(false);

    if (result.success) {
      setCurrentLocation(location);
      setLocation('');
      Alert.alert('Success', 'Location updated successfully!');
    } else {
      Alert.alert('Error', result.error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Set Location</Text>
        <Text style={styles.headerSubtitle}>Update your current location</Text>
      </View>

      {currentLocation && (
        <ThemedCard>
          <Text style={styles.label}>Current Location</Text>
          <Text style={styles.currentLocation}>{currentLocation}</Text>
        </ThemedCard>
      )}

      <ThemedInput
        label="New Location"
        placeholder="Enter your location or address"
        value={location}
        onChangeText={setLocation}
      />

      <ThemedButton
        title={loading ? 'Updating...' : 'Update Location'}
        onPress={handleSetLocation}
        disabled={loading}
        style={styles.marginHorizontal}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.text,
    opacity: 0.7,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    opacity: 0.7,
    marginBottom: spacing.xs,
  },
  currentLocation: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  marginHorizontal: {
    marginHorizontal: 0,
  },
});
