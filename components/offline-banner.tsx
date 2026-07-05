import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useOnlineStatus } from '@/hooks/use-online-status';

export function OfflineBanner() {
  const isOnline = useOnlineStatus();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  if (isOnline) {
    return null;
  }

  return (
    <View
      pointerEvents="none"
      style={[styles.banner, { backgroundColor: theme.danger, paddingTop: insets.top + 8 }]}>
      <Ionicons name="cloud-offline-outline" size={16} color="#fff" />
      <ThemedText style={styles.text}>Vous êtes hors ligne</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingBottom: 5,
    zIndex: 999,
  },
  text: {
    color: '#fff',
    fontWeight: '400',
    fontSize: 10,
  },
});
