import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { Colors, FontSize, FontWeight, Spacing } from '../theme/colors';

/**
 * LoadingIndicator — Loading overlay reusable
 *
 * @param {string} message - Pesan di bawah spinner
 * @param {boolean} fullScreen - Cover seluruh layar
 */
export default function LoadingIndicator({
  message = 'Memuat...',
  fullScreen = true,
}) {
  if (fullScreen) {
    return (
      <View style={styles.fullScreen}>
        <View style={styles.spinnerContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.inline}>
      <ActivityIndicator size="small" color={Colors.primary} />
      <Text style={styles.inlineMessage}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinnerContainer: {
    alignItems: 'center',
    padding: Spacing.xxxl,
  },
  message: {
    marginTop: Spacing.lg,
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  inline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl,
  },
  inlineMessage: {
    marginLeft: Spacing.md,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
});
