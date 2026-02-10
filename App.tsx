import React, { useState, useCallback } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from './src/context/AuthContext';
import { PetProvider, usePets } from './src/context/PetContext';
import { NotificationProvider } from './src/context/NotificationContext';
import SplashScreen from './src/screens/SplashScreen';
import AuthScreen from './src/screens/AuthScreen';
import VerifyScreen from './src/screens/VerifyScreen';
import CompleteProfileScreen from './src/screens/CompleteProfileScreen';
import MainTabNavigator from './src/navigation/MainTabNavigator';
import { COLORS } from './src/config/theme';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  const { user, profile, loading, verificationState } = useAuth();
  const { pets, petsChecked, petsLoading, refreshPets } = usePets();

  if (loading || petsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const hasPets = pets.length > 0;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          {verificationState ? (
            <Stack.Screen name="Verify" component={VerifyScreen} />
          ) : (
            <Stack.Screen name="Auth" component={AuthScreen} />
          )}
        </>
      ) : profile && !profile.profileComplete ? (
        <Stack.Screen name="CompleteProfile" component={CompleteProfileScreen} />
      ) : !hasPets && petsChecked ? (
        <Stack.Screen name="AddPet">
          {() => (
            <AddPetScreen
              onPetAdded={async () => {
                await refreshPets();
              }}
            />
          )}
        </Stack.Screen>
      ) : (
        <Stack.Screen name="Main" component={MainTabNavigator} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <SplashScreen onFinish={handleSplashFinish} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PetProvider>
          <NotificationProvider>
            <NavigationContainer>
              <StatusBar style="dark" />
              <AppNavigator />
            </NavigationContainer>
          </NotificationProvider>
        </PetProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
});
