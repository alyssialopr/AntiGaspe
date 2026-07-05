import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { daysUntil, getExpiryStatus } from '@/lib/date-utils';

function getLabel(iso: string): string {
  const days = daysUntil(iso);
  if (days < 0) return `Périmé depuis ${Math.abs(days)} j`;
  if (days === 0) return "Périme aujourd'hui";
  if (days === 1) return 'Périme demain';
  return `Périme dans ${days} j`;
}

export function ExpiryBadge({ expiryDate }: { expiryDate: string }) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const status = getExpiryStatus(expiryDate);

  const statusColors = {
    expired: { background: theme.dangerSurface, text: theme.danger },
    urgent: { background: theme.dangerSurface, text: theme.danger },
    soon: { background: theme.warningSurface, text: theme.warning },
    ok: { background: theme.successSurface, text: theme.success },
  } as const;

  const colors = statusColors[status];

  return (
    <View style={[styles.badge, { backgroundColor: colors.background }]}>
      <ThemedText style={[styles.text, { color: colors.text }]}>{getLabel(expiryDate)}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
});
