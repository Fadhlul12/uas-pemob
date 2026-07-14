import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';
import { Colors, BorderRadius, FontSize, FontWeight, Spacing } from '../theme/colors';

import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * ProfileScreen — Profil user & logout
 */
export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { cartCount, wishlistItems, transactionCount } = useCart();

  const handleLogout = () => {
    Alert.alert('Logout', 'Yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: logout },
    ]);
  };

  const fullName = user
    ? (user.Name || `${user.firstName || ''} ${user.lastName || ''}`).trim()
    : 'Pengguna';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            {user?.image ? (
              <Image source={{ uri: user.image }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={40} color={Colors.primary} />
              </View>
            )}
            <View style={styles.onlineDot} />
          </View>

          <Text style={styles.name}>{fullName}</Text>
          <Text style={styles.username}>@{user?.username || 'user'}</Text>
          <Text style={styles.email}>{user?.email || '-'}</Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{cartCount}</Text>
            <Text style={styles.statLabel}>Keranjang</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{wishlistItems.length}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{transactionCount}</Text>
            <Text style={styles.statLabel}>Transaksi</Text>
          </View>
        </View>

        {/* Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Informasi Mahasiswa</Text>

          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <Ionicons
                name="school-outline"
                size={20}
                color={Colors.primary}
              />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Universitas</Text>
                <Text style={styles.infoValue}>Universitas Islam Riau</Text>
              </View>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoRow}>
              <Ionicons
                name="book-outline"
                size={20}
                color={Colors.primary}
              />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Program Studi</Text>
                <Text style={styles.infoValue}>Teknik Informatika</Text>
              </View>
            </View>

            <View style={styles.infoDivider} />

            <View style={styles.infoRow}>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={Colors.primary}
              />
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>Angkatan</Text>
                <Text style={styles.infoValue}>2023</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Menu Options */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pengaturan</Text>

          <View style={styles.menuCard}>
            <MenuItem
              icon="notifications-outline"
              label="Notifikasi"
              onPress={() => Alert.alert('Info', 'Fitur dalam pengembangan')}
            />
            <View style={styles.infoDivider} />
            <MenuItem
              icon="help-circle-outline"
              label="Bantuan"
              onPress={() => Alert.alert('Info', 'Fitur dalam pengembangan')}
            />
            <View style={styles.infoDivider} />
            <MenuItem
              icon="information-circle-outline"
              label="Tentang Aplikasi"
              onPress={() =>
                Alert.alert(
                  'KampusMarket v1.0',
                  'Marketplace Barang Bekas Mahasiswa\n\nUAS Pemrograman Mobile\nUniversitas Islam Riau\n© 2026'
                )
              }
            />
          </View>
        </View>

        {/* Logout */}
        <View style={styles.logoutContainer}>
          <CustomButton
            title="Logout"
            onPress={handleLogout}
            variant="danger"
            icon="log-out-outline"
            style={styles.logoutBtn}
          />
        </View>

        {/* Footer */}
        <Text style={styles.footer}>KampusMarket v1.0 • UAS Pemrograman Mobile</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * MenuItem — row menu item
 */
function MenuItem({ icon, label, onPress }) {
  return (
    <CustomButton
      title={label}
      onPress={onPress}
      variant="text"
      icon={icon}
      fullWidth
      style={styles.menuItem}
      textStyle={styles.menuItemText}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingBottom: Spacing.xxxl,
  },

  // Header
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },

  // Profile Card
  profileCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: Colors.primaryGlow,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  onlineDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.success,
    position: 'absolute',
    bottom: 2,
    right: 2,
    borderWidth: 3,
    borderColor: Colors.surface,
  },
  name: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  username: {
    fontSize: FontSize.md,
    color: Colors.primary,
    fontWeight: FontWeight.medium,
    marginTop: 2,
  },
  email: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: Spacing.xl,
    marginTop: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },

  // Section
  section: {
    marginTop: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },

  // Info Card
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  infoText: {
    marginLeft: Spacing.md,
  },
  infoLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  infoValue: {
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.medium,
    marginTop: 2,
  },
  infoDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },

  // Menu
  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuItem: {
    justifyContent: 'flex-start',
    paddingVertical: Spacing.md,
  },
  menuItemText: {
    color: Colors.text,
    fontWeight: FontWeight.medium,
  },

  // Logout
  logoutContainer: {
    paddingHorizontal: Spacing.xl,
    marginTop: Spacing.xxl,
  },
  logoutBtn: {
    // style khusus tombol (jika ada)
  },

  // Footer
  footer: {
    textAlign: 'center',
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: Spacing.xxl,
  },
});
