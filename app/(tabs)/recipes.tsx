import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { RecipeSwipeDeck, type SwipeDirection } from '@/components/recipe-swipe-deck';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useFavorites } from '@/contexts/favorites-context';
import { useFridge } from '@/contexts/fridge-context';
import { usePreferences } from '@/contexts/preferences-context';
import { RECIPES } from '@/data/recipes';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useShake } from '@/hooks/use-shake';
import { getDietaryConflicts } from '@/lib/dietary-conflicts';
import { matchRecipeToFridge } from '@/lib/recipe-match';
import type { Recipe } from '@/types/recipe';

function shuffle(recipes: Recipe[]): Recipe[] {
  const shuffled = [...recipes];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function RecipesScreen() {
  const { ingredients } = useFridge();
  const { addLike } = useFavorites();
  const { diet, allergies } = usePreferences();
  const [remaining, setRemaining] = useState<Recipe[]>(RECIPES);
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  function getMatch(recipe: Recipe) {
    return matchRecipeToFridge(recipe, ingredients);
  }

  function getConflicts(recipe: Recipe) {
    return getDietaryConflicts(recipe, diet, allergies);
  }

  function handleSwipe(id: string, direction: SwipeDirection) {
    if (direction === 'right') {
      addLike(id);
    }
    setRemaining((prev) => prev.filter((recipe) => recipe.id !== id));
  }

  function handleTap(id: string) {
    router.push({ pathname: '/recipe/[id]', params: { id } });
  }

  function handleReset() {
    if (process.env.EXPO_OS === 'ios') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    setRemaining(shuffle(RECIPES));
  }

  useShake(handleReset, remaining.length === 0);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="title">Recettes</ThemedText>
          <ThemedText style={styles.subtitle}>
            Swipez pour découvrir vos prochaines recettes
          </ThemedText>
        </View>

        <View style={styles.deckArea}>
          {remaining.length > 0 ? (
            <RecipeSwipeDeck
              recipes={remaining}
              getMatch={getMatch}
              getConflicts={getConflicts}
              onSwipe={handleSwipe}
              onTap={handleTap}
            />
          ) : (
            <View style={styles.empty}>
              <Ionicons name="phone-portrait-outline" size={40} color={theme.icon} />
              <ThemedText style={styles.emptyText}>Vous avez vu toutes les recettes !</ThemedText>
              <ThemedText style={styles.emptyHint}>
                Secouez votre téléphone pour en mélanger de nouvelles
              </ThemedText>
              <Pressable
                style={[styles.resetButton, { backgroundColor: theme.primary }]}
                onPress={handleReset}>
                <ThemedText style={[styles.resetText, { color: theme.onPrimary }]}>
                  Recommencer
                </ThemedText>
              </Pressable>
            </View>
          )}
        </View>

        {remaining.length > 0 && (
          <View style={styles.actions}>
            <Pressable
              style={[styles.actionButton, { backgroundColor: theme.surface }]}
              accessibilityLabel="Passer cette recette"
              onPress={() => handleSwipe(remaining[0].id, 'left')}>
              <Ionicons name="close" size={28} color={theme.danger} />
            </Pressable>
            <Pressable
              style={[styles.actionButton, { backgroundColor: theme.surface }]}
              accessibilityLabel="Garder cette recette"
              onPress={() => handleSwipe(remaining[0].id, 'right')}>
              <Ionicons name="heart" size={26} color={theme.success} />
            </Pressable>
          </View>
        )}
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
    gap: 4,
    marginBottom: 12,
  },
  subtitle: {
    opacity: 0.6,
  },
  deckArea: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  emptyText: {
    opacity: 0.7,
  },
  emptyHint: {
    opacity: 0.5,
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 30,
  },
  resetButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  resetText: {
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    paddingBottom: 20,
  },
  actionButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
});
