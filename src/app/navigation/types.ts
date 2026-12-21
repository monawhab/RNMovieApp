import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/** Screens shown when logged out. */
export type AuthStackParamList = {
  Login: undefined;
};

/** Screens shown when logged in. The params type says what each screen needs. */
export type AppStackParamList = {
  Home: undefined;
  MovieDetails: { movieId: number };
  Settings: undefined;
  Favorites: undefined;
};

export type AppScreenProps<T extends keyof AppStackParamList> =
  NativeStackScreenProps<AppStackParamList, T>;
export type AuthScreenProps<T extends keyof AuthStackParamList> =
  NativeStackScreenProps<AuthStackParamList, T>;

// Lets useNavigation() know our routes without passing generics everywhere.
declare global {
  namespace ReactNavigation {
    interface RootParamList extends AppStackParamList {}
  }
}
