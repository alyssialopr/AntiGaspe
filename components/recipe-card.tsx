import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import type { RecipeMatch } from '@/lib/recipe-match';
import type { Recipe } from '@/types/recipe';

export function RecipeCard({
  recipe,
  match,
  conflicts = [],
  translateX,
}: {
  recipe: Recipe;
  match: RecipeMatch;
  conflicts?: string[];
  translateX?: SharedValue<number>;
}) {
  const likeStyle = useAnimatedStyle(() => ({
    opacity: translateX ? interpolate(translateX.value, [20, 120], [0, 1], Extrapolation.CLAMP) : 0,
  }));
  const nopeStyle = useAnimatedStyle(() => ({
    opacity: translateX
      ? interpolate(translateX.value, [-120, -20], [1, 0], Extrapolation.CLAMP)
      : 0,
  }));

  return (
    <View style={styles.card}>
      <Image source={{ uri: recipe.image }} style={styles.image} contentFit="cover" />

      {match.hasPerishableSoon && (
        <View style={styles.perishableBadge}>
          <Ionicons name="leaf" size={14} color="#fff" />
          <ThemedText style={styles.perishableText}>Anti-gaspi</ThemedText>
        </View>
      )}

      {conflicts.length > 0 && (
        <View style={styles.conflictBadge}>
          <Ionicons name="warning" size={14} color="#fff" />
          <ThemedText style={styles.conflictText}>
            {conflicts[0]}
            {conflicts.length > 1 ? ` +${conflicts.length - 1}` : ''}
          </ThemedText>
        </View>
      )}

      <Animated.View style={[styles.stamp, styles.likeStamp, likeStyle]}>
        <ThemedText style={styles.likeStampText}>J&apos;AIME</ThemedText>
      </Animated.View>
      <Animated.View style={[styles.stamp, styles.nopeStamp, nopeStyle]}>
        <ThemedText style={styles.nopeStampText}>PASSER</ThemedText>
      </Animated.View>

      <View style={styles.info}>
        <ThemedText type="title" style={styles.title}>
          {recipe.title}
        </ThemedText>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={16} color="#fff" />
            <ThemedText style={styles.metaText}>{recipe.time} min</ThemedText>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="people-outline" size={16} color="#fff" />
            <ThemedText style={styles.metaText}>{recipe.servings} pers.</ThemedText>
          </View>
        </View>
        <ThemedText style={styles.matchText}>
          {match.owned.length} ingrédient{match.owned.length > 1 ? 's' : ''} déjà dans votre frigo
          {match.missing.length > 0
            ? ` · ${match.missing.length} manquant${match.missing.length > 1 ? 's' : ''}`
            : ''}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  perishableBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#2E7D32',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  perishableText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  conflictBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#B9770E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  conflictText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  stamp: {
    position: 'absolute',
    top: 24,
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  likeStamp: {
    left: 20,
    borderColor: '#2ECC71',
    transform: [{ rotate: '-15deg' }],
  },
  nopeStamp: {
    right: 20,
    borderColor: '#E74C3C',
    transform: [{ rotate: '15deg' }],
  },
  likeStampText: {
    color: '#2ECC71',
    fontWeight: '800',
    fontSize: 22,
  },
  nopeStampText: {
    color: '#E74C3C',
    fontWeight: '800',
    fontSize: 22,
  },
  info: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'rgba(0,0,0,0.55)',
    gap: 6,
  },
  title: {
    color: '#fff',
  },
  meta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    color: '#fff',
  },
  matchText: {
    color: '#E0E0E0',
    fontSize: 13,
  },
});
