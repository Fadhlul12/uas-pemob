import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainTabs from './MainTabs';

/**
 * AppNavigator — Root navigator
 * Cek apakah user sudah login:
 * - Belum login → tampilkan AuthStack (Login/Register)
 * - Sudah login → tampilkan MainTabs (Home, Keranjang, Profil)
 */
export default function AppNavigator() {
  const { isLoggedIn } = useAuth();

  return (
    <NavigationContainer>
      {isLoggedIn ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
