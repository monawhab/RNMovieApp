import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/features/auth';
import { AppText, Button, Screen } from '@/shared/components';
import {
  changeLanguage,
  getCurrentLanguage,
  LANGUAGES,
  needsRestartFor,
  type LanguageCode,
} from '@/shared/i18n';
import { spacing } from '@/shared/theme';
import { LanguageOption } from '../components/LanguageOption';

const languageCodes = Object.keys(LANGUAGES) as LanguageCode[];

export function SettingsScreen() {
  const { t } = useTranslation();
  const current = getCurrentLanguage();
  const user = useAuthStore(state => state.user);
  const logout = useAuthStore(state => state.logout);

  const onLogout = () => {
    Alert.alert(t('settings.logoutTitle'), t('settings.logoutMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.logout'),
        style: 'destructive',
        onPress: () => logout(),
      },
    ]);
  };

  const onSelect = (language: LanguageCode) => {
    if (language === current) {
      return;
    }
    if (!needsRestartFor(language)) {
      changeLanguage(language);
      return;
    }
    // Direction flips (LTR <-> RTL): warn first, because the app will restart.
    Alert.alert(t('settings.restartTitle'), t('settings.restartMessage'), [
      { text: t('common.cancel'), style: 'cancel' },
      {
        text: t('settings.restartConfirm'),
        onPress: () => changeLanguage(language),
      },
    ]);
  };

  return (
    <Screen edges={['bottom', 'left', 'right']} scrollable>
      <View style={styles.section}>
        <AppText variant="subheading" color="textMuted">
          {t('settings.language')}
        </AppText>
        {languageCodes.map(code => (
          <LanguageOption
            key={code}
            label={LANGUAGES[code].label}
            selected={code === current}
            onPress={() => onSelect(code)}
          />
        ))}
      </View>

      <View style={styles.section}>
        <AppText variant="subheading" color="textMuted">
          {t('settings.account')}
        </AppText>
        {!!user && <AppText>{user.email}</AppText>}
        <Button
          title={t('settings.logout')}
          variant="secondary"
          onPress={onLogout}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, paddingTop: spacing.md },
});
