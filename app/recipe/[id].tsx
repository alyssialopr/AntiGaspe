import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useFavorites } from '@/contexts/favorites-context';
import { useFridge } from '@/contexts/fridge-context';
import { usePreferences } from '@/contexts/preferences-context';
import { RECIPES } from '@/data/recipes';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { getDietaryConflicts } from '@/lib/dietary-conflicts';
import { matchRecipeToFridge } from '@/lib/recipe-match';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { ingredients } = useFridge();
  const { diet, allergies } = usePreferences();
  const { isLiked, addLike, removeLike } = useFavorites();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const recipe = useMemo(() => RECIPES.find((r) => r.id === id), [id]);

  if (!recipe) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>Recette introuvable.</ThemedText>
      </ThemedView>
    );
  }

  const match = matchRecipeToFridge(recipe, ingredients);
  const conflicts = getDietaryConflicts(recipe, diet, allergies);
  const liked = isLiked(recipe.id);

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: recipe.image }} style={styles.image} contentFit="cover" />

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <ThemedText type="title" style={styles.titleText}>
              {recipe.title}
            </ThemedText>
            <Pressable
              accessibilityLabel={liked ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              hitSlop={8}
              onPress={() => (liked ? removeLike(recipe.id) : addLike(recipe.id))}
              style={[styles.likeButton, { backgroundColor: theme.surface }]}>
              <Ionicons
                name={liked ? 'heart' : 'heart-outline'}
                size={22}
                color={liked ? theme.danger : theme.icon}
              />
            </Pressable>
          </View>

          <View style={styles.meta}>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={18} color={theme.icon} />
              <ThemedText style={styles.metaText}>{recipe.time} min</ThemedText>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="people-outline" size={18} color={theme.icon} />
              <ThemedText style={styles.metaText}>{recipe.servings} personnes</ThemedText>
            </View>
          </View>

          {match.hasPerishableSoon && (
            <View style={styles.perishableBanner}>
              <Ionicons name="leaf" size={16} color="#fff" />
              <ThemedText style={styles.perishableBannerText}>
                Utilise des ingrédients à consommer rapidement
              </ThemedText>
            </View>
          )}

          {conflicts.length > 0 && (
            <View style={styles.conflictBanner}>
              <Ionicons name="warning" size={16} color="#fff" />
              <ThemedText style={styles.perishableBannerText}>
                Attention : {conflicts.join(', ')}
              </ThemedText>
            </View>
          )}

          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Ingrédients
          </ThemedText>

          {match.owned.length > 0 && (
            <View style={styles.ingredientGroup}>
              <ThemedText type="defaultSemiBold" style={styles.groupLabel}>
                ✅ Déjà dans votre frigo
              </ThemedText>
              {match.owned.map((ing) => (
                <ThemedText key={ing.name} style={styles.ingredientLine}>
                  {ing.quantity} {ing.unit} de {ing.name}
                </ThemedText>
              ))}
            </View>
          )}

          {match.missing.length > 0 && (
            <View style={styles.ingredientGroup}>
              <ThemedText type="defaultSemiBold" style={styles.groupLabel}>
                🛒 À acheter
              </ThemedText>
              {match.missing.map((ing) => (
                <ThemedText key={ing.name} style={styles.ingredientLine}>
                  {ing.quantity} {ing.unit} de {ing.name}
                </ThemedText>
              ))}
            </View>
          )}

          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Préparation
          </ThemedText>
          {recipe.steps.map((step, index) => (
            <View key={`step-${index}`} style={styles.stepRow}>
              <View style={[styles.stepNumber, { backgroundColor: theme.primary }]}>
                <ThemedText style={[styles.stepNumberText, { color: theme.onPrimary }]}>
                  {index + 1}
                </ThemedText>
              </View>
              <ThemedText style={styles.stepText}>{step}</ThemedText>
            </View>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingBottom: 40,
  },
  image: {
    width: '100%',
    height: 240,
  },
  body: {
    padding: 20,
    gap: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleText: {
    flex: 1,
  },
  likeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    flexDirection: 'row',
    gap: 20,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    opacity: 0.7,
  },
  perishableBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  perishableBannerText: {
    color: '#fff',
    fontWeight: '600',
    flexShrink: 1,
  },
  conflictBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#B9770E',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  sectionTitle: {
    marginTop: 12,
  },
  ingredientGroup: {
    gap: 4,
  },
  groupLabel: {
    marginBottom: 2,
  },
  ingredientLine: {
    opacity: 0.85,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    fontSize: 13,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    lineHeight: 22,
  },
});
