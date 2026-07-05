import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IngredientRow } from '@/components/ingredient-row';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFridge } from '@/contexts/fridge-context';
import { daysUntil } from '@/lib/date-utils';

export default function FridgeScreen() {
  const { ingredients, removeIngredient } = useFridge();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const sorted = useMemo(
    () => [...ingredients].sort((a, b) => daysUntil(a.expiryDate) - daysUntil(b.expiryDate)),
    [ingredients]
  );

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="title">Mon Frigo</ThemedText>
          <ThemedText style={styles.subtitle}>
            {ingredients.length} ingrédient{ingredients.length > 1 ? 's' : ''}
          </ThemedText>
        </View>

        <FlatList
          data={sorted}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <IngredientRow ingredient={item} onDelete={removeIngredient} />}
          ListEmptyComponent={
            <ThemedText style={styles.empty}>
              Votre frigo est vide. Ajoutez votre premier ingrédient !
            </ThemedText>
          }
        />

        <Pressable
          style={[styles.fab, { backgroundColor: theme.primary }]}
          accessibilityLabel="Ajouter un ingrédient"
          onPress={() => router.push('/add-ingredient')}>
          <Ionicons name="add" size={28} color={theme.onPrimary} />
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 4,
  },
  subtitle: {
    opacity: 0.6,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100,
    flexGrow: 1,
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    opacity: 0.6,
    paddingHorizontal: 20,
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
});
