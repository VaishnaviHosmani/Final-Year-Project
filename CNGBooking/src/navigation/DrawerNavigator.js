import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SetLocationScreen from '../screens/SetLocationScreen';
import BookingHistoryScreen from '../screens/BookingHistoryScreen';
import { colors } from '../utils/theme';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function HomeStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: 'CNG Booking' }}
      />
    </Stack.Navigator>
  );
}

function ProfileStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: 'My Profile' }}
      />
    </Stack.Navigator>
  );
}

function LocationStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="LocationTab"
        component={SetLocationScreen}
        options={{ title: 'Set Location' }}
      />
    </Stack.Navigator>
  );
}

function HistoryStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: colors.white,
        headerTitleStyle: {
          fontWeight: '700',
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="HistoryTab"
        component={BookingHistoryScreen}
        options={{ title: 'Booking History' }}
      />
    </Stack.Navigator>
  );
}

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveTintColor: colors.accent,
        drawerInactiveTintColor: colors.text,
        drawerActiveBackgroundColor: colors.pistachio,
        headerShown: false,
      }}
    >
      <Drawer.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          drawerLabel: 'Home',
          title: 'Home',
        }}
      />
      <Drawer.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{
          drawerLabel: 'My Profile',
          title: 'Profile',
        }}
      />
      <Drawer.Screen
        name="Location"
        component={LocationStackNavigator}
        options={{
          drawerLabel: 'Set Location',
          title: 'Location',
        }}
      />
      <Drawer.Screen
        name="History"
        component={HistoryStackNavigator}
        options={{
          drawerLabel: 'Booking History',
          title: 'History',
        }}
      />
    </Drawer.Navigator>
  );
}
{/* <Text style={styles.label}>Vehicle Number</Text>
        <Text style={styles.value}>{user.vehicleNumber}</Text>
      </ThemedCard>

      //<ThemedCard>
         */}
