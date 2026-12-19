import React, { useState } from 'react';
import {
  I18nManager,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';
import { colors, radius, spacing, typography } from '@/shared/theme';
import { AppText } from './AppText';

export type TextFieldRef = React.ComponentRef<typeof TextInput>;

type Props = Omit<TextInputProps, 'style' | 'ref'> & {
  /** React 19: refs are normal props, no forwardRef needed. */
  ref?: React.Ref<TextFieldRef>;
  label: string;
  error?: string;
  /** Adds a show/hide button for passwords. Pass the two button labels (translated). */
  passwordToggle?: { show: string; hide: string };
};

/**
 * Labelled text input with an error message and optional password toggle.
 * TextInput doesn't follow RTL by itself, so we set its alignment explicitly.
 */
export function TextField({
  ref,
  label,
  error,
  passwordToggle,
  secureTextEntry,
  ...inputProps
}: Props) {
  const [hidden, setHidden] = useState(true);
  const isSecure = passwordToggle ? hidden : secureTextEntry;

  return (
    <View style={styles.container}>
      <AppText variant="caption" color="textMuted">
        {label}
      </AppText>
      <View style={[styles.inputRow, !!error && styles.inputRowError]}>
        <TextInput
          ref={ref}
          style={styles.input}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.primary}
          secureTextEntry={isSecure}
          accessibilityLabel={label}
          {...inputProps}
        />
        {passwordToggle && (
          <Pressable
            onPress={() => setHidden(h => !h)}
            accessibilityRole="button"
            hitSlop={spacing.sm}
            style={styles.toggle}
          >
            <AppText variant="caption" color="primary">
              {hidden ? passwordToggle.show : passwordToggle.hide}
            </AppText>
          </Pressable>
        )}
      </View>
      {!!error && (
        <AppText
          variant="caption"
          color="error"
          accessibilityLiveRegion="polite"
        >
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  inputRowError: { borderColor: colors.error },
  input: {
    flex: 1,
    minHeight: 48,
    color: colors.text,
    fontSize: typography.body.fontSize,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
  toggle: { paddingStart: spacing.sm },
});
