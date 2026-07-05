import Ionicons from '@expo/vector-icons/Ionicons';
import { Alert, Pressable, StyleSheet, View } from 'react-native';

import { ExpiryBadge } from '@/components/expiry-badge';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Ingredient } from '@/types/ingredient';

export function IngredientRow({
  ingredient,
  onDelete,
}: {
  ingredient: Ingredient;
  onDelete: (id: string) => void;
}) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  function confirmDelete() {
    Alert.alert('Supprimer', `Supprimer ${ingredient.name} du frigo ?`, [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Supprimer', style: 'destructive', onPress: () => onDelete(ingredient.id) },
    ]);
  }

  return (
    <View style={[styles.row, { backgroundColor: theme.surface }]}>
      <View style={styles.info}>
        <ThemedText type="defaultSemiBold">{ingredient.name}</ThemedText>
        <ThemedText style={styles.quantity}>
          {ingredient.quantity} {ingredient.unit}
        </ThemedText>
        <ExpiryBadge expiryDate={ingredient.expiryDate} />
      </View>
      <Pressable
        accessibilityLabel={`Supprimer ${ingredient.name}`}
        hitSlop={8}
        onPress={confirmDelete}
        style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={20} color={theme.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  info: {
    gap: 6,
    flex: 1,
  },
  quantity: {
    fontSize: 14,
    opacity: 0.7,
  },
  deleteButton: {
    padding: 8,
  },
});
