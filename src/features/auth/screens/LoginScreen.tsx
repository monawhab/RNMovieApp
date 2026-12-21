import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import {
  AppText,
  Button,
  Screen,
  TextField,
  type TextFieldRef,
} from '@/shared/components';
import { spacing } from '@/shared/theme';
import { AuthError } from '../services/authService';
import { useAuthStore } from '../store/useAuthStore';
import { loginSchema, type LoginFormValues } from '../validation/loginSchema';

export function LoginScreen() {
  const { t } = useTranslation();
  const login = useAuthStore(state => state.login);
  const passwordRef = useRef<TextFieldRef>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched', // validate a field when the user leaves it, then on every change
  });

  const onSubmit = handleSubmit(async values => {
    setSubmitError(null);
    try {
      await login(values);
      // No navigate() here: the navigator swaps to the app screens when status becomes 'signedIn'.
    } catch (error) {
      setSubmitError(
        error instanceof AuthError ? error.code : 'auth.errors.unknown',
      );
    }
  });

  // Schema messages are translation keys; translate them here.
  const errorText = (key?: string) => (key ? t(key as never) : undefined);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Screen scrollable contentStyle={styles.content}>
        <View style={styles.header}>
          <AppText variant="title">{t('common.appName')}</AppText>
          <AppText color="textMuted">{t('auth.subtitle')}</AppText>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                label={t('auth.email')}
                placeholder={t('auth.emailPlaceholder')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errorText(errors.email?.message)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                textContentType="emailAddress"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current?.focus()}
                submitBehavior="submit"
              />
            )}
          />
          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextField
                ref={passwordRef}
                label={t('auth.password')}
                placeholder={t('auth.passwordPlaceholder')}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errorText(errors.password?.message)}
                passwordToggle={{
                  show: t('auth.showPassword'),
                  hide: t('auth.hidePassword'),
                }}
                autoCapitalize="none"
                autoComplete="password"
                textContentType="password"
                returnKeyType="done"
                onSubmitEditing={() => onSubmit()}
              />
            )}
          />

          {!!submitError && (
            <AppText color="error" accessibilityLiveRegion="polite">
              {t(submitError as never)}
            </AppText>
          )}

          <Button
            title={t('auth.login')}
            onPress={() => onSubmit()}
            loading={isSubmitting}
            testID="login-submit"
          />
          <AppText variant="caption" color="textMuted" align="center">
            {t('auth.mockHint')}
          </AppText>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    justifyContent: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.xl,
  },
  header: { gap: spacing.xs },
  form: { gap: spacing.md },
});
