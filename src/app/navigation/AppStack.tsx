import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { HomeScreen } from '@/features/movies/screens/HomeScreen';
import { MovieDetailsScreen } from '@/features/movies/screens/MovieDetailsScreen';
import { SettingsHeaderButton } from '@/features/settings/components/SettingsHeaderButton';
import { SettingsScreen } from '@/features/settings/screens/SettingsScreen';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppStack() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: t('home.title'), headerRight: SettingsHeaderButton }}
      />
      <Stack.Screen
        name="MovieDetails"
        component={MovieDetailsScreen}
        options={{ title: t('details.title') }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t('settings.title') }}
      />
    </Stack.Navigator>
  );
}
