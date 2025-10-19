import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Text,
  ActivityIndicator,
} from 'react-native';
import ThemedInput from '../components/ThemedInput';
import ThemedButton from '../components/ThemedButton';
import { colors, spacing, typography } from '../utils/theme';
import { loginUser } from '../services/storageService';

export default function LoginScreen({ navigation }) {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!vehicleNumber) newErrors.vehicleNumber = 'Vehicle number is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const result = await loginUser(vehicleNumber.toUpperCase(), password);
    setLoading(false);

    if (result.success) {
      navigation.replace('Home');
    } else {
      Alert.alert('Login Failed', result.error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CNG Booking</Text>
        <Text style={styles.headerSubtitle}>Login to Your Account</Text>
      </View>

      <ThemedInput
        label="Vehicle Number"
        placeholder="e.g., MH02AB1234"
        value={vehicleNumber}
        onChangeText={setVehicleNumber}
        error={errors.vehicleNumber}
      />

      <ThemedInput
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={errors.password}
      />

      <ThemedButton
        title={loading ? 'Logging in...' : 'Login'}
        onPress={handleLogin}
        disabled={loading}
      />

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={styles.registerText}>Don't have an account? Register here</Text>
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
    justifyContent: 'center',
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
  registerText: {
    marginTop: spacing.lg,
    textAlign: 'center',
    color: colors.accent,
    fontWeight: typography.fontWeight.medium,
  },
});
