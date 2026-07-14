import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, FontSize, FontWeight, Spacing } from '../theme/colors';

/**
 * CustomButton — Tombol reusable dengan variants
 *
 * @param {string} title - Label tombol
 * @param {function} onPress - Handler
 * @param {'primary'|'outline'|'text'|'danger'} variant - Style variant
 * @param {boolean} loading - Tampilkan spinner
 * @param {boolean} disabled
 * @param {string} icon - Ionicons name (optional)
 * @param {object} style - Style tambahan
 * @param {object} textStyle - Style tambahan untuk text
 * @param {boolean} fullWidth - Ambil full width
 */
export default function CustomButton({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
  fullWidth = true,
}) {
  const isDisabled = disabled || loading;

  const getButtonStyle = () => {
    switch (variant) {
      case 'outline':
        return [styles.button, styles.outlineButton, isDisabled && styles.disabledOutline];
      case 'text':
        return [styles.button, styles.textButton];
      case 'danger':
        return [styles.button, styles.dangerButton, isDisabled && styles.disabled];
      default:
        return [styles.button, styles.primaryButton, isDisabled && styles.disabled];
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'outline':
        return [styles.buttonText, styles.outlineText, isDisabled && styles.disabledText];
      case 'text':
        return [styles.buttonText, styles.textBtnText];
      case 'danger':
        return [styles.buttonText, styles.dangerText];
      default:
        return [styles.buttonText, styles.primaryText];
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case 'outline':
        return isDisabled ? Colors.textMuted : Colors.primary;
      case 'text':
        return Colors.primary;
      case 'danger':
        return Colors.white;
      default:
        return Colors.textInverse;
    }
  };

  return (
    <TouchableOpacity
      style={[...getButtonStyle(), fullWidth && styles.fullWidth, style]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? Colors.textInverse : Colors.primary}
          size="small"
        />
      ) : (
        <View style={styles.content}>
          {icon && (
            <Ionicons
              name={icon}
              size={20}
              color={getIconColor()}
              style={styles.icon}
            />
          )}
          <Text style={[...getTextStyle(), textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: Spacing.md + 2,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
  },
  fullWidth: {
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: Spacing.sm,
  },

  // Primary
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  primaryText: {
    color: Colors.textInverse,
    fontWeight: FontWeight.bold,
  },

  // Outline
  outlineButton: {
    backgroundColor: Colors.transparent,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  outlineText: {
    color: Colors.primary,
    fontWeight: FontWeight.semibold,
  },

  // Text
  textButton: {
    backgroundColor: Colors.transparent,
    paddingVertical: Spacing.sm,
    minHeight: 36,
  },
  textBtnText: {
    color: Colors.primary,
    fontWeight: FontWeight.semibold,
  },

  // Danger
  dangerButton: {
    backgroundColor: Colors.error,
  },
  dangerText: {
    color: Colors.white,
    fontWeight: FontWeight.bold,
  },

  // States
  disabled: {
    opacity: 0.5,
  },
  disabledOutline: {
    borderColor: Colors.textMuted,
    opacity: 0.5,
  },
  disabledText: {
    color: Colors.textMuted,
  },

  // Text base
  buttonText: {
    fontSize: FontSize.md,
    letterSpacing: 0.3,
  },
});
