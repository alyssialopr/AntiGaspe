import type { Recipe } from '@/types/recipe';
import type { Allergy, DietPreference } from '@/types/preferences';

const DIET_EXCLUDED_KEYWORDS: Record<DietPreference, string[]> = {
  Aucun: [],
  Végétarien: ['poulet', 'lardons', 'saumon', 'thon', 'jambon'],
  Végan: [
    'poulet',
    'lardons',
    'saumon',
    'thon',
    'jambon',
    'œufs',
    'lait',
    'fromage',
    'yaourt',
    'miel',
    'crème fraîche',
    'beurre',
    'mozzarella',
    'parmesan',
  ],
  'Sans gluten': ['farine', 'pâtes', 'pain', 'pâte brisée'],
  'Sans lactose': ['lait', 'fromage', 'yaourt', 'crème fraîche', 'beurre', 'mozzarella', 'parmesan'],
};

const ALLERGY_KEYWORDS: Record<Allergy, string[]> = {
  Arachides: ['cacahuète', 'arachide'],
  'Fruits à coque': ['noix', 'amande', 'noisette'],
  Gluten: ['farine', 'pâtes', 'pain', 'pâte brisée'],
  Lactose: ['lait', 'fromage', 'yaourt', 'crème fraîche', 'beurre', 'mozzarella', 'parmesan'],
  Œufs: ['œufs'],
  'Fruits de mer': ['crevette', 'saumon', 'thon', 'poisson', 'crabe'],
  Soja: ['soja', 'tofu'],
};

const DIACRITICS_REGEX = /[̀-ͯ]/g;

function normalize(value: string): string {
  return value.trim().toLowerCase().normalize('NFD').replace(DIACRITICS_REGEX, '');
}

function recipeContainsKeyword(recipe: Recipe, keyword: string): boolean {
  const normalizedKeyword = normalize(keyword);
  return recipe.ingredients.some((ingredient) => normalize(ingredient.name).includes(normalizedKeyword));
}

export function getDietaryConflicts(
  recipe: Recipe,
  diet: DietPreference,
  allergies: Allergy[]
): string[] {
  const conflicts = new Set<string>();

  if (DIET_EXCLUDED_KEYWORDS[diet].some((keyword) => recipeContainsKeyword(recipe, keyword))) {
    conflicts.add(diet);
  }

  for (const allergy of allergies) {
    if (ALLERGY_KEYWORDS[allergy].some((keyword) => recipeContainsKeyword(recipe, keyword))) {
      conflicts.add(allergy);
    }
  }

  return [...conflicts];
}
