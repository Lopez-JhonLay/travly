import * as Sentry from '@sentry/react-native';
import { Stack } from 'expo-router';
import '../global.css';

Sentry.init({
  dsn: process.env.EXPO_PUBLIC_SENTRY_DSN,
  // Set tracesSampleRate to 1.0 to capture 100% of transactions for performance monitoring.
  // We recommend adjusting this value in production.
  tracesSampleRate: 1.0,
});

function RootLayout() {
  return <Stack />;
}

export default Sentry.wrap(RootLayout);
