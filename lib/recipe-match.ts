import { isPerishableSoon } from '@/lib/date-utils';
import type { Ingredient } from '@/types/ingredient';
import type { Recipe, RecipeIngredient } from '@/types/recipe';

const DIACRITICS_REGEX = /[̀-ͯ]/g;

function normalize(name: string): string {
  return name.trim().toLowerCase().normalize('NFD').replace(DIACRITICS_REGEX, '');
}

export type RecipeMatch = {
  owned: RecipeIngredient[];
  missing: RecipeIngredient[];
  hasPerishableSoon: boolean;
};

export function matchRecipeToFridge(recipe: Recipe, fridge: Ingredient[]): RecipeMatch {
  const owned: RecipeIngredient[] = [];
  const missing: RecipeIngredient[] = [];
  let hasPerishableSoon = false;

  for (const ingredient of recipe.ingredients) {
    const fridgeItem = fridge.find((item) => normalize(item.name) === normalize(ingredient.name));

    if (fridgeItem) {
      owned.push(ingredient);
      if (isPerishableSoon(fridgeItem.expiryDate)) {
        hasPerishableSoon = true;
      }
    } else {
      missing.push(ingredient);
    }
  }

  return { owned, missing, hasPerishableSoon };
}
