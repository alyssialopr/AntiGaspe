import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { RecipeCard } from '@/components/recipe-card';
import type { RecipeMatch } from '@/lib/recipe-match';
import type { Recipe } from '@/types/recipe';

const SWIPE_THRESHOLD = 120;
const ROTATION_RANGE = 12;

export type SwipeDirection = 'left' | 'right';

function SwipeableCard({
  recipe,
  match,
  conflicts,
  isTop,
  stackIndex,
  onSwiped,
  onTap,
}: {
  recipe: Recipe;
  match: RecipeMatch;
  conflicts: string[];
  isTop: boolean;
  stackIndex: number;
  onSwiped: (id: string, direction: SwipeDirection) => void;
  onTap: (id: string) => void;
}) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const pan = Gesture.Pan()
    .enabled(isTop)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd((event) => {
      const shouldSwipe = Math.abs(event.translationX) > SWIPE_THRESHOLD;
      if (shouldSwipe) {
        const direction: SwipeDirection = event.translationX > 0 ? 'right' : 'left';
        translateX.value = withTiming(direction === 'right' ? 600 : -600, { duration: 250 }, () => {
          runOnJS(onSwiped)(recipe.id, direction);
        });
        translateY.value = withTiming(event.translationY + 50, { duration: 250 });
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  const tap = Gesture.Tap()
    .enabled(isTop)
    .onEnd(() => {
      runOnJS(onTap)(recipe.id);
    });

  const gesture = Gesture.Race(pan, tap);

  const animatedStyle = useAnimatedStyle(() => {
    const rotate = `${(translateX.value / SWIPE_THRESHOLD) * ROTATION_RANGE}deg`;
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: isTop ? rotate : '0deg' },
        { scale: isTop ? 1 : 1 - stackIndex * 0.04 },
      ],
      top: isTop ? 0 : stackIndex * 10,
    };
  });

  const content = (
    <Animated.View style={[styles.cardWrapper, animatedStyle]}>
      <RecipeCard
        recipe={recipe}
        match={match}
        conflicts={conflicts}
        translateX={isTop ? translateX : undefined}
      />
    </Animated.View>
  );

  if (!isTop) return content;

  return <GestureDetector gesture={gesture}>{content}</GestureDetector>;
}

export function RecipeSwipeDeck({
  recipes,
  getMatch,
  getConflicts,
  onSwipe,
  onTap,
}: {
  recipes: Recipe[];
  getMatch: (recipe: Recipe) => RecipeMatch;
  getConflicts: (recipe: Recipe) => string[];
  onSwipe: (id: string, direction: SwipeDirection) => void;
  onTap: (id: string) => void;
}) {
  const visible = recipes.slice(0, 3);

  return (
    <View style={styles.deck}>
      {visible
        .map((recipe, index) => (
          <SwipeableCard
            key={recipe.id}
            recipe={recipe}
            match={getMatch(recipe)}
            conflicts={getConflicts(recipe)}
            isTop={index === 0}
            stackIndex={index}
            onSwiped={onSwipe}
            onTap={onTap}
          />
        ))
        .reverse()}
    </View>
  );
}

const styles = StyleSheet.create({
  deck: {
    flex: 1,
  },
  cardWrapper: {
    ...StyleSheet.absoluteFillObject,
  },
});
