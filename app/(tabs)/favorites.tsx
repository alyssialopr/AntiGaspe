import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useFavorites } from '@/contexts/favorites-context';
import { RECIPES } from '@/data/recipes';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Recipe } from '@/types/recipe';

export default function FavoritesScreen() {
  const { likedRecipeIds, removeLike } = useFavorites();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const likedRecipes = useMemo(
    () =>
      likedRecipeIds
        .map((id) => RECIPES.find((recipe) => recipe.id === id))
        .filter((recipe): recipe is Recipe => recipe !== undefined)
        .reverse(),
    [likedRecipeIds]
  );

  function openRecipe(id: string) {
    router.push({ pathname: '/recipe/[id]', params: { id } });
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="title">Favoris</ThemedText>
          <ThemedText style={styles.subtitle}>
            {likedRecipes.length} recette{likedRecipes.length > 1 ? 's' : ''} likée
            {likedRecipes.length > 1 ? 's' : ''}
          </ThemedText>
        </View>

        <FlatList
          data={likedRecipes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.row, { backgroundColor: theme.surface }]}
              onPress={() => openRecipe(item.id)}>
              <Image source={{ uri: item.image }} style={styles.thumbnail} contentFit="cover" />
              <View style={styles.info}>
                <ThemedText type="defaultSemiBold" numberOfLines={1}>
                  {item.title}
                </ThemedText>
                <View style={styles.meta}>
                  <Ionicons name="time-outline" size={14} color={theme.icon} />
                  <ThemedText style={styles.metaText}>{item.time} min</ThemedText>
                  <Ionicons name="people-outline" size={14} color={theme.icon} />
                  <ThemedText style={styles.metaText}>{item.servings} pers.</ThemedText>
                </View>
              </View>
              <Pressable
                accessibilityLabel={`Retirer ${item.title} des favoris`}
                hitSlop={8}
                onPress={() => removeLike(item.id)}
                style={styles.likeButton}>
                <Ionicons name="heart" size={20} color={theme.danger} />
              </Pressable>
            </Pressable>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Ionicons name="heart-outline" size={40} color={theme.icon} />
              <ThemedText style={styles.emptyText}>
                Aucune recette likée pour le moment. Swipez à droite sur une recette pour
                l&apos;ajouter ici !
              </ThemedText>
            </View>
          }
        />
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
    paddingBottom: 40,
    flexGrow: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 10,
    marginBottom: 10,
    gap: 12,
  },
  thumbnail: {
    width: 56,
    height: 56,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    opacity: 0.7,
    marginRight: 8,
  },
  likeButton: {
    padding: 8,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 80,
    paddingHorizontal: 30,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
  },
});
