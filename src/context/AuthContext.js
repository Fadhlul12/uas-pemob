import React, { createContext, useState, useContext, useMemo } from 'react';
import { loginUser as apiLogin } from '../services/api';

const AuthContext = createContext(null);

/**
 * AuthProvider — menyimpan state autentikasi (user, token)
 * Menyediakan fungsi login, register (simulasi), dan logout.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  /**
   * Login via DummyJSON API
   */
  const login = async (username, password) => {
    // Simulasi delay network
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Bebas login pakai apa saja, anggap selalu berhasil
    const fakeUser = {
      id: Date.now(),
      username: username,
      email: `${username}@student.uir.ac.id`,
      Name: username,      
      image: `https://dummyjson.com/icon/${username}/150`,
      gender: 'unknown',
    };

    setUser(fakeUser);
    setToken('fake-token-' + Date.now());
    return fakeUser;
  };

  /**
   * Register (simulasi lokal — DummyJSON tidak punya real register)
   * Simpan data user ke state seolah-olah sudah terdaftar
   */
  const register = async (fullName, email, password) => {
    // Simulasi delay network
    await new Promise((resolve) => setTimeout(resolve, 800));

    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    const fakeUser = {
      id: Date.now(),
      username: email.split('@')[0],
      email,
      firstName,
      lastName,
      image: `https://dummyjson.com/icon/${email}/150`,
      gender: 'unknown',
    };

    setUser(fakeUser);
    setToken('fake-token-' + Date.now());
    return fakeUser;
  };

  /**
   * Logout — clear semua state
   */
  const logout = () => {
    setUser(null);
    setToken(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isLoggedIn: !!token,
      login,
      register,
      logout,
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook untuk akses auth context
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
}
