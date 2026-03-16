
export default {
  expo: {
    name: 'AI Expense Tracker',
    slug: 'ai-expense-tracker',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff',
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#FFFFFF',
      },
    },
    web: {
      favicon: './assets/favicon.png',
    },
    extra: {
      API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000',
    },
    plugins: [
      ["expo-build-properties", { "ios": { "useFrameworks": "static" } }]
    ]
  },
};
