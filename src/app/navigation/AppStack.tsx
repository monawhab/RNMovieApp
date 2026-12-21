import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { FavoritesHeaderButton, FavoritesScreen } from '@/features/favorites';
import { HomeScreen } from '@/features/movies/screens/HomeScreen';
import { MovieDetailsScreen } from '@/features/movies/screens/MovieDetailsScreen';
import { SettingsHeaderButton } from '@/features/settings/components/SettingsHeaderButton';
import { SettingsScreen } from '@/features/settings/screens/SettingsScreen';
import type { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

/** Home header actions: ♥ Favorites, then Settings. Defined outside AppStack so React keeps it stable. */
function HomeHeaderRight() {
  return (
    <View style={styles.headerRight}>
      <FavoritesHeaderButton />
      <SettingsHeaderButton />
    </View>
  );
}

export function AppStack() {
  const { t } = useTranslation();

  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: t('home.title'), headerRight: HomeHeaderRight }}
      />
      <Stack.Screen
        name="MovieDetails"
        component={MovieDetailsScreen}
        options={{ title: t('details.title') }}
      />
      <Stack.Screen
        name="Favorites"
        component={FavoritesScreen}
        options={{ title: t('favorites.title') }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: t('settings.title') }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  headerRight: { flexDirection: 'row', alignItems: 'center' },
});
