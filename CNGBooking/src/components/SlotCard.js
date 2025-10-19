import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ThemedCard from './ThemedCard';
import { colors, spacing, typography } from '../utils/theme';

export default function SlotCard({ slot, onBook }) {
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = () => {
    setIsBooked(true);
    onBook(slot);
  };

  return (
    <ThemedCard>
      <View style={styles.container}>
        <Text style={styles.slotTime}>{slot}</Text>
        <TouchableOpacity
          style={[styles.bookButton, isBooked && styles.bookedButton]}
          onPress={handleBook}
          disabled={isBooked}
        >
          <Text style={styles.buttonText}>{isBooked ? 'Booked' : 'Book Slot'}</Text>
        </TouchableOpacity>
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
  slotTime: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
  },
  bookButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 6,
  },
  bookedButton: {
    backgroundColor: colors.lightGray,
  },
  buttonText: {
    color: colors.white,
    fontWeight: typography.fontWeight.bold,
    fontSize: typography.fontSize.sm,
  },
});
