import React from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, spacing } from '@/shared/theme';

type Props = {
  children: React.ReactNode;
  /** Wrap content in a ScrollView (forms, long details pages). */
  scrollable?: boolean;
  /** Which sides respect the notch / home indicator. Screens under a header usually drop 'top'. */
  edges?: Edge[];
  /** Add the default horizontal padding. */
  padded?: boolean;
  contentStyle?: ViewStyle;
};

/** Base wrapper for every screen: background color + safe areas (notches, nav bars). */
export function Screen({
  children,
  scrollable = false,
  edges = ['top', 'bottom', 'left', 'right'],
  padded = true,
  contentStyle,
}: Props) {
  const inner = [padded && styles.padded, contentStyle];

  return (
    <SafeAreaView style={styles.root} edges={edges}>
      {scrollable ? (
        <ScrollView
          contentContainerStyle={[styles.scrollContent, inner]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, inner]}>{children}</View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  padded: { paddingHorizontal: spacing.md },
});
