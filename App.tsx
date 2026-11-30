import React, { useState } from 'react';
import { ActivityIndicator, StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useApp } from './src/store/AppStore';
import { AppNavigator } from './src/navigation/AppNavigator';
import { OnboardingScreen, SplashScreen } from './src/screens/Welcome';
import { MotionProvider } from './src/components/Motion';
import { colors, styles } from './src/theme';
function AppContent() {
  const [finished, setFinished] = useState(false);
  const { state, ready, error } = useApp();
  if (!finished) {
    return <SplashScreen onFinish={() => setFinished(true)} />;
  }
  if (!ready || error) {
    return (
      <View
        style={[
          styles.page,
          { alignItems: 'center', justifyContent: 'center', padding: 24 },
        ]}
      >
        {error ? (
          <Text style={styles.muted}>{error}</Text>
        ) : (
          <ActivityIndicator color={colors.accent} />
        )}
      </View>
    );
  }
  return state.onboarded ? <AppNavigator /> : <OnboardingScreen />;
}
export default function App() {
  return (
    <SafeAreaProvider style={styles.page}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <MotionProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </MotionProvider>
    </SafeAreaProvider>
  );
}
