const appEnv =
  process.env.EXPO_PUBLIC_APP_ENV === 'production' ? 'production' : 'development';

const apiBaseUrl = (
  process.env.EXPO_PUBLIC_API_BASE_URL ?? 'https://dawan.org/public/training'
).replace(/\/+$/, '');

const devisEmail =
  process.env.EXPO_PUBLIC_QUOTE_RECIPIENT_EMAIL ?? '';

const rawTimeout = Number(process.env.EXPO_PUBLIC_HTTP_TIMEOUT_MS ?? 10000);
const httpTimeoutMs =
  Number.isFinite(rawTimeout) && rawTimeout > 0 ? rawTimeout : 10000;

export const env = Object.freeze({
  appEnv,
  isDev: appEnv === 'development',
  apiBaseUrl,
  devisEmail,
  httpTimeoutMs,
});