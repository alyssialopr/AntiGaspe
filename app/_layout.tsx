import NetInfo from '@react-native-community/netinfo';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

import { OfflineBanner } from '@/components/offline-banner';
import { ThemedView } from '@/components/themed-view';
import { AuthProvider, useAuth } from '@/contexts/auth-context';
import { ColorSchemeProvider } from '@/contexts/color-scheme-context';
import { FavoritesProvider } from '@/contexts/favorites-context';
import { FridgeProvider } from '@/contexts/fridge-context';
import { PreferencesProvider } from '@/contexts/preferences-context';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { onlineManager } from '@/lib/online-manager';

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootNavigator() {
  const { session, initializing } = useAuth();

  if (initializing) {
    return <ThemedView style={{ flex: 1 }} />;
  }

  return (
    <Stack>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="add-ingredient"
          options={{ presentation: 'modal', title: 'Ajouter un ingrédient' }}
        />
        <Stack.Screen name="recipe/[id]" options={{ title: 'Recette' }} />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

function AppNavigation() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <RootNavigator />
      <OfflineBanner />
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  useEffect(() => {
    return NetInfo.addEventListener((state) => {
      onlineManager.setOnline(Boolean(state.isConnected && state.isInternetReachable !== false));
    });
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ColorSchemeProvider>
        <AuthProvider>
          <FridgeProvider>
            <FavoritesProvider>
              <PreferencesProvider>
                <AppNavigation />
              </PreferencesProvider>
            </FavoritesProvider>
          </FridgeProvider>
        </AuthProvider>
      </ColorSchemeProvider>
    </GestureHandlerRootView>
  );
}
