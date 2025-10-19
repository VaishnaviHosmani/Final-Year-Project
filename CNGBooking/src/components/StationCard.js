import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ThemedCard from './ThemedCard';
import { colors, spacing, typography } from '../utils/theme';

export default function StationCard({ stationName, distance, isPremium }) {
  return (
    <ThemedCard>
      <View style={styles.container}>
        <View style={styles.info}>
          <Text style={styles.stationName}>{stationName}</Text>
          <Text style={styles.distance}>{distance} km away</Text>
        </View>
        {isPremium && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Premium</Text>
          </View>
        )}
      </View>
    </ThemedCard>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  info: {
    flex: 1,
  },
  stationName: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  distance: {
    fontSize: typography.fontSize.sm,
    color: colors.text,
    opacity: 0.7,
  },
  badge: {
    backgroundColor: colors.pistachio,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
  },
  badgeText: {
    color: colors.primary,
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.xs,
  },
});
