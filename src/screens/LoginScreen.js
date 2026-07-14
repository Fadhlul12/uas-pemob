import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import { Colors, BorderRadius, FontSize, FontWeight, Spacing } from '../theme/colors';

/**
 * LoginScreen — Login & Daftar Akun dengan validasi
 */
export default function LoginScreen() {
  const { login, register } = useAuth();

  // Tab state: 'login' atau 'register'
  const [activeTab, setActiveTab] = useState('login');
  const [loading, setLoading] = useState(false);

  // Form state - Login
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Form state - Register
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Error state
  const [errors, setErrors] = useState({});

  // ========== VALIDASI ==========

  const validateLogin = () => {
    const newErrors = {};
    if (!loginUsername.trim()) {
      newErrors.loginUsername = 'Username wajib diisi';
    }
    if (!loginPassword.trim()) {
      newErrors.loginPassword = 'Password wajib diisi';
    } else if (loginPassword.length < 6) {
      newErrors.loginPassword = 'Password minimal 6 karakter';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateRegister = () => {
    const newErrors = {};

    // Nama
    if (!regName.trim()) {
      newErrors.regName = 'Nama lengkap wajib diisi';
    } else if (regName.trim().length < 3) {
      newErrors.regName = 'Nama minimal 3 karakter';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regEmail.trim()) {
      newErrors.regEmail = 'Email wajib diisi';
    } else if (!emailRegex.test(regEmail.trim())) {
      newErrors.regEmail = 'Format email tidak valid';
    }

    // Password
    if (!regPassword) {
      newErrors.regPassword = 'Password wajib diisi';
    } else if (regPassword.length < 6) {
      newErrors.regPassword = 'Password minimal 6 karakter';
    }

    // Konfirmasi password
    if (!regConfirmPassword) {
      newErrors.regConfirmPassword = 'Konfirmasi password wajib diisi';
    } else if (regPassword !== regConfirmPassword) {
      newErrors.regConfirmPassword = 'Password tidak sama';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ========== SUBMIT ==========

  const handleLogin = useCallback(async () => {
    if (!validateLogin()) return;

    setLoading(true);
    try {
      await login(loginUsername.trim(), loginPassword);
    } catch (err) {
      Alert.alert(
        'Login Gagal',
        err.message || 'Username atau password salah. Coba: emilys / emilyspass'
      );
    } finally {
      setLoading(false);
    }
  }, [loginUsername, loginPassword, login]);

  const handleRegister = useCallback(async () => {
    if (!validateRegister()) return;

    setLoading(true);
    try {
      await register(regName.trim(), regEmail.trim(), regPassword);
      Alert.alert('Berhasil! 🎉', 'Akun berhasil dibuat. Selamat berbelanja!');
    } catch (err) {
      Alert.alert('Registrasi Gagal', err.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  }, [regName, regEmail, regPassword, regConfirmPassword, register]);

  // Clear errors saat pindah tab
  const switchTab = (tab) => {
    setActiveTab(tab);
    setErrors({});
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header / Branding */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Ionicons name="storefront" size={48} color={Colors.primary} />
            </View>
            <Text style={styles.appName}>KampusMarket</Text>
            <Text style={styles.tagline}>
              Marketplace Barang Bekas Mahasiswa
            </Text>
          </View>

          {/* Tab Switcher */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'login' && styles.activeTab]}
              onPress={() => switchTab('login')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'login' && styles.activeTabText,
                ]}
              >
                Masuk
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'register' && styles.activeTab]}
              onPress={() => switchTab('register')}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === 'register' && styles.activeTabText,
                ]}
              >
                Daftar
              </Text>
            </TouchableOpacity>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            {activeTab === 'login' ? (
              <>
                <CustomInput
                  label="Username"
                  placeholder="Masukkan username"
                  value={loginUsername}
                  onChangeText={(text) => {
                    setLoginUsername(text);
                    if (errors.loginUsername)
                      setErrors((e) => ({ ...e, loginUsername: null }));
                  }}
                  icon="person-outline"
                  error={errors.loginUsername}
                  autoCapitalize="none"
                />

                <CustomInput
                  label="Password"
                  placeholder="Masukkan password"
                  value={loginPassword}
                  onChangeText={(text) => {
                    setLoginPassword(text);
                    if (errors.loginPassword)
                      setErrors((e) => ({ ...e, loginPassword: null }));
                  }}
                  icon="lock-closed-outline"
                  error={errors.loginPassword}
                  secureTextEntry
                />

                <CustomButton
                  title="Masuk"
                  onPress={handleLogin}
                  loading={loading}
                  icon="log-in-outline"
                  style={styles.submitButton}
                />

                {/* Hint */}
                <View style={styles.hintContainer}>
                  <Ionicons
                    name="information-circle-outline"
                    size={16}
                    color={Colors.textMuted}
                  />
                  <Text style={styles.hintText}>
                    Demo: username <Text style={styles.hintBold}>emilys</Text>{' '}
                    password <Text style={styles.hintBold}>emilyspass</Text>
                  </Text>
                </View>
              </>
            ) : (
              <>
                <CustomInput
                  label="Nama Lengkap"
                  placeholder="Masukkan nama lengkap"
                  value={regName}
                  onChangeText={(text) => {
                    setRegName(text);
                    if (errors.regName)
                      setErrors((e) => ({ ...e, regName: null }));
                  }}
                  icon="person-outline"
                  error={errors.regName}
                  autoCapitalize="words"
                />

                <CustomInput
                  label="Email"
                  placeholder="contoh@email.com"
                  value={regEmail}
                  onChangeText={(text) => {
                    setRegEmail(text);
                    if (errors.regEmail)
                      setErrors((e) => ({ ...e, regEmail: null }));
                  }}
                  icon="mail-outline"
                  error={errors.regEmail}
                  keyboardType="email-address"
                />

                <CustomInput
                  label="Password"
                  placeholder="Minimal 6 karakter"
                  value={regPassword}
                  onChangeText={(text) => {
                    setRegPassword(text);
                    if (errors.regPassword)
                      setErrors((e) => ({ ...e, regPassword: null }));
                  }}
                  icon="lock-closed-outline"
                  error={errors.regPassword}
                  secureTextEntry
                />

                <CustomInput
                  label="Konfirmasi Password"
                  placeholder="Ulangi password"
                  value={regConfirmPassword}
                  onChangeText={(text) => {
                    setRegConfirmPassword(text);
                    if (errors.regConfirmPassword)
                      setErrors((e) => ({ ...e, regConfirmPassword: null }));
                  }}
                  icon="shield-checkmark-outline"
                  error={errors.regConfirmPassword}
                  secureTextEntry
                />

                <CustomButton
                  title="Daftar Akun"
                  onPress={handleRegister}
                  loading={loading}
                  icon="person-add-outline"
                  style={styles.submitButton}
                />
              </>
            )}
          </View>

          {/* Footer */}
          <Text style={styles.footer}>
            UIR © 2026 — UAS Pemrograman Mobile
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: 60,
    paddingBottom: Spacing.xxxl,
  },

  // Header
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxxl,
  },
  logoContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.primaryGlow,
  },
  appName: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    letterSpacing: 0.3,
  },

  // Tabs
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: 4,
    marginBottom: Spacing.xxl,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semibold,
    color: Colors.textMuted,
  },
  activeTabText: {
    color: Colors.textInverse,
  },

  // Form
  formCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xxl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  submitButton: {
    marginTop: Spacing.sm,
  },

  // Hint
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  hintText: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginLeft: Spacing.xs,
  },
  hintBold: {
    color: Colors.primary,
    fontWeight: FontWeight.bold,
  },

  // Footer
  footer: {
    textAlign: 'center',
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xxxl,
    letterSpacing: 0.3,
  },
});
