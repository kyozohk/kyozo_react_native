import { ExpoConfig, ConfigContext } from 'expo/config';

const API_BASE = process.env.API_BASE_URL || 'https://kyozoo-website-ivory.vercel.app';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Kyozo',
  slug: 'kyozoo_app',
  scheme: 'kyozoo',
  version: '1.0.0', // bump this for each App Store / Play Store release
  runtimeVersion: {
    policy: 'appVersion',
  },
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#ffffff',
  },
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'ai.spheres.kyozoo',
    buildNumber: '6', // increment as string when you release new iOS builds
    usesAppleSignIn: true,
    config: {
      googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
    },
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        'Kyozo uses your location to show nearby vets, groomers, and pet shops.',
    },
  },
  android: {    
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    package: 'ai.spheres.kyozoo',
    versionCode: 2, // increment integer when you release new Android builds
    config: {
      googleMaps: {
        apiKey: process.env.GOOGLE_MAPS_API_KEY,
      },
    },
    permissions: ['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION'],
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-web-browser',
    'expo-font',
    'expo-apple-authentication',
    [
      'expo-image-picker',
      {
        photosPermission: 'Kyozo needs access to your photos to add pet pictures.',
        cameraPermission: 'Kyozo needs access to your camera to take pet photos.',
      },
    ],
    [
      'expo-location',
      {
        locationWhenInUsePermission:
          'Kyozo uses your location to show nearby vets, groomers, and pet shops.',
      },
    ],
    [
      'expo-notifications',
      {
        icon: './assets/icon.png',
        color: '#E9DFD0',
      },
    ],
  ],
  extra: {
    firebaseApiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    firebaseAuthDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    firebaseDatabaseUrl: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
    firebaseProjectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    firebaseStorageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    firebaseMessagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    firebaseAppId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    firebaseMeasurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
    googleIosClientId: process.env.GOOGLE_IOS_CLIENT_ID,
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,
    apiBaseUrl: API_BASE,
    privacyPolicyUrl: `${API_BASE}/kyozoo/privacy`,
    termsUrl: `${API_BASE}/kyozoo/terms`,
    supportUrl: `${API_BASE}/kyozoo/support`,
    eas: {
      projectId: 'cb0158a3-77f3-4d35-ad5d-a9d8afca322e',
    },
  },
});
