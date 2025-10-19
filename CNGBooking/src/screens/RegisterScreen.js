import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import ThemedInput from '../components/ThemedInput';
import ThemedButton from '../components/ThemedButton';
import { colors, spacing, typography } from '../utils/theme';
import {
  validateOwnerName,
  validateVehicleNumber,
  validateMobileNumber,
  validatePassword,
} from '../utils/validators';
import { registerUser } from '../services/storageService';

export default function RegisterScreen({ navigation }) {
  const [ownerName, setOwnerName] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleType, setVehicleType] = useState('Car');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    const nameError = validateOwnerName(ownerName);
    if (nameError) newErrors.ownerName = nameError;

    const vehicleError = validateVehicleNumber(vehicleNumber);
    if (vehicleError) newErrors.vehicleNumber = vehicleError;

    const mobileError = validateMobileNumber(mobileNumber);
    if (mobileError) newErrors.mobileNumber = mobileError;

    const passwordError = validatePassword(password);
    if (passwordError) newErrors.password = passwordError;

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const result = await registerUser({
      ownerName,
      vehicleNumber: vehicleNumber.toUpperCase(),
      vehicleType,
      mobileNumber,
      password,
    });

    setLoading(false);

    if (result.success) {
      Alert.alert('Success', 'Registration successful! Please login.', [
        { text: 'OK', onPress: () => navigation.replace('Login') },
      ]);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CNG Booking</Text>
        <Text style={styles.headerSubtitle}>Register Your Vehicle</Text>
      </View>

      <ThemedInput
        label="Owner Name"
        placeholder="Enter your full name"
        value={ownerName}
        onChangeText={setOwnerName}
        error={errors.ownerName}
      />

      <ThemedInput
        label="Vehicle Number"
        placeholder="e.g., MH02AB1234"
        value={vehicleNumber}
        onChangeText={setVehicleNumber}
        error={errors.vehicleNumber}
      />

      <View style={styles.pickerContainer}>
        <Text style={styles.label}>Vehicle Type</Text>
        <View style={styles.pickerWrapper}>
          <Picker selectedValue={vehicleType} onValueChange={setVehicleType}>
            <Picker.Item label="Car" value="Car" />
            <Picker.Item label="Auto" value="Auto" />
            <Picker.Item label="Bus" value="Bus" />
            <Picker.Item label="Truck" value="Truck" />
          </Picker>
        </View>
      </View>

      <ThemedInput
        label="Mobile Number"
        placeholder="10-digit number"
        value={mobileNumber}
        onChangeText={setMobileNumber}
        keyboardType="phone-pad"
        error={errors.mobileNumber}
      />

      <ThemedInput
        label="Password"
        placeholder="At least 6 characters"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={errors.password}
      />

      <ThemedInput
        label="Confirm Password"
        placeholder="Re-enter password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
        error={errors.confirmPassword}
      />

      <ThemedButton title="Register" onPress={handleRegister} disabled={loading} />

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginText}>Already registered? Login here</Text>
      </TouchableOpacity>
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
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.text,
    opacity: 0.7,
  },
  pickerContainer: {
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  loginText: {
    marginTop: spacing.lg,
    textAlign: 'center',
    color: colors.accent,
    fontWeight: typography.fontWeight.medium,
  },
});
