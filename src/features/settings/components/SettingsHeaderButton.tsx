import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/components';

/** Header shortcut to the Settings screen. Defined outside screens so React keeps it stable. */
export function SettingsHeaderButton() {
  const navigation = useNavigation();
  const { t } = useTranslation();

  return (
    <Button
      title={t('settings.title')}
      variant="ghost"
      onPress={() => navigation.navigate('Settings')}
    />
  );
}
