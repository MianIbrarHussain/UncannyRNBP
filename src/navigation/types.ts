import type { NavigatorScreenParams } from '@react-navigation/native';

/**
 * Auth stack (placeholder for login/signup).
 */
export type AuthStackParamList = {
  Login: undefined;
};

/**
 * Main app stack after auth.
 */
export type MainStackParamList = {
  Home: undefined;
  // Add more screens as needed.
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
