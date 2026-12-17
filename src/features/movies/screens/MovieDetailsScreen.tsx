import React from 'react';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { AppText, Screen } from '@/shared/components';

// Placeholder: the real details screen comes in step 7.
export function MovieDetailsScreen({ route }: AppScreenProps<'MovieDetails'>) {
  const { t } = useTranslation();

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <AppText>
        {t('details.placeholder', { id: route.params.movieId })}
      </AppText>
    </Screen>
  );
}
