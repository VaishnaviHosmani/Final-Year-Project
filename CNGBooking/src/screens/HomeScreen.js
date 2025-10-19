import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  FlatList,
} from 'react-native';
import SlotCard from '../components/SlotCard';
import StationCard from '../components/StationCard';
import { colors, spacing, typography } from '../utils/theme';
import { addBooking } from '../services/storageService';

const SLOTS = [
  '9:00 AM - 11:00 AM',
  '11:00 AM - 1:00 PM',
  '1:00 PM - 3:00 PM',
  '3:00 PM - 5:00 PM',
  '5:00 PM - 7:00 PM',
];

const STATIONS = [
  { id: 1, name: 'GreenFuel Station', distance: 2.5, isPremium: true },
  { id: 2, name: 'EcoGas Pump', distance: 4.2, isPremium: false },
  { id: 3, name: 'Clean Energy Hub', distance: 5.1, isPremium: true },
  { id: 4, name: 'FreshAir CNG', distance: 6.8, isPremium: false },
];

export default function HomeScreen() {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleBookSlot = async (slot) => {
    await addBooking({
      slot,
      station: 'GreenFuel Station',
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.dateSection}>
        <Text style={styles.dateLabel}>Today</Text>
        <Text style={styles.dateText}>{currentDate}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Slots</Text>
        <FlatList
          scrollEnabled={false}
          data={SLOTS}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <SlotCard slot={item} onBook={handleBookSlot} />}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nearby CNG Stations</Text>
        <FlatList
          scrollEnabled={false}
          data={STATIONS}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <StationCard stationName={item.name} distance={item.distance} isPremium={item.isPremium} />
          )}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  dateSection: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
  },
  dateLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.text,
    opacity: 0.7,
  },
  dateText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.md,
  },
});
