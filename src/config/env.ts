/**
 * Environment config. Uses react-native-config in app; falls back for tests/JS engine.
 */
declare const __ENV_API_BASE_URL__: string | undefined;

function getApiBaseUrl(): string {
  try {
    const Config = require('react-native-config').default;
    if (Config?.API_BASE_URL) return Config.API_BASE_URL;
  } catch {
    // react-native-config not linked or not available
  }
  if (typeof __ENV_API_BASE_URL__ !== 'undefined') return __ENV_API_BASE_URL__;
  return 'https://api.example.com';
}

export const env = {
  get API_BASE_URL() {
    return getApiBaseUrl();
  },
  isDev: __DEV__,
};
